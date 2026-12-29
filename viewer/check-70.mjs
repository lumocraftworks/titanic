// Study 70. Check the exported cabin structure independently from its walk map.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,useDoorCollision,walk} from './walk.js'
import {doorSystem} from './doors.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const data=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const mesh=scene.children.filter(o=>o.userData.name?.startsWith('shell.CabinFront627.')||['shell.chalk','shell.deck','shell.CabinHead70.deck'].includes(o.userData.name))
for(const o of mesh){
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
}
const heads=mesh.filter(o=>o.userData.name==='shell.CabinHead70.deck')
const leaves=nav.leaves.filter(d=>d.family==='RoomLeaf')
assert.equal(leaves.length,282)
for(const d of leaves){
 const ray=new Raycaster(new Vector3(d.x+.18*d.us,d.z+2.105,d.s-.18*d.ux),new Vector3(-d.us,0,d.ux),0,.3)
 const distance=ray.intersectObjects(heads,false)[0]?.distance
 assert(Math.abs(distance-.1395)<.001,d.label)
}
let count=0
function hit(x,s,h,dx,ds,dy,limit){
 count++
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'C')+h,s),new Vector3(dx,dy,ds),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObjects(mesh,false)[0]?.distance
}
const ids=['C129','C087','C130','C088','C131','C089']
const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(doors.blocks)
try{
for(const [i,id] of ids.entries()){
 const name='C-'+(i+1)
 const room=atlas.spaces.find(r=>r.id===id)
 assert.equal(room.name,name)
 const [a,b,l,r]=room.box
 assert.deepEqual(nav.accommodation.find(c=>c[0]===name).slice(1,5),room.box)
 const [link]=atlas.links.filter(o=>o.spaces.includes(id))
 const [[deck,s,x]]=link.points
 assert.equal(deck,'C')
 assert.equal(s,b)
 assert(link.spaces.includes('C086'))
 const d=doors.leaves.find(o=>o.kind==='room'&&o.label===name)
 assert(Math.hypot(d.x-x,d.s-s)<.001)
 assert.equal(room.access.length,1)
 assert.equal(link.width,.86)
 assert.deepEqual([a,b],[15.24,18.45])
 assert(Math.abs((r-l)-3.1625)<.0001)
 const assertNear=(actual,target,tolerance)=>assert(Math.abs(actual-target)<tolerance,name+' '+actual+' expected '+target)
 // Check slabs from inside the room and all four wall planes.
 for(let j=0;j<12;j++)for(let k=0;k<12;k++){
   const X=l+(r-l)*(j+.5)/12,S=a+(b-a)*(k+.5)/12
   assertNear(hit(X,S,.25,0,0,-1,.4),.25,.025)
   assertNear(hit(X,S,1.5,0,0,1,1.3),1.037,.025)
 }
 for(let j=0;j<30;j++){
   const X=l+(r-l)*(j+.5)/30,S=a+(b-a)*(j+.5)/30
   for(const h of [.12,.5,1,1.5,1.95,2.1,2.41]){
     for(const gap of [hit(l+.18,S,h,-1,0,0,.4),hit(r-.18,S,h,1,0,0,.4)])
       assertNear(gap,.13,.012)
     const front=hit(X,a+.18,h,0,-1,0,.4)
     const dx=Math.min(...[7,14,28,35].map(ft=>Math.abs(Math.abs(X)-ft*.3048)))
     const round=Math.abs(X)>9.6
     const margin=Math.max(dx-(round?.1524:.2159),Math.hypot(dx,h-1.8288)-(round?.1524:.2794))
     // Study 627. The sightline meets glass, rim or solid lining.
     if(margin<-.008)assertNear(front,.18,.001)
     else if(margin<.075)assertNear(front,.15,.036)
     else assertNear(front,.13,.012)
     const rear=hit(X,b-.18,h,0,1,0,.4)
     if(Math.abs(X-x)>.54||h>2.04)assertNear(rear,.13,.06)
     else if(Math.abs(X-x)<.32)assert.equal(rear,undefined)
   }
 }
 for(const dx of [-.28,0,.28]){
   assert.equal(hit(x+dx,b-.18,2,0,1,0,.4),undefined)
   for(const h of [2.06,2.11,2.15])assertNear(hit(x+dx,b-.18,h,0,1,0,.4),.1395,.003)
 }
 const fit=nav.fit28.filter(([n])=>n===name)
 assert.deepEqual(fit.map(o=>o[1]).sort(),['Basin','Bed','Bed','Desk','Press'])
 for(const [j,[,,u,v,w,h]] of fit.entries()){
   assert(u-w/2>l&&u+w/2<r&&v-h/2>a&&v+h/2<b)
   for(const [,,X,S,W,H] of fit.slice(j+1))
     assert(Math.abs(X-u)>=(w+W)/2||Math.abs(S-v)>=(h+H)/2)
 }
 for(const speed of [1,3,6])for(const sign of [-1,1]){
   function cross(){
     const p={x,y:-s+sign*.37,level:'C'}
     for(let n=0;n<8;n++)walk(p,sign,0,Math.PI,.0925/(1.4*speed),speed)
     return sign*(-p.y-s)
   }
   assert(cross()<0,name)
   doors.set(d,true)
   doors.advance(1)
   assert(cross()>.36,name)
   doors.set(d,false)
   doors.advance(1)
 }
}
}finally{useDoorCollision(null)}
console.log('Six fitted cabin envelopes,',count,'shell probes, 30 fixtures and 36 bidirectional speed trials passed')
