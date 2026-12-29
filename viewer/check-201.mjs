import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,q,clear,move} from './walk.js'

// Read the two rows independently from Plate VIII, bow right. Compare
// longitudinal residuals with the scan, transverse offsets with the shell.
const [K,L]=q.plant.limits
const z=q.levels.ER
const steel=[],foot=[],casing=[]
for(const region of ['amidships','after']){
 const f=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   if(!/PlantPlatforms|FeedFilter|Wing201|ControlTank|Tank189|Seat189|PlantFrames|MainFeed|Hotwell|PlantMain|Feed177|Pair177|FeedChest64|SteamPair100|Weir185|Branch185|AuxAir|AuxCirculator|AuxCondenser|Neck193|Twin148|Drive152|HallDuplex|HallStandby|Bilge|Auxiliary590/.test(name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   steel.push(o)
   if(name==='after.PlantPlatforms.port')foot.push(o)
   if(name==='after.Wing201.chalk')casing.push(o)
 })
}
function hit(objects,x,s,h,dy,limit){
 const ray=new Raycaster(new Vector3(x,z+h,s),new Vector3(0,dy,0),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObjects(objects,false)[0]
}
assert.equal(foot.length,1)
assert.equal(casing.length,1)
let count=0,residual=0
for(const [hand,row,k,l,cols] of [[-1,108,970,447,[950,909,863,823,791,750]],[1,710,961,442,[940,900,856,815,783,742]]]){
 const units=nav.aux49.filter(([name,x])=>Math.sign(x)===hand&&['Hotwell','MainFeed'].includes(name)).sort((a,b)=>a[2]-b[2])
 assert.equal(units.length,6)
 const scale=(L-K)/(k-l)
 for(const [j,[name,x,s,w,h]] of units.entries()){
   assert.equal(name,j<4?'MainFeed':'Hotwell')
   residual=Math.max(residual,Math.abs(K+(k-cols[j])*scale-s))
   assert(Math.abs((row-406)*scale-x)<.25)
   for(const i of [-1,1])for(const a of [-1,1]){
     const X=x+i*.38,S=s+a*.38
     assert(Math.abs(hit(foot,X,S,.15,-1,.2)?.distance-.15)<.001)
     assert(Math.abs(hit(steel.filter(o=>o.userData.name.includes('.'+name+'.')),X,S,-.04,1,.08)?.distance-.04)<.001)
   }
   assert(!clear(x,-s,'ER'))
   assert(hit(casing,x,s,3.30,1,1)?.distance>.9)
 }
 const end=140.61
 for(let j=0;K+.12+j*.07<end;j++)for(let i=0;i<=77;i++){
   const s=K+.12+j*.07,x=hand*(7.96+i*.07)
   if(!clear(x,-s,'ER'))continue
   assert(Math.abs(hit(foot,x,s,.16,-1,.25)?.distance-.16)<.001,['plating',x,s])
   const obstruction=hit(steel,x,s,.015,1,1.91)
   assert(!obstruction,[x,s,obstruction?.object.userData.name,obstruction?.distance])
   count++
 }
 // Approach the platform inboard of both pump rows. Return along the
 // same flat without entering another compartment or crossing a bed.
 const path=[[hand*2.57,122.65],[hand*11.32,122.65],[hand*11.32,120.85],[hand*11.32,129.17]]
 if(hand>0)path.push([10.005,129.17],[10.005,132.54],[8.36,132.54])
 for(const speed of [1,3,6]){
   const pos={x:path[0][0],y:-path[0][1],level:'ER'}
   for(const [x,s] of [...path.slice(1),...path.slice().reverse().slice(1)]){
     const n=Math.ceil(Math.hypot(x-pos.x,s+pos.y)/(.024*speed)),dx=(x-pos.x)/n,dy=(-s-pos.y)/n
     for(let j=0;j<n;j++)move(pos,dx,dy)
     assert(Math.hypot(pos.x-x,pos.y+s)<.001&&pos.level==='ER',[x,s,pos.x,pos.y])
   }
 }
}
assert(residual<.04&&count>8000,[count,residual])
console.log(count,'wing floor and clearance samples, 48 bed contacts, six round trips. Maximum longitudinal plate residual',residual.toFixed(3),'m')
