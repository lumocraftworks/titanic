// Verify the actual viewer controls and streamed hull on a fresh page.
// Walking stands the viewer up. Sample both seated and standing poses
// independently at rest, and the lowered eye on the moving crossings.
import assert from 'node:assert/strict'

export async function bunker593(browser,url,args){
 url.searchParams.set('start','COAL593')
 for(const compact of (args.includes('--compact')?[true]:[false,true])){
   for(const speed of (args.includes('--quick')?[6]:[6,1])){
     const viewport=compact?{width:390,height:760}:{width:900,height:600}
     const page=await browser.newPage({viewport,hasTouch:compact})
     try{
       const errors=[]
       page.on('pageerror',e=>errors.push(e.message))
       page.on('response',r=>{if(/\.glb(\.br)?$/.test(r.url())&&r.status()>=400)errors.push([r.status(),r.url()])})
       page.setDefaultTimeout(120000)
       await page.goto(url.href)
       await page.locator('#notice').waitFor({state:'hidden'})
       await page.keyboard.press('p')
       const press=target=>compact?target.tap():target.click()
       if(speed===1)await press(page.locator('#speed'))
       const stats=page.locator('#stats')
       await page.waitForFunction(speed=>{
         const s=JSON.parse(document.getElementById('stats').dataset.stream||'{}')
         return s.ready&&s.point.level==='ER'&&s.speed===speed&&s.point.slide593===0&&s.point.eye>1.64
       },speed)
       await stats.evaluate(el=>{
         const frames=el.bunkerFrames=[]
         function sample(){
           const s=JSON.parse(el.dataset.stream)
           frames.push({...s.point,ready:s.ready,missing:s.missing,uncovered:s.required.filter(n=>!s.loaded.includes(n)),
             blocked:!document.getElementById('notice').hidden,geometries:s.geometryCount,textures:s.textureCount,
             pending:s.pending.length,lost:s.contextLost,wait:s.waitMs})
         }
         sample()
         new MutationObserver(sample).observe(el,{attributes:true,attributeFilter:['data-stream']})
       })
       const mark=()=>stats.evaluate(el=>el.bunkerFrames.length)
       const frames=from=>stats.evaluate((el,n)=>el.bunkerFrames.slice(n),from)
       const poses=[]
       async function pose(seated){
         const state=page.locator('#stand')
         if((await state.textContent()==='Stand up')!==seated)await press(state)
         const h=seated?1.15:1.65
         await page.waitForFunction(h=>{
           const frame=document.getElementById('stats').bunkerFrames.at(-1)
           return frame.ready&&Math.abs(frame.eye-h)<.01
         },h)
         const last=await stats.evaluate(el=>el.bunkerFrames.at(-1))
         assert(Math.abs(last.x-10.82)<.01)
         poses.push([+last.station.toFixed(3),+last.eye.toFixed(3)])
       }
       async function slide(open){
         const button=page.locator('#doorAction').filter({hasText:/Hold · No\s+4 after starboard bunker/})
         await press(button.filter({hasText:open?'Open ·':'Close ·'}))
         await button.filter({hasText:open?'Close ·':'Open ·'}).waitFor()
         await page.waitForFunction(h=>{
           const f=document.getElementById('stats').bunkerFrames.at(-1)
           return f.ready&&Math.abs(f.slide593-h)<.001
         },open?1.59:0)
       }
       async function leg(inward){
         const from=await mark(),key=inward?'w':'s'
         await page.keyboard.down(key)
         try{
           await page.waitForFunction(enter=>{
             const f=document.getElementById('stats').bunkerFrames.at(-1)
             return f.ready&&(enter?f.station>=71.79:f.station<=69.57)
           },inward)
         }finally{await page.keyboard.up(key)}
         const crossing=await frames(from)
         const under=crossing.filter(f=>Math.abs(f.station-70.7328)<=.43)
         assert(under.length&&under.every(f=>f.eye<=1.27&&f.slide593>=1.589),JSON.stringify(under))
         assert(crossing.every(f=>Math.abs(f.x-10.82)<.01&&f.station<=72.11))
         return {under:under.length,lowest:Math.min(...under.map(f=>f.eye))}
       }
       const passes=[]
       for(const seated of [false,true]){
         await pose(seated)
         await slide(true)
         await pose(seated)
         const enter=await leg(true)
         await pose(seated)
         const leave=await leg(false)
         await pose(seated)
         await slide(false)
         passes.push({seated,enter,leave})
       }
       // Hold forward at the closed plate for three consecutive stops.
       const before=await mark()
       await page.keyboard.down('w')
       try{
         await page.waitForFunction(start=>{
           const frames=document.getElementById('stats').bunkerFrames
           const tail=frames.slice(-3)
           return frames.length-start>=3&&tail.every(f=>f.ready&&f.station>70.36&&f.station<70.44&&
             f.slide593===0&&Math.abs(f.station-tail[0].station)<.0001)
         },before)
       }finally{await page.keyboard.up('w')}
       await page.waitForFunction(()=>{
         const s=JSON.parse(document.getElementById('stats').dataset.stream)
         return s.ready&&!s.pending.length&&s.requested.every(n=>s.loaded.includes(n))
       })
       const all=await frames(0)
       for(const f of all){
         assert(!f.lost&&f.level==='ER'&&f.pending<=2,JSON.stringify(f))
         assert.deepEqual(f.missing,f.uncovered)
         assert.equal(f.ready,!f.blocked)
         if(f.ready)assert.equal(f.uncovered.length,0)
       }
       const state=JSON.parse(await stats.getAttribute('data-stream'))
       assert.deepEqual(errors,[])
       assert.deepEqual(state.failures,[])
       assert(state.loaded.includes('shell')&&state.loaded.includes('amidships-deck-hold'),state.loaded)
       const peak=k=>Math.max(...all.map(f=>f[k]))
       assert(peak('geometries')>0&&peak('textures')>0)
       console.log(JSON.stringify({study:593,build:await page.locator('meta[name=build]').getAttribute('content'),
          viewport,speed,poses,passes,closedStop:state.point.station,frames:all.length,
          peakGeometries:peak('geometries'),peakTextures:peak('textures'),peakPending:peak('pending'),
          longestWaitMs:peak('wait'),processedBytes:state.processedBytes,failures:state.failures}))
     }finally{await page.close()}
   }
 }
}
