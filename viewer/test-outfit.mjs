import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
mkdirSync('output/outfit',{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage({viewport:process.env.BROWNE?{width:980,height:729}:{width:1152,height:720}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 if(process.env.ORIGINAL)await page.addInitScript(()=>localStorage.setItem('titanic.inspection.v1',JSON.stringify({enabled:false})))
 const url=new URL(process.env.VIEWER||pathToFileURL('dist/form/Exterior.html').href)
 url.search='view=boats'+(process.env.ONE_WIRE?'&wires=1':'')
 await page.goto(url.href)
 await page.locator('#views').waitFor()
 await page.locator('#notice').waitFor({state:'hidden'})
 const key=k=>page.keyboard.press(k)
 const save=async name=>{
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
   await page.locator('#notice').waitFor({state:'hidden'})
   await page.waitForTimeout(1400)
   await key('h')
   // A busy software renderer occasionally returns only the canvas clear colour.
   for(let attempt=0;attempt<5;attempt++){
     const image=await page.screenshot({path:'output/outfit/'+(process.env.ORIGINAL?'original-':'')+name+'.png'})
     if(image.length>8000)break
     assert(attempt<4,'Empty render for '+name)
     await page.waitForTimeout(700)
   }
   await key('h')
   console.log(name,await page.locator('#zone').innerText())
 }
 const format={Browne:[980,729],Cobh:[900,670],Gallery:[980,764],Gym:[1020,771],
   Departure:[1000,735],PortBow:[1000,600],Counter:[700,898],WingCab:[960,720],
   AftCourt:[960,718],Spedden:[960,721],BowWell:[960,738],Wake:[946,792]}
 for(const name of process.argv.slice(2)){
   if(process.env.MATCH){
     const [width,height]=format[name]||[980,729]
     await page.setViewportSize({width,height})
   }
   if(/^(P[1-6]|R([1-9]|1[0-3])|A([1-9]|1[0-5]))$/.test(name)){
     await page.click('#views')
     await page.getByRole('button',{name:'On board',exact:true}).click()
     await page.locator('#list button').filter({has:page.getByText(name,{exact:true})}).click()
     await save(name+'-standing')
     await key('Space')
     await save(name+'-seated')
   }else if(name.length===1||/^[BGES][1-9]$/.test(name)){
     await key(name.length===1?name:'Shift+'+(name[0]==='S'?'zxcvbnmas'[name[1]-1]:name[0]==='E'?"[],.;'"[name[1]-1]:name[0]==='G'?(Number(name[1])+2)%10:name[1]))
     const label=({';':'PromD',"'":'AftD','`':'ForeD','[':'Forward',']':'PoopStair',',':'Entrance','.':'Library'})[name]??(name==='/'?'Covered':name==='-'?'Promenade':name)
     await save(label+'-standing')
     await key('Space')
     await save(label+'-seated')
     await key('0')
   }else{
     await page.click('#views')
     await page.getByRole('button',{name:'Exterior',exact:true}).click()
     await page.locator('#inspection').getByText(name,{exact:true}).click({timeout:7000})
     await save(name+(process.env.ONE_WIRE?'-single':''))
   }
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
