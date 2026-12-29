// 624 · Forward local gear and hypothetical lower crossing. No new walk.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {assets,plantRegion} from './sections.js'
import {q,nav,clear,walk,zone,travelSpeed,views,shortcuts,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const near=(x,y,tol=.001)=>assert(Math.abs(x-y)<tol,[x,y,tol])
const volume=new Box3(new Vector3(-7,-24,176),new Vector3(7,-17,195))
const mesh=[]
for(const name of assets){
 const bytes=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!volume.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   mesh.push(o)
 })
}
const hit=(group,x,s,h,dx,ds,dh,r)=>new Raycaster(new Vector3(x,h,s),new Vector3(dx,dh,ds),0,r).intersectObjects(group,false)
const shaft='after.ShaftRun.iron'
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const boxes=mesh.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name])
const collisions=b=>boxes.filter(([box,tree,inv])=>box.intersectsBox(b)&&tree.intersectsBox(b,inv)).map(r=>r[3])
const box=(l,r,a,b,h,H)=>new Box3(new Vector3(l,h,a),new Vector3(r,H,b))
const z=q.levels.ER
const tank=q.keel+63*.0254
const slab='shell.MachineryRoom.port'
// Inspect the actual face, gear, gate lift and operator approaches.
// Mesh positions are world metres. A positive station points aft.
const gearID=id=>id?.includes('.ShaftControl624.')
assert.equal(doors.leaves.filter(d=>d.control624).length,2)
const [,vx,vy,yaw,pitch,k]=views[shortcuts.indexOf('GEAR624')]
assert(k==='ER'&&clear(vx,vy,k)&&plantRegion(nav,k,-vy)==='after')
assert(evidence(zone(vx,vy,k)).links.some(([url])=>url.includes('Scott01')))
let legs=0,targets=0
useDoorCollision(doors.blocks)
try{
 for(const [l,x,s,w] of nav.plantGates.slice(-2)){
   const d=doors.leaves.find(t=>t.control624&&t.label==='Bulkhead '+l)
   const [u,t]=d.control624
   near(d.x,x)
   near(t,s-.18)
   near(u,x-.79)
   assert(u+.23<x-w/2-.083)
   assert(!clear(u,-s+.35,k)&&clear(u,-s+.55,k))
   const fixture=box(u-.23,u+.23,s-.2301,s-.0651,z+.79,z+2.01)
   const hardware=collisions(fixture)
   assert(hardware.length===3&&hardware.every(gearID),hardware)
   const plate=mesh.filter(m=>m.userData.name==='shell.MachineryRoom.chalk')
   for(const dx of [-.22,.22])for(const h of [.8,2]){
     near(hit(plate,u+dx,s-.4,z+h,0,1,0,.5)[0]?.point.z,s-.065)
   }
   const frame=box(x-d.w/2,x+d.w/2,s-.066,s+.066,z,z+d.h+d.lift)
   assert(!collisions(frame).some(gearID))
   const cast=(dx,h)=>hit(mesh,u+dx,s-.57,z+h,0,1,0,.60)[0]
   for(const [dx,h,mat,projection] of [[-.17,1.10,'port',.23],[.16,1.39,'buff',.23],[0,1.81,'iron',.23],[.03,1.81,'buff',.21],[-.16,1.30,'iron',.095]]){
     const p=cast(dx,h)
     assert(p.object.userData.name.endsWith('.ShaftControl624.'+mat))
     near(p.point.z,s-projection)
   }
   // Entire working strip ahead of both controls, then across to each gate.
   const standing=box(u-.21,u+.21,s-1.42,s-.25,z+.02,z+1.82)
   assert.deepEqual(collisions(standing),[])
   assert.deepEqual(collisions(box(u-.21,x+.21,s-.79,s-.37,z+.02,z+1.82)),[])
   for(const h of [1.15,1.65]){
     const eye=new Vector3(u,z+h,s-1.2036)
     for(const [dx,H] of [[-.17,1.10],[.16,1.39]]){
       const aim=new Vector3(u+dx,z+H,s-.23).sub(eye).normalize()
       assert.equal(doors.target(eye,aim,k),d)
       assert.equal(doors.target(eye,aim,'E'),undefined)
       targets++
     }
     if(l==='O'){
       near(vx,eye.x)
       near(-vy,eye.z)
       const a=Math.sin(yaw)*Math.cos(pitch),b=-Math.cos(yaw)*Math.cos(pitch),c=Math.sin(pitch)
       assert(gearID(hit(mesh,vx,-vy,z+h,a,b,c,2)[0].object.userData.name))
       assert.equal(doors.target(eye,new Vector3(a,c,b),k),d)
     }
   }
   for(const [X,S] of [[u,s+1.2],[-.94,s-.8]]){
     const eye=new Vector3(X,z+1.65,S)
     const aim=new Vector3(u,z+1.10,t).sub(eye).normalize()
     assert.notEqual(doors.target(eye,aim,k),d)
   }
   assert(doors.blocks(x,s,k))
   for(const speed of [1,3,6])for(const hz of [20,30,60]){
     const p={x:u,y:-(s-.58),level:k}
     doors.set(d,true)
     doors.advance(1)
     assert(!doors.blocks(x,s,k)&&d.raise===d.lift)
     for(const [X,S] of [[x,s-.58],[x,s+.58],[x,s-.58],[u,s-.58]]){
       const dx=X-p.x,dy=-S-p.y,dt=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(dt*hz)
       for(let i=0;i<n;i++)walk(p,1,0,Math.atan2(dx,dy),dt/n,speed)
       near(p.x,X)
       near(-p.y,S)
       assert.equal(p.level,k)
       legs++
     }
     doors.set(d,false)
     doors.advance(1)
     assert(doors.blocks(x,s,k))
   }
 }
}finally{useDoorCollision(null)}
assert.equal(legs,72)
console.log({roundTrips:legs/4,targets})

// Trial only. Ignore the machinery floor strictly within its 120 mm
// thickness. Retain all other cargo, structure, shaft line and fittings.
const floorEntry=boxes.find(r=>r[3]===slab)
function conflicts(b){
 const found=collisions(b)
 if(!found.includes(slab))return found
 for(const [lo,hi] of [[b.min.y,z-.1201],[z+.0001,b.max.y]]){
   const limit=b.clone()
   limit.min.y=Math.max(limit.min.y,lo)
   limit.max.y=Math.min(limit.max.y,hi)
   if(!limit.isEmpty()&&floorEntry[1].intersectsBox(limit,floorEntry[2]))return found
 }
 return found.filter(n=>n!==slab)
}
near(z-tank,1.474)
const crossing=(s,h)=>box(-1.15,1.15,s-.21,s+.21,h,h+1.82)
let open=0
for(let i=0;i<=297;i++){
 const s=190.65+i*.01
 assert(collisions(crossing(s,z+.005)).includes(shaft))
 const low=crossing(s,tank)
 assert(collisions(low).includes(slab))
 const obstacle=conflicts(low)
 if(i>=48&&i<=143)assert(obstacle.includes('after.ShaftRun.port'))
 else {assert.deepEqual(obstacle,[]);open++}
}
assert.equal(open,202)
for(const [s,drop] of [[193.62,1.058],[192.375,1.133],[190.65,1.016]]){
 let lo=tank,hi=z
 for(let i=0;i<19;i++){
   const mid=(lo+hi)/2
   if(conflicts(crossing(s,mid)).length)hi=mid
   else lo=mid
 }
 near(z-lo,drop,.002)
}
// Even a projected exit near O leading directly to the controls
// encounters the bare line. The static gear itself stays clear.
assert.deepEqual(collisions(box(-2.44,1.72,193.41,193.83,z+.02,z+1.82)),[shaft])
assert(clear(-2.23,-193.62,k)&&clear(vx,-193.62,k))
for(const sign of [-1,1])for(const speed of [1,3,6]){
 const p={x:sign*.94,y:-193.62,level:k}
 for(let i=0;i<60;i++)walk(p,1,0,-sign*Math.PI/2,1/30,speed)
 assert(p.x*sign>0&&p.x*sign<.94)
}
for(const s of [191.40,190.65]){
 const issues=new Set()
 const inspect=b=>{
   for(const id of conflicts(b))issues.add(id)
 }
 inspect(box(-1.29,1.29,s-.35,s+.35,tank,tank+1.82))
 for(const x of [-.94,.94]){
   for(let i=1;i<=8;i++){
     const h=tank+(z-tank)*i/8,a=s+.35+.22*(i-1)
     inspect(box(x-.35,x+.35,a,a+.22,h,h+1.82))
   }
 }
 if(s===191.40)assert(issues.has('after.ShaftRun.port'))
 else {
   assert.equal(issues.size,0)
   const lost=graph.filter(([x,t,k])=>k==='ER'&&t/10>s-.35&&t/10<s+1.89&&Math.abs(Math.abs(x/10)-.94)<.35)
   assert(lost.some(r=>r[0]<0)&&lost.some(r=>r[0]>0))
   console.log('190.65 trial interrupted survey nodes',lost.length)
 }
}
assert.equal(atlas.links.find(r=>r.id==='X325').kind,'proposed')
console.log({open,blocked:298-open,blockedAtExistingFloor:298})
