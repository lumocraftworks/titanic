// Study 274. The frame, pane and actual arched hole must agree on both faces.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {floor} from './walk.js'
import {glaze219} from './glass219.js'

const layers=[]
for(const zone of ['shell','bridge','amidships','fine-bridge','fine-amidships','room-bridge-3','room-bridge-4','room-amidships-4']){
 const bytes=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   const {min,max}=o.geometry.boundingBox
   if(max.y<1||min.y>4.8||max.z<56||min.z>67) return
   glaze219(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   layers.push(o)
 })
}
let count=0
function arch(x,s,end=false){
 const pane=end?'shell.GrandEnd.glass':'shell.GrandBay.glass'
 const z=floor(x,-s,'A')
 for(const sign of [-1,1])for(const hand of [-1,1]){
   for(const [u,h,open] of [[.255,1.11,true],[.255,1.63,true],[.082,2.15,true],[.342,2.24,false],[.465,1.54,false],[.20,.61,false]]){
     const dir=end?new Vector3(0,0,sign):new Vector3(sign,0,0)
     const at=new Vector3(end?x+hand*u:x,z+h,end?s:s+hand*u).addScaledVector(dir,-.30)
     const hits=new Raycaster(at,dir,0,.6).intersectObjects(layers,false)
     const names=hits.map(t=>t.object.userData.name)
     if(open)assert(names.includes(pane)&&hits.every(t=>t.object.material.transparent),[x,s,u,h,hand,names])
     else assert(names.includes('shell.chalk')&&!names.includes(pane),[x,s,u,h,hand,names])
     count++
   }
 }
}
for(const x of [-8.6,8.6])for(const s of [57.28,59.10,62.75,64.60])arch(x,s)
for(const x of [-5.61,-4.10])arch(x,65.8,true)
console.log(count,'two-sided rays across ten arched openings, shoulders, piers and sills')

import {zone,guidance} from './walk.js'
for(const [x,s] of [[-.79,62.89],[0,63.17],[4.12,60.92]]){
 assert.equal(zone(x,-s,'A'),'Forward Grand · A Deck')
 assert.match(guidance({x,y:-s,level:'A'}),/Starboard passage/)
}
assert.equal(zone(-1.86,-135.78,'A'),'After Grand · A Deck')
assert.match(guidance({x:4,y:-62.04,level:'C'}),/offices to starboard/)
