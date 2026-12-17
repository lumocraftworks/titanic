// Cold-cache walks in the actual WebGL explorer. No screenshot or feedback upload.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const args=process.argv.slice(2)
const url=new URL(args.find(a=>!a.startsWith('--'))||'http://127.0.0.1:4176/')
url.searchParams.set('start','GRANDE')
const fault=args.includes('--fault')
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 for(const speed of args.includes('--quick')?[6]:[6,1]){
   const page=await browser.newPage({viewport:{width:640,height:400},permissions:['clipboard-read','clipboard-write']})
   page.setDefaultTimeout(180000)
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   page.on('response',r=>{if(/\.glb(\.br)?$/.test(r.url())&&r.status()>=400&&r.status()!==503)errors.push([r.status(),r.url()])})
   let injected=false
   if(fault)await page.route(/\/bridge(-deck-main)?\.glb(\.br)?$/,r=>{
     if(injected)return r.continue()
     if(!r.request().url().endsWith('.br'))injected=true
     return r.fulfill({status:503,body:'Simulated unavailable section'})
   })
   await page.goto(url.href)
   await page.locator('#notice').waitFor({state:'hidden'})
   await page.keyboard.press('p')
   if(speed===1)await page.click('#speed')
   const stats=page.locator('#stats')
   await page.waitForFunction(v=>JSON.parse(document.getElementById('stats').dataset.stream||'{}').speed===v,speed)
   // Observe every status update, including single-frame loading guards.
   await stats.evaluate(el=>{
     const frames=[]
     function sample(){
       const s=JSON.parse(el.dataset.stream)
       frames.push({station:s.point.station,level:s.point.level,ready:s.ready,
         blocked:!document.getElementById('notice').hidden,missing:s.missing,
         uncovered:s.required.filter(n=>!s.loaded.includes(n)),pending:s.pending.length,
         geometries:s.geometryCount,textures:s.textureCount,lost:s.contextLost,wait:s.waitMs})
     }
     sample()
     new MutationObserver(sample).observe(el,{attributes:true,attributeFilter:['data-stream']})
     el.walkFrames=frames
   })
   // GRANDE looks starboard. Strafe along Scotland Road through the
   // bridge/amidships boundary at 65 m, then return in the opposite direction.
   for(const [key,end] of [['d',68],['a',61]]){
     await page.keyboard.down(key)
     try{
       await page.waitForFunction(([sign,s])=>{
         const frame=document.getElementById('stats').walkFrames.at(-1)
         return frame.ready&&sign*(frame.station-s)>=0
       },[key==='d'?1:-1,end])
     }finally{await page.keyboard.up(key)}
   }
   await page.waitForFunction(()=>{
     const s=JSON.parse(document.getElementById('stats').dataset.stream)
     return s.ready&&!s.pending.length&&s.requested.every(n=>s.loaded.includes(n))
   })
   const frames=await stats.evaluate(el=>el.walkFrames)
   const state=JSON.parse(await stats.getAttribute('data-stream'))
   const peak=k=>Math.max(...frames.map(f=>f[k]))
   console.log(JSON.stringify({build:await page.locator('meta[name=build]').getAttribute('content'),speed,
     frames:frames.length,peakGeometries:peak('geometries'),peakTextures:peak('textures'),
     peakPending:peak('pending'),longestWaitMs:peak('wait'),processedBytes:state.processedBytes,
     totalWaitMs:state.totalWaitMs,evictions:state.unloaded,failures:state.failures}))
   for(const f of frames){
     assert(!f.lost&&f.level==='E'&&f.pending<=2,JSON.stringify(f))
     assert.deepEqual(f.missing,f.uncovered)
     assert.equal(f.ready,!f.blocked)
     if(f.ready)assert.equal(f.uncovered.length,0)
   }
   assert(peak('geometries')>0&&peak('textures')>0)
   assert.deepEqual(errors,[])
   if(fault)assert(injected&&state.failures.some(f=>f.name.startsWith('bridge')))
   else assert.deepEqual(state.failures,[])
   await page.click('#views')
   await page.click('#copyStream')
   await page.getByText('Report copied',{exact:true}).waitFor()
   const report=JSON.parse(await page.evaluate(()=>navigator.clipboard.readText()))
   assert(report.build&&report.streaming.loaded.includes('shell')&&report.streaming.point.level==='E')
   assert.equal(report.streaming.speed,speed)
   await page.close()
 }
}finally{await browser.close()}
