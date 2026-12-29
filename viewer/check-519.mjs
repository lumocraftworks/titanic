// The transverse provision return must clear the dynamo heads and stay forward of N.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {clear,nav,shortcuts,views,walk,travelSpeed,useDoorCollision} from './walk.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'

const k='AftStore',z=-18.45
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const pair=sys.leaves.filter(d=>d.gate519)
assert.equal(pair.length,2)
const moving=new Group(),fixed=[]
const bounds=new Box3(new Vector3(-6,-19,167),new Vector3(6,-15,178))
for(const stem of ['shell','after','fine-after']){
 const buf=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   const name=o.userData.name||o.parent?.userData.name||''
   if(sys.bind(moving,name,o.geometry,o.material))return
   o.raycast=acceleratedRaycast
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   fixed.push(o)
 })
}
for(const [a,b,w] of [[174.07,177.489,2.87],[176.15,177.489,3.999]]){
 const body=new Box3(new Vector3(-w,z-.06,a),new Vector3(w,z+1.85,b))
 for(const o of fixed){
   const name=o.userData.name||o.parent?.userData.name||''
   if(name.includes('.Cross519.')||name.includes('.FixedJamb.LowerLeaf.'))continue
   assert(!o.geometry.boundsTree.intersectsBox(body,o.matrixWorld.clone().invert()),[name,a,w])
 }
}
const hit=(x,y,s,dx,dy,ds,len,parts)=>new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,ds),0,len).intersectObjects(parts,false)[0]
const near=(a,b)=>Math.abs(a-b)<.001
let walks=0,guided=0,count=0,minimum=Infinity
useDoorCollision(sys.blocks)
try{
 for(const [j,d] of pair.entries()){
   const [,x,y,yaw,,level]=views[shortcuts.indexOf(j?'COLD519':'CROSS519')]
   assert(level===k&&d.level===k&&near(d.z,z)&&d.w===.92&&d.h===2)
   assert(!clear(d.x,-d.s,k))
   for(const h of [1.15,1.65]){
     assert(sys.target({x,y:z+h,z:-y},{x:Math.sin(yaw),z:-Math.cos(yaw)},k)===d)
     for(const sign of [-1,1]){
       const eye={x:d.x+.8*d.us*sign,y:z+h,z:d.s-.8*d.ux*sign}
       assert(sys.target(eye,{x:-d.us*sign,z:d.ux*sign},k)===d)
     }
   }
   const through=()=>hit(d.x-.4*d.us,z+1.15,d.s+.4*d.ux,d.us,0,-d.ux,.8,moving.children)
   sys.sync(moving)
   assert(through())
   assert(sys.set(d,true))
   sys.advance(1)
   sys.sync(moving)
   assert(!through()&&clear(d.x,-d.s,k))
   assert(!sys.set(d,false,{x:d.x,y:z+1.15,z:d.s}))
 }
 // N is still shut during the provision walks. The reachable forward
 // approach must not imply a permanently open division.
 const gate=sys.leaves.find(d=>d.gate520==='X174')
 assert(gate&&!gate.open&&clear(gate.x,-177.12,k)&&!clear(gate.x,-gate.s,k))
 for(const [x,s] of [[-3.33,175.9],[3.33,175.9],[0,173.8],[.9,176.1],[-2.4,177.2],[0,177.6244],[-1.2192,177.6244]]){
   assert(!clear(x,-s,k),[x,s])
 }
 for(const offset of [-.16,0,.16]){
   const path=nav.cross519.map(([x,s],i)=>[x+(i>=6?offset:0),s+(i>0&&i<7?offset:0),k])
   for(let i=1;i<path.length;i++){
     const [a,b]=path[i-1],[u,v]=path[i],steps=Math.ceil(Math.hypot(u-a,v-b)/.035)
     for(let n=0;n<=steps;n++){
       const x=a+(u-a)*n/steps,s=b+(v-b)*n/steps
       assert(clear(x,-s,k),[x,s])
       const base=hit(x,z+.08,s,0,-1,0,.15,fixed)
       const top=hit(x,z+.08,s,0,1,0,3,fixed)
       assert(base&&Math.abs(base.point.y-z)<.04&&top&&top.point.y-base.point.y>=1.85,
         [x,s,base?.object.userData.name,top?.object.userData.name])
       minimum=Math.min(minimum,top.point.y-base.point.y)
       count++
     }
   }
   for(const speed of [1,3,6])for(const hz of [20,30,60]){
     for(const [[x,s],...steps] of [path,[...path].reverse()]){
       const p={x,y:-s,level:k}
       for(const [u,v] of steps){
         const dx=u-p.x,dy=-v-p.y,dt=Math.hypot(dx,dy)/travelSpeed(speed),frames=Math.ceil(dt*hz)
         for(let j=0;j<frames;j++)assert(!walk(p,1,0,Math.atan2(dx,dy),dt/frames,speed))
         assert(p.level===k&&Math.hypot(p.x-u,p.y+v)<.001,JSON.stringify({p,u,v}))
       }
       walks++
       for(const d of pair)sys.set(d,false)
       sys.advance(1)
       const back=[[x,s,k],...steps].reverse().slice(1)
       let waits=0,ticks=0
       while(back.length){
         const result=stepRoute(p,back,1/hz,speed,sys)
         assert(!result.blocked&&!result.to&&++ticks<2500,JSON.stringify([p,back]))
         if(result.waiting)waits++
         sys.advance(1/hz)
       }
       assert(waits&&pair.every(d=>d.progress===1)&&near(p.x,x)&&near(p.y,-s))
       guided++
     }
   }
 }
}finally{useDoorCollision(null)}
assert.equal(walks,54)
assert.equal(guided,54)
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const start=graph.findIndex(([x,s,l])=>l===k&&x>0&&s>1670&&s<1700)
assert(start>=0)
const visited=new Set([start])
for(const id of visited)for(const j of graph[id].slice(4))if(graph[j][2]===k)visited.add(j)
const stair=nav.stairs.findIndex(([name])=>name==='Provisions orlop')
assert(stair>=0&&[...visited].some(i=>graph[i].slice(4).some(j=>graph[j][2]===stair)))
assert([...visited].some(i=>graph[i][1]===1785))
assert([...visited].every(i=>graph[i][1]<1940))
console.log('Orlop provision passage',{walks,guided,count,minimum})
