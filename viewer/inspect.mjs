import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1440,height:820}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 const url=new URL(process.argv[2]||pathToFileURL('dist/form/Exterior.html').href)
 url.search='view=profile&dry'
 await page.goto(url.href)
 await page.locator('#notice').waitFor({state:'hidden'})
 assert.equal(await page.locator('#dry').getAttribute('aria-pressed'),'true')
 assert.equal(await page.locator('#inspection').getByText('Profile').getAttribute('aria-pressed'),'true')
 await page.keyboard.press('0')
 for(const name of ['Bridge','Orbit','Profile','Bow','Stern']){
   if(name==='Profile')await page.click('#dry')
   await page.click('#views')
   const b=page.locator('#inspection').getByText(name,{exact:true})
   await b.click()
   assert.equal(await b.getAttribute('aria-pressed'),'true')
   await page.locator('#notice').waitFor({state:'hidden'})
   await page.keyboard.press('h')
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
   await page.screenshot({path:'output/form-'+name+'.png'})
   await page.keyboard.press('h')
 }
 await page.keyboard.press('1')
 assert.equal(await page.locator('#dry').getAttribute('aria-pressed'),'false')
 assert.deepEqual(errors,[])
}finally{await browser.close()}
