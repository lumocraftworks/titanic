import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {acceleratedRaycast,MeshBVH} from 'three-mesh-bvh'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {nav,q,zone,guidance,clear} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const points=[]
for(const region of ['after-deck-hold','stern']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.includes('Bearing122.'))return
   const pos=o.geometry.attributes.position
   for(let i=0;i<pos.count;i++){
     const v=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
     assert(Math.abs(v.x)<.52)
     points.push(v)
   }
 })
}
const [start,end]=nav.runs51.find(([p])=>p[0]===0)
for(const s of [180,185.4,191.6,197.3]){
 const axis=q.keel+start[2]+(end[2]-start[2])*(s+start[1])/(start[1]-end[1])
 const ring=(x,y,h,r,alongX=false)=>points.filter(v=>{
   const dx=v.x-x,ds=v.z-s-y,dz=v.y-axis-h
   return Math.abs(alongX?dx:dz)<.001&&Math.abs(Math.hypot(ds,alongX?dz:dx)-r)<.001
 }).length
 assert(ring(0,0,.633,.032)>=12,s+' oil feed')
 for(const j of [-1,1]){
   assert(ring(j*.487,0,.26,.05,true)>=6,s+' water union')
   for(const k of [-1,1])assert(ring(j*.38,k*.15,.128,.052)>=6,s+' nut')
 }
}
function network(x,s,k){
 const i=graph.findIndex(([a,b,t])=>t===k&&Math.hypot(a/10-x,b/10-s)<.51)
 assert(i>=0,[x,s,k])
 const seen=new Set([i])
 for(const u of seen)for(const n of graph[u].slice(4))seen.add(n)
 return [...seen].map(n=>graph[n])
}
const port=network(-3,184,'ER'),main=network(0,-11.3,'U')
assert(port.every(([x,s,t])=>x<0&&s>1776&&s<1941&&t==='ER'))
assert(port.some(([,s])=>s===1783)&&port.some(([,s])=>s===1935))
assert(main.some(([x,s,t])=>x===30&&s===1840&&t==='ER'))
assert(!main.some(([x,s,t])=>x<0&&s>1776&&s<1941&&t==='ER'))
for(const [,x,s] of nav.plantGates.slice(-2)){
 assert(x>0&&!clear(-x,-s,'ER'))
}
assert(zone(-1.4,-184.65,'ER').includes('isolated'))
assert(guidance({x:-1.4,y:-184.65,level:'ER'}).includes('unresolved'))
console.log('Four bearing groups, 16 nuts, eight unions and separate port walk checked')

// Previously the red bossing cut through the tunnel well inside its lining.
const shell=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(shell.buffer.slice(shell.byteOffset,shell.byteOffset+shell.byteLength),'')
scene.updateMatrixWorld(true)
const faces=['shell.red','shell.MachineryRoom.chalk'].map(name=>scene.children.find(o=>o.userData.name===name))
for(const o of faces){
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
}
let min=Infinity
for(const d of [-1,1])for(let j=0;j<90;j++)for(const h of [.34,.676,1.1,1.4]){
 const ray=new Raycaster(new Vector3(d*1.1,q.levels.ER+h,181.05+j*.1),new Vector3(d,0,0),0,7)
 ray.firstHitOnly=true
 const [boss,inside]=faces.map(o=>ray.intersectObject(o,false)[0]?.distance)
 assert(boss>inside+.09,[d,j,h,boss,inside])
 min=Math.min(min,boss-inside-.09)
}
console.log('720 lining checks, least sampled bossing margin',min.toFixed(3))
