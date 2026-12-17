// Study 241. The old exterior-only test reached the pane before the obstruction.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {glaze219} from './glass219.js'
import {floor,q,clear} from './walk.js'

const meshes=[]
let rays=0
for(const region of ['shell','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const g=o.geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox
   if(max.y<4||min.y>7||max.z<48||min.z>57||max.x<6&&min.x>-6)return
   glaze219(o)
   o.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g)
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
 for(const [name,stations] of Object.entries(q.entranceLights)){
   const k=name==='port'?-1:1
   assert.equal(stations.length,k<0?5:4)
   for(const s of stations){
     const base=floor(k*7.714,-s,'T')
     assert(clear(k*6.2,-s,'T')&&clear(k*9,-s,'T')&&!clear(k*7.65,-s,'T'))
     function probe(u,height,open,dir){
       const x=k*(dir>0?6.2:9)
       const hits=new Raycaster(new Vector3(x,base+height,s+u),new Vector3(k*dir,0,0),0,2.8).intersectObjects(meshes,false)
       const glass=hits.filter(r=>r.object.userData.name==='shell.GrandEntrance.glass')
       const opaque=hits.filter(r=>!r.object.material.transparent)
       assert(open?glass.length>0&&!opaque.length:!glass.length&&opaque.length>0,
         [region,s,k,dir,u,height,hits.map(r=>r.object.userData.name)])
       rays++
     }
     for(const dir of [-1,1]){
       for(const h of [1.15,1.65])for(const u of [-.25,0,.25])probe(u,h,true,dir)
       for(const k of [-1,1]){
         probe(k*.075,2.13,true,dir)
         probe(k*.32,2.20,false,dir)
         probe(k*.46,1.65,false,dir)
       }
       probe(0,.48,false,dir)
       probe(0,2.38,false,dir)
     }
   }
 }
}
console.log(rays,'forward entrance probes across nine arches at three streaming stages')
