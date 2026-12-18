// Exercise the illustrative after tunnel escape with the machinery gates shut.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const b=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const width of [760,375]){
   const touch=width===375
   const p=await b.newPage({viewport:{width,height:785},hasTouch:touch})
   p.setDefaultTimeout(120000)
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   const link=new URL(process.argv[2]||'http://127.0.0.1:4176/')
   link.searchParams.set('start','TAILEXIT')
   await p.goto(link.href)
   await p.locator('#notice').waitFor({state:'hidden'})
   const control=p.locator('#climb')
   for(const [dest,label] of [[/to steering gear/,/Steering engines/],[/return to After tunnel/,/After shaft tunnel/]]){
     await control.filter({hasText:dest}).waitFor()
     assert(!await p.locator('#followEscape').isVisible())
     // Study 354 puts the steering door in reach on arrival. E operates
     // that door. Follow the displayed cutaway control for the return.
     if(touch)await control.tap()
     else if(await p.locator('#doorAction').isVisible()){
       assert.match(await p.locator('#doorAction').textContent(),/Steering engines/)
       assert.match(await p.locator('#tip').textContent(),/Tap the cutaway/)
       await control.click()
     }
     else await p.keyboard.press('e')
     await p.locator('#zone').filter({hasText:label}).waitFor()
     console.log(width,await p.locator('#zone').textContent())
   }
   assert.deepEqual(errors,[])
   await p.close()
 }
}finally{await b.close()}
