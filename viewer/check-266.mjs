// D dining screens. Probe the relief on both sides and check unobstructed
// glass through each pair of actual sidelights independently in check-237.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q} from './walk.js'

const csv=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').map(r=>r.split(','))
const windows=csv('windows28')
const [front,aft]=q.passenger.dining
const screens=csv('windows233').filter(([,band,,s,mesh])=>
 band==='D'&&s>front&&s<aft&&mesh==='shell.SaloonLights.glass')
assert.equal(screens.length,42)
const data=readFileSync('dist/form/amidships.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
scene.updateMatrixWorld(true)
const details=[]
let triangles=0
scene.traverse(m=>{
 if(!m.isMesh||!m.userData.name?.startsWith('amidships.SaloonLights.'))return
 assert(!m.material.map)
 m.geometry.boundsTree=new MeshBVH(m.geometry)
 m.raycast=acceleratedRaycast
 details.push(m)
 triangles+=m.geometry.index.count/3
})
assert.equal(details.length,2)
assert(triangles<=25464,triangles) // 8 reception, 42 dining. Previously 34,200.

const ports=new Set()
let probes=0
for(const [id,,side,,,,,linked] of screens){
 const [, ,s,x,z,w,h]=windows[id].map(Number)
 assert.equal(h,1.54)
 const pair=linked.split(' ')
 assert.equal(pair.length,2)
 for(const number of pair){
   const r=windows[number]
   assert(r[0]==='D'&&r[1]===side&&r[8]==='shell.Lights.glass'&&Math.abs(r[2]-s)<.03)
   ports.add(number)
 }
 const edge=w/2-.060,step=edge/3
 const ray=new Raycaster()
 ray.far=.20
 function probe(u,v,lead=true){
   for(const dir of [-1,1]){
     ray.set(new Vector3(x-dir*.10,z+v,s+u),new Vector3(dir,0,0))
     const hits=ray.intersectObjects(details,false)
     const key=[id,s,u,v,dir]
     if(lead){
       assert(hits.some(hit=>hit.object.userData.name.endsWith('.iron')),key)
       assert(hits.every(hit=>Math.abs(hit.point.x-x)<.016),key)
     }else assert.equal(hits.length,0,key)
     probes++
   }
 }
 // Both rings at the middle of a facet, then the eight radial bars.
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4
   for(const r of [.120,.204]){
     const b=a+Math.PI/16,R=r*Math.cos(Math.PI/16)
     probe(R*Math.cos(b),R*Math.sin(b))
   }
   probe(.16*Math.cos(a),.16*Math.sin(a))
 }
 for(const sign of [-1,1]){
   probe(sign*edge,.12)
   probe(.037,sign*.700)
   probe(sign*(edge+2*step)/2,.102)
   for(const u of [-2*step,0,2*step]){
     probe(u+step/2,sign*.281)
     probe(u-step/2,sign*.653)
   }
   // Removed vertical divisions and crossrails. Stay between lead strips.
   probe(sign*w/6,.05,false)
   probe(.002,sign*.36,false)
 }
 probe(.004,.30-.77,false)
 probe(.002,1.20-.77,false)
}
assert.equal(ports.size,84)
console.log(screens.length,'D dining screens,',ports.size,'linked sidelights,',probes,'two-way relief and clearance probes,',triangles,'triangles in two amidships batches')
