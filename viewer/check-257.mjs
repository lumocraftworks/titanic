// Follow both aft-facing banks on exhibit 14b through the actual exported passages.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,zone,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const space=id=>atlas.spaces.find(o=>o.id===id)
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const surfaces=[]
for(const file of ['shell','room-bridge-2']){
 const bytes=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||file==='shell'&&!['shell.deck','shell.chalk','shell.CabinHead70.deck','shell.CabinLining.chalk'].includes(o.userData.name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   surfaces.push(o)
 })
}
let legs=0,probes=0,sweeps=0
function trial(route){
 for(const points of [route,route.slice().reverse()])for(const speed of [1,3,6]){
   const p={x:points[0][0],y:-points[0][1],level:'C'}
   for(const [x,s] of points.slice(1)){
     const dx=x-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*60)
     for(let j=0;j<steps;j++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level==='C'&&clear(p.x,p.y,'C')&&Math.hypot(x-p.x,s+p.y)<.001,[x,s,p.x,-p.y])
     legs++
   }
 }
}
function checkRay(x,s,z,dx,ds,dz,limit,expect=null){
 const ray=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dz,ds),0,limit)
 const hit=ray.intersectObjects(surfaces,false)[0]
 assert(expect===null?!hit:hit&&Math.abs(hit.distance-expect)<.022,[x,s,z,dx,ds,dz,expect,hit?.distance,hit?.object.userData.name])
 if(expect===1.08)assert.equal(hit.object.userData.name,'shell.deck')
 probes++
}
useDoorCollision(sys.blocks)
try{
 for(const hand of [-1,1]){
   const port=hand<0
   const branch=space(port?'C111':'C153')
   const locker=space(port?'C330':'C331')
   const cabin=space(port?'C110':'C152')
   const bath=space(port?'C108':'C150')
   const alley=space(port?'C091':'C133')
   const [a,b,l,r]=branch.returnBox
   assert.deepEqual(nav.branchReturns[branch.name],branch.returnBox)
   assert.deepEqual([a,b,+(Math.abs(l+r)/2).toFixed(3)],[47.35,48,7.915])
   assert.equal(branch.strip.at(-1)[0],b)
   assert.deepEqual(branch.strip.at(-1).slice(1,3),[l,r])
   assert(zone(hand*8,-47.65,'C').includes(branch.name))
   assert(zone(hand*10.4,-47.65,'C').includes(port?'C-36':'C-37'))
   const link=(id,first,second,s,x)=>{
     const gate=atlas.links.find(o=>o.id==='X'+id)
     assert.deepEqual(gate.spaces.slice().sort(),[first.id,second.id].sort())
     assert.deepEqual(gate.points,[['C',s,hand*x]])
   }
   link(port?416:417,alley,space('C017'),48,5.8)
   link(port?421:483,alley,branch,46.7,6.45)
   link(port?460:463,cabin,branch,46,11.31)
   link(port?461:462,bath,branch,46,7.915)
   link(port?464:488,locker,branch,46.7,12.02)
   for(const [s,owner] of [[42.75,port?'C-30':'C-31'],[44.55,cabin.name],[46.4,locker.name]]){
     const o=nav.cabinLights.find(p=>p.hand===hand&&p.s===s)
     assert.equal(o.room,owner)
     // Include the streamed shelf and both outboard lowers. Forward
     // samples at each locker stop on the inboard jamb, 1.08 m away.
     for(const u of [-.25,0,.25])for(const v of [-.25,0,.25])
       checkRay(hand*13.19,s+u*o.width,o.z+v*o.height,-hand,0,0,1.55,owner===locker.name&&u<0?1.08:null)
   }
   for(const x of [6.9,7.7,8,8.8,9.05]){
     for(const s of [47.22,47.42,47.62,47.84]){
       const h=floor(hand*x,-s,'C')
       checkRay(hand*x,s,h+.5,0,0,-1,.6,.5)
       checkRay(hand*x,s,h+2.1,0,0,1,.6,.437)
     }
     for(const h of [.3,1.15,1.65,2.15])
       checkRay(hand*x,47.18,floor(hand*x,-47.18,'C')+h,0,1,0,1,Math.abs(x-7.915)>.43?.77:h<2?null:.7795)
   }
   const start=[[hand*5.8,49],[hand*5.8,46.7]]
   trial([...start,[hand*7.915,46.7],[hand*7.915,47.65]])
   for(const room of [locker,bath,cabin]){
     const d=sys.leaves.find(o=>o.kind==='room'&&o.label===room.name)
     assert(sys.blocks(d.x,d.s,'C'))
     sys.set(d,true)
     const items=nav.fit28.filter(row=>row[0]===room.name)
     assert.deepEqual(items.map(r=>r[1]).sort(),room===locker?['Shelf']:room===bath?['Basin','Bath','WC']:['Basin','Bed','Bed'])
     for(let j=0;j<30;j++){
       sys.advance(1/60)
       for(let k=0;k<=32;k++){
         const x=d.hx+d.dx*d.w*k/32,s=d.hs+d.ds*d.w*k/32
         for(const [,type,u,v,w,h] of items)
           assert(Math.abs(x-u)>w/2+.04||Math.abs(s-v)>h/2+.04,[room.name,type,k,j])
       }
     }
     assert.equal(d.progress,1)
     sweeps++
   }
   for(const x of [7.915,11.31])trial([...start,[hand*x,46.7],[hand*x,44.86]])
   trial([...start,[hand*12.5,46.7]])
 }
}finally{useDoorCollision(null)}
console.log(probes,'Grand return and light probes,',sweeps,'door sweeps and',legs,'route legs')
