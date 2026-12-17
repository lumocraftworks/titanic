// Test the exported room chunk in the furniture's local coordinates.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,floor} from './walk.js'

const file=readFileSync('dist/form/room-bridge-1.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
scene.updateMatrixWorld(true)
const meshes=new Map()
scene.traverse(o=>{
 if(!o.isMesh||!o.userData.name?.includes('.Joinery243.'))return
 o.material.side=DoubleSide
 meshes.set(o.userData.name.split('.').at(-1),o)
})
assert.equal(meshes.size,3)
const counts={Bed:0,Press:0,Basin:0,Desk:0}
let checks=0
for(const [name,type,x,s,w,d,j,axis] of nav.fit28){
 if(!/^C-(9|1[0124-9])$/.test(name)||!(type in counts))continue
 counts[type]++
 const L=(axis?w:d)/2,D=(axis?d:w)/2
 const origin=new Vector3(x,floor(x,-s,'C'),s)
 const local=(u,v,z)=>new Vector3(j*(axis?u:v),z,j*(axis?-v:u))
 function probe(material,u,v,z,distance){
   const ray=new Raycaster(origin.clone().add(local(u,v,z)),local(0,-1,0),0,.14)
   const h=ray.intersectObject(meshes.get(material),false)[0]
   assert(distance===null?!h:h&&Math.abs(h.distance-distance)<.002,[name,type,u,v,z,distance,h?.distance])
   checks++
 }
 if(type==='Bed'){
   probe('chalk',0,D,.10,.034)
   probe('chalk',.036,D,.10,.057)
   probe('chalk',0,D,.028,null)
   probe('deck',0,D,.255,.022)
 }else if(type==='Basin'){
   for(const k of [-1,1]){
     const u=k*(L-.091)/2
     probe('deck',u,D,.704,.0165)
     probe('deck',u,D,.45,null)
   }
 }else if(type==='Press'){
   probe('buff',0,.04,1.675,.081)
   probe('buff',0,.04,1.59,null)
   probe('deck',0,D,2.028,.006)
   probe('deck',0,D,.08,.0405)
 }else if(type==='Desk'){
   probe('deck',0,D,.836,.037)
   for(const k of [-1,1])probe('buff',k*(L-.039),0,.91,.057)
 }
}
assert.deepEqual(counts,{Bed:20,Press:10,Basin:10,Desk:2})
console.log(counts,checks,'forward C Deck fitting and clearance probes')
