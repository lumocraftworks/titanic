import {portEnvelope} from './envelope244.mjs'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster,Box3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const meshes=scene.children.filter(o=>['Hull | station loft','shell.hull','shell.UpperSide.hull','shell.UpperSide.chalk','shell.Sheer.yellow'].includes(o.userData.name))
for(const o of meshes)o.traverse(m=>{if(m.isMesh){
 m.material.side=DoubleSide
 m.geometry.boundsTree=new MeshBVH(m.geometry)
 m.raycast=acceleratedRaycast
}})
const pane=scene.children.find(o=>o.userData.name==='shell.Lights.glass')
pane.material.side=DoubleSide
function x(s,h,side=1){
 const direct=sample(s,h,side)
 if(Number.isFinite(direct))return direct
 // At a split edge, require both steel neighbours within 0.15 mm.
 return side*Math.min(...[-.0001,.0001].map(d=>side*sample(s+d,h+d,side)))
}
function sample(s,h,side){
 const ray=new Raycaster(new Vector3(side*12,h,s),new Vector3(-side,0,0),0,12)
 return ray.intersectObjects(meshes,true)[0]?.point.x??side*portEnvelope(ray,pane)
}
import assert from 'node:assert/strict'
import q from '../exterior/controls.json' with {type:'json'}
// At the anchor cheeks the upper shell must open out continuously toward
// the gunwale. Sweep across the stripe control which used to leave a ridge.
for(const side of [-1,1]){
 const width=(s,h)=>side*x(s,h,side)
 const w=[-5.3,-4,-2.78,-1,.5].map(h=>width(-q.bower[0],h))
 assert(w[0]>1.3&&w.at(-1)>3&&w[2]>2&&w[2]<2.6)
 for(let i=1;i<w.length;i++)assert(w[i]>w[i-1]+.1)
 for(const h of [-4,-2.5,-2,-1]){
   let prev=width(-35,h)
   for(let i=1;i<=100;i++){
     const next=width(-35+i/10,h)
     assert(next>prev&&next-prev<.1,[side,h,i,prev,next].join(' '))
     prev=next
   }
 }
}
const casting=scene.children.find(o=>o.userData.name==='shell.StemHawse.iron')
const size=new Box3().setFromObject(casting,true).getSize(new Vector3())
assert(size.x>.58&&size.x<.71&&Math.abs(size.y-2.08)<.01)
const bow=readFileSync('dist/form/bow.glb')
const group=(await new GLTFLoader().parseAsync(bow.buffer.slice(bow.byteOffset,bow.byteOffset+bow.length),'')).scene
group.updateMatrixWorld(true)
const rims=group.children.find(o=>o.userData.name==='bow.Scuttles.port')
let count=0
rims.traverse(o=>{
 if(!o.isMesh)return
 const v=o.geometry.attributes.position
 for(let i=0;i<v.count;i++){
   const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
   if(p.z> -25||p.y>-.35||p.y< -5)continue
   const gap=(p.x-x(p.z,p.y,Math.sign(p.x)))*Math.sign(p.x)
   assert(gap>=-.015&&gap<.09,[gap,p.z,p.y].join(' '))
   count++
 }
})
assert(count>100)
console.log('Bow flare, stem casting and',count,'projected scuttle vertices passed')
// The original D floor, stepped partitions and forward rack feet emerged
// through the narrower shell. Check both streamed and always-visible parts.
let fittings=0
for(const parent of [scene,group]){
 for(const o of parent.children){
   if(!['shell.chalk','shell.deck','shell.WatchRack.iron','bow.WatchRack.iron'].includes(o.userData.name))continue
   o.traverse(m=>{
     if(!m.isMesh)return
     const v=m.geometry.attributes.position
     for(let i=0;i<v.count;i++){
       const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(m.matrixWorld)
       if(p.z> -15||p.z< -33.2||p.y> -.35||p.y< -5.3||Math.abs(p.x)<2.4)continue
       const s=Math.sign(p.x)
       assert(s*p.x<=s*x(p.z,p.y,s)+.002,[o.userData.name,...p.toArray()].join(' '))
       fittings++
     }
   })
 }
}
assert(fittings>1000)
console.log(fittings,'watch space, forepeak and interior vertices checked inside bow')
