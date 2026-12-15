import {chromium} from 'playwright'
import {mkdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const url=process.env.VIEWER||pathToFileURL('dist/form/Exterior.html').href
mkdirSync('output/light',{recursive:true})
const errors=[]
try{
 for(const mobile of [true,false]){
   const page=await browser.newPage({viewport:mobile?{width:375,height:812}:{width:1040,height:640},isMobile:mobile,hasTouch:mobile})
   page.on('pageerror',e=>{errors.push(e.message);console.error(e)})
   page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text())}})
   const el=id=>page.locator('#'+id)
   const settle=async()=>{
     await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
     await el('notice').waitFor({state:'hidden',timeout:60000})
   }
   const save=async name=>{
     await settle()
     const clean=!mobile&&name!=='panel'
     if(clean)await page.keyboard.press('h')
     let image
     for(let attempt=0;attempt<5;attempt++){
       image=await page.screenshot({path:'output/light/'+name+'.png'})
       if(image.length>8000)break
       await settle()
     }
     if(clean)await page.keyboard.press('h')
     assert(image.length>8000,name)
     console.log(name,image.length,await el('lightStatus').textContent())
   }
   const open=async()=>{if(mobile)await el('lights').tap();else await el('lights').click()}
   const select=async mode=>{
     await open()
     await el('lightQuality').selectOption(mode)
     await el('lightDone').click()
   }
   await page.goto(url+'?start=A11')
   await settle()
   assert(await el('inspectionLight').isChecked())
   if(!mobile){
     await page.keyboard.press('Shift+f')
     await save('original')
     assert(!await el('inspectionLight').isChecked())
     await page.keyboard.press('Shift+f')
     await select('light')
     await save('lightweight')
     await select('full')
     await save('detailed')
     assert.match(await el('lightStatus').textContent(),/^Detailed/)
     await open()
     await el('brightness').fill('125')
     await save('panel')
     await page.keyboard.press('Escape')
     await page.reload()
     await settle()
     assert.equal(await el('brightness').inputValue(),'125')
     assert.equal(await el('lightQuality').inputValue(),'full')
     await open()
     await el('brightness').fill('100')
     await el('lightDone').click()
     for(const code of ['A2','A12','A14','G1','R3']){
       if(code==='G1')await page.keyboard.press('Shift+3')
       else{
         await el('views').click()
         await el('list').locator('button').filter({has:page.getByText(code,{exact:true})}).click()
       }
       await save(code)
     }
     await el('overview').click()
     await save('overview')
     await el('comment').click()
     await el('preview').waitFor()
     assert(await el('preview').evaluate(async e=>{await e.decode();return e.naturalWidth>0}))
   }else{
     assert.match(await el('lightStatus').textContent(),/^Lightweight/)
     for(const width of [320,375,390,430]){
       await page.setViewportSize({width,height:812})
       const header=await page.locator('header button:visible').evaluateAll(items=>items.map(b=>b.getBoundingClientRect().right))
       assert(header.every(x=>x<=width),String(width))
     }
     await page.setViewportSize({width:375,height:812})
     await save('phone')
     await open()
     await el('inspectionLight').tap()
     assert(await el('brightness').isDisabled())
     await el('inspectionLight').tap()
     await save('phone-panel')
     await el('lightDone').tap()
     await page.setViewportSize({width:844,height:390})
     await open()
     await save('landscape')
     await el('lightDone').tap()
   }
   assert.deepEqual(errors,[])
   await page.close()
 }
 console.log('Inspection lighting passed')
}finally{await browser.close()}
