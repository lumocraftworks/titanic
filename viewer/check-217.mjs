// Check both half-shafts and both open crank throws on each Hall machine.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,q,move,clear} from './walk.js'

const b=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
scene.updateMatrixWorld(true)
const parts=[]
scene.traverse(o=>{
 if(o.isMesh&&o.userData.name?.startsWith('after.HallDuplex.')){
   o.material.side=DoubleSide
   parts.push(o)
 }
})
assert.equal(parts.length,3)
assert.equal(nav.hall51.length,2)
let probes=0
const Z=q.levels.ER
for(const [x,s] of nav.hall51){
 const S=s-1.35
 function test(u,h,dir,distance){
   const ray=new Raycaster(new Vector3(x+u,Z+h,S),new Vector3(...dir),0,distance+.001)
   const found=ray.intersectObjects(parts,false)[0]?.distance
   assert(Math.abs(found-distance)<.001,[s,u,h,dir,found,distance])
   probes++
 }
 test(0,1.19,[0,-1,0],1.07)
 for(const side of [-1,1]){
   // The closest metal to the centre should be the flywheel face.
   test(0,1.19,[side,0,0],.024)
   // A through-shaft at either crank would obstruct the connecting rod.
   test(side*.561,1.19,[0,-side,0],.123)
   test(side*.906,1.49,[0,-1,0],.041)
   for(const k of [-1,1]){
     test(side*.56,1.19-side*.03,[k,0,0],.030)
     const ray=new Raycaster(new Vector3(x+side*.906,Z+1.35,S+k*.18),new Vector3(0,-1,0))
     assert(Math.abs(ray.intersectObjects(parts,false)[0]?.distance-.061)<.001)
     probes++
   }
   test(side*.338,1.38,[0,-1,0],.106)
   test(side*.748,1.38,[0,-1,0],.106)
   test(side*1.20,1.19,[-side,0,0],.156)
 }
}
for(const speed of [1,3,6]){
 const p={level:'ER',x:-11.89,y:-129.78}
 for(const s of [132.11,137.05,140.06,137.05,132.11,129.78]){
   const steps=Math.ceil(Math.abs(s+p.y)/(.022*speed))
   const dy=(-s-p.y)/steps
   for(let j=0;j<steps;j++)move(p,0,dy)
   assert(clear(p.x,p.y,'ER')&&p.level==='ER'&&Math.hypot(p.x+11.89,p.y+s)<.001)
 }
}
console.log(probes,'Hall probes, four open throws and three two-way wing walks')
