import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,Vector3} from 'three'
import {nav,q,zone,walk,views,shortcuts,clear} from './walk.js'
import {stream} from './stream.js'
import {assets} from './sections.js'

const service=nav.stairs.filter(([n])=>n==='Service')
assert.equal(service.length,4)
assert.equal(nav.portals.length,11)
for(const [i,[,lo,hi,...dimensions]] of service.entries()){
 assert.equal(lo+hi,'wdCBA'.slice(i,i+2))
 assert.deepEqual(dimensions,q.stewards.slice(3))
 assert(!clear(0,-q.stewards[3],hi))
}
for(const [id,target] of [['S1','Crew stair · D Deck'],['S3','Crew stair · B Deck'],
  ['S4','Boat Deck · wing cab'],['S5','Boat Deck · wing cab'],['S6','Chart room'],['S8','A Deck · verandah café'],['S9','A Deck · verandah café']]){
 const [,x,y,yaw,,level]=views[shortcuts.indexOf(id)]
 for(const speed of [1,3,6]){
   const p={x,y,level}
   for(let i=0;i<100&&zone(p.x,p.y,p.level)!==target;i++)walk(p,1,0,yaw,.1,speed)
   assert.equal(zone(p.x,p.y,p.level),target,id)
 }
}
for(const side of [-1,1]){
 for(const s of q.courtTables)for(const x of [4.35,8.17])assert(!clear(side*x,-s,'A'))
 assert(clear(side*q.court[2],-q.court[1],'A'))
 assert(!clear(side*9.7,-q.courtLights[0],'A'))
 assert(!clear(side*1.91,-164.84,'A'))
 assert(clear(side*13.22,-q.wingCab,'T'))
 assert(!clear(side*14.04,-q.wingCab,'T'))
 assert(!clear(side*13.22,-q.wingCab+.96,'T'))
 assert(!clear(side*13.22,-q.wingCab-.96,'T'))
}
// Check the exported frame pitch and shared mesh once per regional file.
for(const [key,count] of [['fine-bridge',6],['fine-after',8]]){
 const glb=readFileSync('dist/form/'+key+'.glb')
 const {nodes,meshes,accessors,bufferViews}=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
 const sets=nodes.filter(o=>o.name?.startsWith('LifeboatFrames.'))
 assert.equal(sets.length,count)
 assert.equal(new Set(sets.map(o=>o.mesh)).size,1)
 const a=accessors[meshes[sets[0].mesh].primitives[0].attributes.POSITION],v=bufferViews[a.bufferView]
 const offset=28+glb.readUInt32LE(12)+(v.byteOffset||0)+(a.byteOffset||0)
 const stations=new Set()
 for(let i=0;i<a.count;i++)stations.add(Math.round(glb.readFloatLE(offset+i*(v.byteStride||12)+8)*1e5))
 for(let i=-19;i<=19;i++)for(const j of [-.875,.875])
   assert([...stations].some(s=>Math.abs(s-(i*9+j)*2540)<1),key+' station '+i)
}
globalThis.window={bundled:Object.fromEntries(assets.map(k=>[k,readFileSync('dist/form/'+k+'.glb','base64')]))}
const manager=await stream(new Scene(),{shadowMap:{}})
for(const [section,id] of [['bridge',3],['after',11]]){
 const [,x,s]=nav.boats.find(([n])=>n===id)
 const eye=new Vector3(x,6,s)
 const key='fine-'+section+'-high'
 for(let n=0;n<150&&!manager.live.has(key);n++){
   manager.update(s,false,true,eye)
   await new Promise(r=>setTimeout(r,15))
 }
 const frame=manager.live.get(key).getObjectByName('30 ft frames')
 manager.closeDetail(eye)
 assert(frame.visible&&frame.count>0&&frame.count<frame.userData.boats.length)
 const box=frame.userData.boats[0].box
 const measure=box.distanceToPoint
 let calls=0
 box.distanceToPoint=function(p){calls++;return measure.call(this,p)}
 manager.closeDetail(eye.clone())
 assert.equal(calls,0,'Stationary inspection repeated distance tests')
 manager.closeDetail(new Vector3(x,-20,s))
 assert(calls>0,'Changed height needs a new visibility pass')
 box.distanceToPoint=measure
 assert(!frame.visible)
 let freed=false
 frame.addEventListener('dispose',()=>freed=true)
 manager.update(s,true,true)
 assert(freed)
}
delete globalThis.window
console.log('Service stair, both cab entries, 21 walks, 14 linked frame sets, pitch, culling and eviction passed')
