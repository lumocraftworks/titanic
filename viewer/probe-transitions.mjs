// Isolate region loading from collision and camera input. Use the real GLBs
// and renderer in an ephemeral bundle. No instrumentation ships in the viewer.
import {chromium} from 'playwright'
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
let code=readFileSync('viewer/stream.js','utf8')
 .replace('const data=window.bundled','const start=performance.now();const data=window.bundled')
 .replace('bytes+=buf.byteLength','const fetched=performance.now();bytes+=buf.byteLength')
 .replace('model.updateMatrixWorld(true)','const parsed=performance.now();model.updateMatrixWorld(true)')
 .replace('return group','group.userData.cost=[fetched-start,parsed-fetched,performance.now()-parsed].map(Math.round);return group')
if(process.argv.includes('--clone'))code=code.replace('obj.matrixWorld.equals(identity)?obj.geometry:','')
const source=code+`
window.run=async compact=>{
 const renderer=new T.WebGLRenderer()
 renderer.setSize(384,216)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(61,16/9,.05,450)
 scene.add(new T.AmbientLight(0xffffff,2))
 const loader=await stream(scene,renderer)
 const report=[]
 for(const boundary of [65,128,184]){
   loader.update(0,true,compact)
   for(const sign of [1,-1,1]){
     const result={boundary,sign,compact,waits:0,peak:0,draw:0,frame:0,costs:{}}
     let prev=performance.now()
     for(const offset of [-54,-42,-35,-28,-21,-14,-7,-3,-1,1,4]){
       const s=boundary+sign*offset
       cam.position.set(11,5,s)
       cam.lookAt(11,5,s+sign)
       let ready=false
       const deadline=performance.now()+12000
       do{
         ready=loader.update(s,false,compact,cam.position,sign*8.4)
         if(!ready&&offset>-54)result.waits++
         if(!ready)await new Promise(r=>setTimeout(r,15))
         if(performance.now()>deadline)throw Error('Missing '+s)
       }while(!ready)
       for(const [key,g] of loader.live)result.costs[key]=g.userData.cost
       loader.closeDetail(cam.position)
       const start=performance.now()
       renderer.render(scene,cam)
       result.draw=Math.max(result.draw,Math.round(performance.now()-start))
       result.peak=Math.max(result.peak,renderer.info.memory.geometries)
       await new Promise(requestAnimationFrame)
       if(offset===-54)result.entry=Math.round(performance.now()-prev)
       else result.frame=Math.max(result.frame,Math.round(performance.now()-prev))
       prev=performance.now()
     }
     report.push(result)
   }
 }
 renderer.dispose()
 return report
}
`
const script=await build({stdin:{contents:source,resolveDir:process.cwd()+'/viewer'},write:false,bundle:true,target:'es2022'})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage()
 const url=new URL(process.argv[2]||'http://127.0.0.1:4176/')
 await page.goto(new URL('Plan.html',url).href)
 await page.setContent('<!doctype html><title>Transition test</title>')
 await page.addScriptTag({content:script.outputFiles[0].text})
 for(const compact of [true,false])console.log(JSON.stringify(await page.evaluate(c=>window.run(c),compact)))
}finally{await browser.close()}
