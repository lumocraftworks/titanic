import {webkit} from 'playwright'
import assert from 'node:assert/strict'

const browser=await webkit.launch()
try{
 const page=await browser.newPage({viewport:{width:390,height:760},hasTouch:true,isMobile:true})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.goto(process.argv[2]||'http://127.0.0.1:4176/')
 const hosted=await page.locator('html').evaluate(el=>el.hasAttribute('data-static'))
 const ready=()=>page.locator('#notice').waitFor({state:'hidden',timeout:60000})
 await ready()
 if(hosted){
   assert.equal(await page.locator('#comment,#observation,#saved').count(),0)
   await page.keyboard.press('k')
   await page.keyboard.press('Enter')
   assert.equal(await page.locator('dialog[open]').count(),0)
 }else{
   await page.tap('#comment')
   await page.fill('#observationText','Touch test')
   await page.tap('#saveComment')
   await page.waitForFunction(()=>localStorage.getItem('titanic.notes.v1')?.includes('Touch test'))
   if(await page.locator('#observation').isVisible())await page.tap('#observation .close')
 }
 async function layout(width,height,selector){
   await page.setViewportSize({width,height})
   await page.waitForFunction(([w,h])=>{
     const canvas=document.querySelector('canvas')
     return canvas.clientWidth===w&&canvas.clientHeight===h&&
       Math.abs(canvas.width/canvas.height-w/h)<.02&&visualViewport.scale===1
   },[width,height],{timeout:6000})
   const outside=await page.locator(selector).evaluateAll(items=>items.filter(item=>{
     const r=item.getBoundingClientRect()
     return !!r.width&&(r.left<-.5||r.top<-.5||r.right>innerWidth+.5||r.bottom>innerHeight+.5)
   }).map(item=>item.id||item.textContent))
   assert.deepEqual(outside,[],width+' × '+height)
 }
 const controls='.hud button,#zone,#pad'
 await layout(320,540,controls)
 await page.tap('#views')
 for(const [width,height] of [[375,630],[812,320],[390,730]]){
   await layout(width,height,'#picker .close,#destination,#results,#planLink')
   assert(await page.locator('#results').evaluate(el=>el.clientHeight>90))
 }
 await page.fill('#destination','Wheelhouse')
 await layout(375,300,'#destination,#results,#picker .close')
 await page.tap('#picker .close')
 await page.tap('#overview')
 for(const [width,height] of [[844,390],[390,780],[667,310]]){
   await layout(width,height,controls)
   const door=await page.locator('#doorAction').boundingBox()
   const zone=await page.locator('#zone').boundingBox()
   assert(door.x+door.width<=zone.x||door.y+door.height<=zone.y)
 }
 await page.tap('#overview')
 await ready()
 await layout(375,650,controls)
 assert.deepEqual(errors,[])
 console.log(hosted?'Hosted':'Local','phone layout, rotation and notebook checks passed')
}finally{await browser.close()}
