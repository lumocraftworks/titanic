// Engine casing beside L. Reject apparent exits through fitted rooms.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {clear,floor} from './walk.js'
const volume=new Box3(new Vector3(-10,-22,140),new Vector3(10,7,158.5))
const mesh=[]
for(const id of assets){
 const b=readFileSync('dist/form/'+id+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!volume.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   mesh.push(o)
 })
}
function ray(x,s,h,dx,dy,length){
 const r=new Raycaster(new Vector3(x,h,s),new Vector3(dx,dy,0),0,length)
 return r.intersectObjects(mesh,false)
}
const name=r=>r.object.userData.name??r.object.parent?.userData.name
const longitudinal=(x,s,h,l)=>new Raycaster(new Vector3(x,h,s),new Vector3(0,0,1),0,l).intersectObjects(mesh,false)
const stations=(x,n)=>Array.from({length:n},(_,i)=>x+i*.05)
const frame=r=>name(r)==='after.PlantFrames.chalk'&&Math.abs(r.point.y+10.874)<.002
// The dotted profile is a projection. Test its entire inner breadth,
// not an assumed single staircase axis or an unobstructed shaft.
let upper=0,cap=0,first=0
for(const s of stations(141.10,33))for(const x of stations(-2.8,113)){
 const hits=ray(x,s,-21.12,0,1,28)
 assert(hits.some(frame))
 for(const [a,b] of [[-2,-1.7],[0,1],[4,4.6],[6,6.95]])
   assert(hits.some(h=>name(h)==='shell.deck'&&h.point.y>a&&h.point.y<b),JSON.stringify({x,s,a,b}))
 upper++
}
for(const s of stations(142.10,86))for(const x of stations(-2.8,113)){
 const hits=ray(x,s,-21.12,0,1,12.4)
 assert(hits.some(frame))
 if(frame(hits[0]))first++
 cap++
}
assert.deepEqual([upper,cap,first],[3729,9718,3864])
// Two possible lower starts, then projections of the port mark and spiral.
for(const [x,s,bases,unobstructed] of [[0,142.55,255,255],[-1,142.05,255,255],[-2.1,145.77,0,192],[-2.1,141.9,255,102]]){
 let walkable=0,free=0
 for(const u of stations(x-.35,15))for(const v of stations(s-.4,17)){
  const hits=ray(u,v,-21.12,0,1,12.4)
  if(frame(hits[0]))free++
  if(clear(u,-v,'ER'))walkable++
  assert(!clear(u,-v,'E'))
 }
 assert.deepEqual([walkable,free],[bases,unobstructed])
}
// Include the narrow space immediately abaft L and test both sides.
let sides=0,lining=0
for(const s of stations(141.10,107))for(const x of [-2.50,2.50])for(const h of [.25,1.15,1.65]){
 const z=floor(-8.54,-s,'E')+h
 const hit=ray(x,s,z,Math.sign(x),0,6.04)[0]
 assert(hit&&name(hit)==='shell.chalk')
 if(Math.abs(Math.abs(hit.point.x)-3.283)<.002)lining++
 sides++
}
assert.deepEqual([sides,lining],[642,624])
// The wash bay door lies behind a continuous side. The store door is
// approachable from within the store, not through the forward shelving.
for(const [s,wall] of [[145.77,true],[147.98,false]]){
 const hits=ray(-2.13,s,floor(-5.78,-s,'E')+1.15,-1,0,6.41)
 assert.equal(hits.some(h=>name(h)==='shell.chalk'),wall)
 assert(hits.some(h=>name(h)==='shell.LowerLeaf.deck'))
}
let store=0
for(const x of stations(-2.48,15))for(const h of stations(.25,29)){
 const z=floor(-5.78,-147.98,'E')+h
 const hits=longitudinal(x,145.6,z,2.38)
 assert(hits.some(h=>name(h)==='shell.chalk'&&Math.abs(h.point.z-146.803)<.002))
 assert(hits.some(h=>name(h)==='after.Shelf180.deck'&&Math.abs(h.point.z-146.940)<.002))
 store++
}
assert.equal(store,435)
console.log('Turbine casing, blocked columns and side transfers',{upper,cap,first,sides,lining,store})
