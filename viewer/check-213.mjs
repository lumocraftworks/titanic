import assert from 'node:assert/strict'
import {nav,q,move,clear,views,shortcuts} from './walk.js'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {acceleratedRaycast,MeshBVH} from 'three-mesh-bvh'

const parts=new Map()
for(const zone of ['amidships','after']){
 const b=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name
   if(!o.isMesh||!/FeedFilter|PlantPlatforms|PlantFrames|SurfaceHeater|MachineryRoom|MainFeed|Feed177|Pair177|HallStandby/.test(name))return
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   o.raycast=acceleratedRaycast
   parts.set(name,o)
 })
}
let probes=0
const [K,L]=q.plant.limits,Z=q.levels.ER
for(const [j,k,l,col,rows] of [[-1,970,447,939,[166,188]],[1,961,442,933,[653,632]]]){
 const scale=(L-K)/(k-l)
 const pair=nav.aux49.filter(([n,x])=>n==='FeedFilter'&&Math.sign(x)===j).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))
 assert.equal(pair.length,2)
 for(const [i,[,x,s,w,h]] of pair.entries()){
   assert(Math.abs(x-(rows[i]-406)*scale)<.30)
   assert(Math.abs(s-K-(k-col)*scale)<.10)
   assert(Math.abs(h-46*scale)<.06&&Math.abs(w-22*scale)<.06)
   assert(!clear(x,-s,'ER'))
   for(const a of [-1,1])for(const y of [-.626,.45]){
     const ray=new Raycaster(new Vector3(x+a*.319,Z+.2,s-y),new Vector3(0,-1,0),0,.25)
     assert(Math.abs(ray.intersectObject(parts.get('after.PlantPlatforms.port'),false)[0]?.distance-.2)<.001)
     assert(ray.intersectObject(parts.get('amidships.FeedFilter.iron'),false).some(t=>Math.abs(t.point.y-Z)<.001))
     probes+=2
   }
   // Circumference of the spun head, measured from the bulkhead side.
   for(const [v,r] of [[.68,.377],[.766,.342],[.843,.268],[.90,.169]]){
     for(let a=0;a<32;a++){
       const angle=(a+.5)*Math.PI/16
       const R=r*Math.cos(Math.PI/32)
       const p=new Vector3(x+R*Math.cos(angle),Z+.94+R*Math.sin(angle),s-1)
       const ray=new Raycaster(p,new Vector3(0,0,1),0,.5)
       assert(Math.abs(ray.intersectObject(parts.get('amidships.FeedFilter.iron'),false)[0]?.distance-(1-v))<.001,[x,v,a])
       probes++
     }
   }
   const eye=new Vector3(x,Z+1.65,122.84)
   const goal=new Vector3(x,Z+.94,s+.908)
   const ray=new Raycaster(eye,goal.clone().sub(eye).normalize(),0,1.8)
   const hit=ray.intersectObjects([...parts.values()],false)[0]
   assert(hit?.object.userData.name==='amidships.FeedFilter.port'&&hit.point.distanceTo(goal)<.002,[hit?.object.userData.name,hit?.point])
 }
 for(const factor of [1,3,6]){
   const p={level:'ER',x:j*2.57,y:-122.65}
   const path=[[2.57,122.65],[9.21,122.65],[9.21,123.82],[9.21,122.65],[10.84,122.65],[10.84,120.49]]
   for(const [x,s] of [...path.slice(1),...path.reverse().slice(1)]){
     const steps=Math.ceil(Math.hypot(p.x-j*x,p.y+s)/(.023*factor))
     const dx=(j*x-p.x)/steps,dy=(-s-p.y)/steps
     for(let i=0;i<steps;i++)move(p,dx,dy)
     assert(Math.hypot(p.x-j*x,p.y+s)<.001&&p.level==='ER',[x,s,p])
   }
 }
}
for(const key of ['PAIR177','FEEDPUMP','FILTER160']){
 const [,x,y,,,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k))
}
console.log(probes,'filter head and saddle probes, four visible closures and six return trips')
