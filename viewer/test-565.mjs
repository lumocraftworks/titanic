// Use the physical inspection ladder, independently of the old TURBINEEXIT cutaway.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'

export async function turbineReturn(page,touch){
 const step=page.locator('#climb')
 async function landing(level,x){
   await page.waitForFunction(([level,x])=>{
     const s=JSON.parse(document.getElementById('stats').dataset.stream||'{}')
     return s.ready&&s.point.level===level&&Math.abs(s.point.x-x)<.03&&Math.abs(s.point.station-143.23)<.03&&
       !s.pending.length&&s.requested.every(n=>s.loaded.includes(n))
   },[level,x])
   const state=JSON.parse(await page.locator('#stats').getAttribute('data-stream'))
   assert.equal(state.speed,6)
   assert.deepEqual(state.failures,[])
   assert.equal(await step.textContent(),'Climb')
   assert(!await page.locator('#followEscape').isVisible())
   if(touch)await step.waitFor({state:'visible'})
 }
 const climb=()=>touch?step.tap():page.keyboard.press('e')
 await landing('ER',-1.08)
 await climb()
 await page.locator('#zone').filter({hasText:'Turbine inspection landing'}).waitFor()
 await landing('E',-2.13)
 await climb()
 await landing('ER',-1.08)
 console.log('Turbine ladder both ways at 6×',touch?'touch':'keyboard')
}

if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
 try{
   for(const touch of [false,true]){
     const page=await b.newPage({viewport:{width:touch?390:1024,height:760},hasTouch:touch})
     page.setDefaultTimeout(90000)
     const errors=[]
     page.on('pageerror',e=>errors.push(e.message))
     const url=new URL(process.argv[2]||'http://127.0.0.1:4195/')
     url.searchParams.set('start','TURBINE565')
     await page.goto(url.href)
     await page.locator('#notice').waitFor({state:'hidden'})
     await page.keyboard.press('p')
     await page.addStyleTag({content:'#stats{visibility:hidden}'})
     await turbineReturn(page,touch)
     assert.deepEqual(errors,[])
     await page.close()
   }
 }finally{await b.close()}
}
