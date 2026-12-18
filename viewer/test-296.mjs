import assert from 'node:assert/strict'
import {chromium} from 'playwright'

// Serve dist/pages using a static server so both clients use the delivery GLB.
const root=new URL(process.argv[2]||'http://127.0.0.1:4296/')
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const explorer of [false,true]){
   const p=await browser.newPage({viewport:{width:760,height:540},reducedMotion:'no-preference'})
   const errors=[],assets=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.on('response',r=>{
     if(/\/shell\.glb(?:\.br)?$/.test(r.url()))assets.push([new URL(r.url()).pathname,r.status(),Number(r.headers()['content-length'])])
   })
   await p.goto(new URL(explorer?'explore/?start=PORT295':'./',root).href)
   if(explorer){
     await p.locator('#notice').waitFor({state:'hidden',timeout:90000})
     await p.keyboard.press('p')
     await p.waitForFunction(()=>{
       const s=JSON.parse(document.querySelector('#stats').dataset.stream||'{}')
       return s.ready&&s.point.level==='A'&&s.loaded.includes('shell')&&!s.pending.length
     },null,{timeout:90000})
     await p.keyboard.press('p')
     await p.keyboard.press('Space')
   }else{
     await p.locator('.aerial canvas.ready').waitFor({timeout:90000})
     await p.locator('.motion').click()
     assert.equal(await p.locator('.motion').textContent(),'Play motion')
   }
   assert.equal(assets.length,1)
   assert.equal(assets[0][1],200)
   assert(assets[0][2]>0)
   assert.deepEqual(errors,[])
   console.log(explorer?'Promenade':'Aerial',assets[0])
   await p.close()
 }
}finally{await browser.close()}
