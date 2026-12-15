// Render paired viewpoints using the actual streaming scene. This entry point
// only exists in the in-memory test build. Never expose scripting in the demo.
import {build} from 'esbuild'
import {chromium} from 'playwright'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {views,clear} from './walk.js'
// Optionally replay one saved camera without serving the private inbox.
const note=process.argv[2]==='--note'?JSON.parse(fs.readFileSync(process.argv[3],'utf8')):null
const root='output/review17'
fs.mkdirSync(root,{recursive:true})
const source=fs.readFileSync('viewer/main.js','utf8').replace('   metrics(now)','').replace('requestAnimationFrame(frame)\n }\n requestAnimationFrame(frame)',`
 }
 window.replay=async record=>{
   const cam=record.projection[15]===1?parallel:camera
   cam.position.fromArray(record.position)
   cam.quaternion.fromArray(record.rotation)
   cam.projectionMatrix.fromArray(record.projection)
   cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
   const wide=record.mode==='orbit'&&['Orbit','Profile','Departure','PortBow','Cobh'].includes(record.study)
   const s=record.mode==='orbit'?angles[record.study]?.[3]??cam.position.z:cam.position.z
   if(typeof record.sea==='boolean')dry(!record.sea)
   if(typeof record.figures==='boolean')people.visible=record.figures
   await settle(s,wide,cam)
   manager.closeDetail(cam.position)
   renderer.render(scene,cam)
   return canvas.toDataURL('image/jpeg',.86)
 }
 async function settle(s,wide,cam){
   for(let i=0;i<250;i++){
     const ready=manager.update(s,wide,true,cam.position)
     if(ready&&!manager.pending.size)return
     await new Promise(r=>setTimeout(r,20))
   }
   throw Error('Streaming failed')
 }
 window.capture=async ([x,s,level,a,b,up])=>{
   Object.assign(pos,{x,y:-s,level});yaw=a;pitch=b;overview=false
   pose(up);eye=up?p.standing:p.seated
   camera.position.set(x,floor(x,-s,level)+eye,s)
   await settle(s,false,camera)
   frame(performance.now())
   return canvas.toDataURL('image/jpeg',.86)
 }`)
const bundle=await build({stdin:{contents:source,resolveDir:process.cwd()+'/viewer'},write:false,bundle:true,minify:true,target:'es2022'})
const html=fs.readFileSync('viewer/index.html','utf8').replace('/*bundle*/',()=>bundle.outputFiles[0].text.replaceAll('</script','<\\/script'))
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:576,height:336}})
 page.on('pageerror',console.error)
 await page.route('http://test.local/**',route=>{
   const path=new URL(route.request().url()).pathname
   if(path==='/')return route.fulfill({contentType:'text/html',body:html})
   if(/^\/[a-z-]+\.glb$/.test(path))return route.fulfill({path:'dist/form'+path})
   return route.abort()
 })
 await page.goto('http://test.local/')
 await page.waitForFunction(()=>window.capture!==undefined)
 if(note){
   assert(note.position?.length===3&&note.rotation?.length===4&&note.projection?.length===16)
   const [w,h]=note.viewport
   assert(w>0&&h>0&&w<32768&&h<32768)
   const k=Math.min(1,960/Math.max(w,h))
   await page.setViewportSize({width:Math.max(1,Math.round(w*k)),height:Math.max(1,Math.round(h*k))})
   const img=await page.evaluate(note=>window.replay(note),note)
   const file=root+'/replay.jpg'
   fs.writeFileSync(file,Buffer.from(img.split(',')[1],'base64'))
   console.log(file)
 }else{
   const groups={A:[],T:[],Shelter:[],Starts:[]}
   for(const [group,level,x,stations] of [
      ['A','A',11.9,Array.from({length:15},(_,i)=>24+10*i)],
      ['T','T',s=>s>70&&s<112?11.1:8.9,Array.from({length:14},(_,i)=>29+10*i)],
      ['Shelter','B',11.48,[57,65,71,78]],
      ['Shelter','C',11.9,[159,165,171,177,181]],
      ['Shelter','U',7.9,[-4,1,6,11]],['Shelter','V',3.5,[200,207]]]){
     for(const s of stations)for(const hand of [-1,1]){
       const X=hand*(typeof x==='function'?x(s):x)
       assert(clear(X,-s,level),[X,s,level].join())
       const dir=s===stations.at(-1)?0:Math.PI
       groups[group].push([X,s,level,dir+(dir?1:-1)*hand*(level==='T'?-.31:.11),-.13])
     }
   }
   for(const [name,x,y,a,b,level] of views)if(name!=='Whole ship')groups.Starts.push([x,-y,level,a,b])
   for(const [key,rows] of Object.entries(groups)){
     if(process.argv.length>2&&!process.argv.slice(2).includes(key))continue
     for(let i=0;i<rows.length;i++){
       const row=rows[i]
       for(const up of [true,false]){
         const img=await page.evaluate(row=>window.capture(row),[...row,up])
         const data=Buffer.from(img.split(',')[1],'base64')
         assert(data.length>2100,key+i)
         fs.writeFileSync(root+'/'+key+i+(up?'standing':'seated')+'.jpg',data)
       }
     }
     console.log(key,rows.length*2)
     fs.writeFileSync(root+'/'+key+'.json',JSON.stringify(rows))
   }
 }
}finally{await browser.close()}
