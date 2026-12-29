// Figure 72. Verify both condenser plates on the visitor side, four covers
// per machine, independent compressor caps and the two side excursions.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,q,move,clear,floor} from './walk.js'

const bytes=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=[]
scene.traverse(o=>{
 if(!o.isMesh||!o.userData.name?.startsWith('after.HallDuplex.'))return
 o.material.side=DoubleSide
 parts.push(o)
})
assert.equal(nav.hall51.length,2)
const Z=q.levels.ER
let probes=0
for(const [x,s] of nav.hall51){
 function hit(u,v,h,dir,distance,material){
   const ray=new Raycaster(new Vector3(x+u,Z+h,s-v),new Vector3(...dir),0,distance+.002)
   const result=ray.intersectObjects(parts,false)[0]
   assert(result&&Math.abs(result.distance-distance)<.001&&result.object.userData.name.endsWith('.'+material),
    JSON.stringify({u,v,h,distance,found:result?.distance,name:result?.object.userData.name}))
   probes++
 }
 // Plain field, border, horizontal rule, J top and leading D upright.
 const inboard=[1,0,0]
 hit(-1.2,0,.246,inboard,.166,'iron')
 hit(-1.2,0,.5805,inboard,.1585,'buff')
 hit(-1.2,0,.372,inboard,.1585,'buff')
 hit(-1.2,.31,.540,inboard,.165,'buff')
 hit(-1.2,.21+.061/3,.420,inboard,.165,'buff')
 for(const sign of [-1,1]){
   for(const y of [-1.58,1.58]){
     const normal=[-sign,0,0]
     hit(sign*1.2,y,.375,normal,.140,'port')
     hit(sign*1.2,y,.488,normal,.144,'iron')
     hit(sign*1.2,y+.12,.375,normal,.133,'buff')
   }
   for(const v of [-1.01,-1.74]){
     hit(sign*.56,v,1.65,[0,-1,0],.125,'buff')
     hit(sign*.56,v-.08,1.65,[0,-1,0],.206,'iron')
     for(const side of [-1,1])hit(sign*.56+side*.108,v,1.65,[0,-1,0],.176,'buff')
   }
 }
 // The bed flange should not hide the plate from the inspection lane.
 for(const eye of [1.15,1.65]){
   const start=new Vector3(-12.24,Z+eye,s)
   const delta=new Vector3(x-1.0415,Z+.372,s).sub(start)
   const ray=new Raycaster(start,delta.clone().normalize(),0,delta.length()+.001)
   assert(Math.abs(ray.intersectObjects(parts,false)[0]?.distance-delta.length())<.001)
   probes++
 }
 for(const speed of [1,3,6]){
   const p={level:'ER',x:-11.89,y:-s}
   for(const target of [-12.24,-11.89]){
     const delta=target-p.x,n=Math.ceil(Math.abs(delta)/(.022*speed))
     for(let i=0;i<n;i++)move(p,delta/n,0)
     assert(clear(p.x,p.y,p.level)&&Math.abs(floor(p.x,p.y,p.level)-Z)<.001)
     assert(p.level==='ER'&&Math.hypot(p.x-target,p.y+s)<.001)
   }
 }
}
console.log(probes,'Hall plate, cover, block and sightline probes with six aisle returns')
