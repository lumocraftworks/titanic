import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {stream} from './stream.js'
import {clear} from './walk.js'

const schedule=JSON.parse(readFileSync('exterior/openings.json'))
const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const surfaces=new Map(scene.children.map(o=>[o.userData.name,o]))
function triangles(name,sign){
 const o=surfaces.get('shell.'+name)
 const {index,attributes}=o.geometry
 let count=0
 for(let i=0;i<index.count;i+=3){
   const p=new Vector3().fromBufferAttribute(attributes.position,index.getX(i)).applyMatrix4(o.matrixWorld)
   if(p.x*sign>0)count++
 }
 return count
}
for(const [side,sign] of [['port',-1],['starboard',1]]){
 const {ports,coal,ash}=schedule[side]
 const lights=ports.filter(([s,z])=>!(s===55.7&&z===-5.39))
 assert.equal(lights.length,sign>0?601:607)
 const inset=lights.filter(([s,h])=>h>-2.7&&h<0&&s>15.24&&s<157.8)
 assert.equal(inset.length,85)
 assert.equal(triangles('CabinReveal.pane',sign),inset.length*46)
 assert.equal(triangles('Lights.glass',sign),lights.filter(row=>!inset.includes(row)).reduce((n,[s,z,d])=>n+(d>.6&&z>-2&&z<0?30:d<.54?10:14),0))
 assert.equal(coal.length,sign>0?20:21)
 assert.equal(triangles('Coal.port',sign),coal.length*2)
 assert.equal(triangles('Ash.port',sign),ash.length*2)
 assert.equal(triangles('Landing.port',sign),8)
 assert.equal(triangles('Cargo.port',sign),4)
 assert(triangles('Name.yellow',sign)>0)
 assert(triangles('Registry.yellow',sign)>0)
 const reg=surfaces.get('shell.Registry.yellow')
 const points=reg.geometry.attributes.position
 for(let i=0;i<points.count;i++)assert(new Vector3().fromBufferAttribute(points,i).applyMatrix4(reg.matrixWorld).z>223)
 assert(!clear(sign*3.83,-26.89,'T'))
 assert(clear(sign*2.99,-25.425,'T'))
 assert(!clear(sign*2.99,-26.65,'T'))
}
assert(clear(0,-22.45,'T')&&!clear(0,-20.64,'T'))
for(const [x,s] of [[-3.71,20.99],[-2.75,20.58],[-1.70,20.58],[2.56,20.58],[3.71,20.99]])assert(!clear(x,-s,'T'))
assert(clear(1.64,-20.58,'T'))
assert(![...surfaces.keys()].some(k=>k.includes('.Rivets.')))

// Exercise actual section loading, near/far hysteresis and eviction offline.
globalThis.window={bundled:{}}
for(const key of ['shell','bridge','amidships','after','fine-amidships',...assets.filter(k=>k.startsWith('room-'))]){
 window.bundled[key]=readFileSync('dist/form/'+key+'.glb','base64')
}
const manager=await stream(new Scene(),{shadowMap:{}})
manager.update(96,false,false)
for(let i=0;i<100&&manager.pending.size;i++)await new Promise(r=>setTimeout(r,10))
assert.equal(manager.live.size,1)
const nearby=manager.live.get('amidships').userData.close
assert.equal(nearby.length,3)
assert(nearby.every(m=>m.isInstancedMesh))
assert.deepEqual(nearby.map(m=>m.count).sort((a,b)=>a-b),[56,432,532])
const saloon=nearby.find(m=>m.count===532)
manager.closeDetail(new Vector3(5,-4.3,79.3))
assert(saloon.visible)
manager.closeDetail(new Vector3(5,7,26))
assert(!saloon.visible)
let saloonReleased=false
saloon.addEventListener('dispose',()=>{saloonReleased=true})
const seats=nearby.find(m=>m.userData.range===5)
assert(seats.isInstancedMesh)
assert.equal(seats.count,432)
manager.closeDetail(new Vector3(0,7,94))
assert(!seats.visible)
manager.closeDetail(new Vector3(0,-11,94))
assert(seats.visible)
let released=false
seats.addEventListener('dispose',()=>{released=true})
for(let n=0;n<200;n++){
 manager.update(96,false,false,new Vector3(14,0,96))
 if(!manager.pending.size)break
 await new Promise(r=>setTimeout(r,10))
}
assert.equal(manager.retry.size,0)
const furniture=manager.live.get('room-amidships-6').userData.close
assert(furniture.length>0)
const here=furniture[0].geometry.boundingBox.getCenter(new Vector3())
manager.closeDetail(here)
assert(furniture[0].visible)
manager.closeDetail(here.clone().add(new Vector3(0,30,0)))
assert(!furniture[0].visible)
for(let i=0;i<100&&manager.pending.size;i++)await new Promise(r=>setTimeout(r,10))
const groups=manager.live.get('fine-amidships').userData.close.filter(m=>m.userData.range===9)
assert(groups.length>2)
const batch=groups[0]
const eye=batch.geometry.boundingBox.getCenter(new Vector3())
function distance(d,visible){
 eye.y=batch.geometry.boundingBox.max.y+d
 manager.closeDetail(eye)
 assert.equal(batch.visible,visible)
}
distance(10,false)
distance(8,true)
distance(10,true)
distance(12,false)
manager.update(96,true,false)
assert.equal(manager.live.size,0)
assert(released&&saloonReleased)
delete globalThis.window
console.log('Checked shell light and door counts by side, lettering, bridge clearance, fastener visibility and eviction')

// Both ends have a full white C strake. The stripe continues below both wells.
for(const sign of [-1,1]){
 for(const [name,depth,stations] of [['UpperSide.chalk',2.7432,[-25,213]],['Sheer.yellow',.085,[-25,5,95,189,213]]]){
  const o=surfaces.get('shell.'+name),p=o.geometry.attributes.position
  for(const s of stations){
   const points=[]
   for(let i=0;i<p.count;i++){
    const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
    if(v.x*sign>0&&Math.abs(v.z-s)<3)points.push(v)
   }
   assert(points.some(v=>points.some(w=>v.z===w.z&&Math.abs(v.y-w.y-depth)<.001)),name+' at '+s)
  }
 }
}
