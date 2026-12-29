// Test the forward C accommodation against Blender output, including hull interfaces.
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
const mesh=scene.children.filter(o=>o.userData.name?.startsWith('shell.CabinFront627.')||['shell.chalk','shell.deck','shell.CabinHead70.deck','shell.CabinLining.chalk'].includes(o.userData.name))
const shell=scene.children.filter(o=>o.isMesh)
for(const o of shell){
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
}
export function inspect(rows,passageLights=[]){
let trials=0,count=0,lights=0,fixtures=0
function probe(objects,x,s,h,dx,ds,dy,limit){
 count++
 const ray=new Raycaster(new Vector3(x,h,s),new Vector3(dx,dy,ds),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObjects(objects,false)
}
function verifyLight(o,name,side){
   lights++
   assert.equal(o.hand,side==='port'?-1:1)
   for(const dir of [-1,1])for(let i=0;i<24;i++){
     const angle=i*Math.PI/12
     for(const radius of [.78,1.16]){
       const span=Math.min(o.height/2,o.width/(2*Math.abs(Math.cos(angle))))
       const u=o.s+Math.cos(angle)*span*radius,H=o.z+Math.sin(angle)*span*radius
       const hits=probe(shell,o.hand*(dir===1?12.46:14),u,H,o.hand*dir,0,0,1.54)
       assert(hits.length,[name,u,H])
       if(radius<1)assert(hits.every(({object:m})=>m.userData.name==='shell.CabinReveal.pane'&&m.material.transparent),[name,u,H,hits.map(o=>o.object.userData.name)])
       else assert(hits.some(({object:m})=>!m.material.transparent),[name,u,H])
     }
   }
 }
// Continue testing the same shell lights if a corrected room boundary
// puts one in the passage rather than in a numbered cabin.
for(const o of passageLights)verifyLight(o,o.room,o.room.startsWith('Port')?'port':'starboard')
const rooms=rows||readFileSync('docs/spaces/cabins28.csv','utf8').split('\n').slice(7,19)
if(!rows)assert.deepEqual(rooms.map(line=>line.split(',')[0]),[7,8,9,10,11,12,14,15,16,17,18,19].map(n=>'C-'+n))
const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(doors.blocks)
try{
for(const row of rooms){
 const [name,id,side,start,end,linkID,stations]=row.split(',')
 const room=atlas.spaces.find(o=>o.id===id)
 const [a,b,l,r]=room.box
 assert.equal(room.name,name)
 assert.deepEqual([a,b],[+start,+end])
 assert.deepEqual(nav.accommodation.find(c=>c[0]===name).slice(1,5),room.box)
 assert.deepEqual(room.access,linkID.split(' '))
 const openings=room.access.map(id=>{
   const link=atlas.links.find(o=>o.id===id)
   assert.equal(link.spaces.length,2)
   const [[deck,s,x]]=link.points
   assert.equal(deck,'C')
   const lateral=x===l||x===r
   assert(lateral||s===a||s===b)
   assert.equal(link.width,['X1747','X1749','X1758','X1761','X1762','X1767','X1768'].includes(id)?.76:.86)
   const door=doors.leaves.find(o=>o.kind==='room'&&Math.hypot(o.x-x,o.s-s)<.001)
   assert(door,name)
   return {door,x,s,lateral,half:link.width/2}
 })
 assert(openings.some(o=>o.door.label===name),name)
 const lateral=openings.some(o=>o.lateral)
 function near(X,S,h,dx,ds,dy,want,tol=.013){
   const d=probe(mesh,X,S,floor(X,-S,'C')+h,dx,ds,dy,1.4)[0]?.distance
   if(want===null)assert(d===undefined||d>.35,[name,X,S,h,d])
   else assert(Math.abs(d-want)<tol,[name,X,S,h,dx,ds,dy,d,want])
 }
 for(let j=0;j<12;j++)for(let k=0;k<12;k++){
   const X=l+(r-l)*(j+.5)/12,S=a+(b-a)*(k+.5)/12
   // The 150 × 200 mm jamb blocks in passenger.py stand 220 mm high.
   // Test their tops where they cover a sample, then the floor below.
   if(openings.some(({x,s,lateral,half})=>Math.abs(lateral?X-x:S-s)<.10&&Math.abs(Math.abs(lateral?S-s:X-x)-half)<.075)){
     near(X,S,.25,0,0,-1,.03,.005)
     near(X,S,.15,0,0,-1,.15,.025)
   }else near(X,S,.25,0,0,-1,.25,.025)
   near(X,S,2.40,0,0,1,.137,.025)
 }
 const windows=nav.cabinLights.filter(o=>o.room===name)
 assert.deepEqual(windows.map(o=>o.s),stations?stations.split(' ').map(Number):[])
 for(let i=0;i<30;i++){
   const margin=Number(name.slice(2))>=33?.11:0
   // C-16–19 now have a 2.80 m return. A half-step of 46.7 mm
   // would put the probe inside the 50 mm end wall at each corner.
   const inset=b-a<3&&['C-16','C-17','C-18','C-19'].includes(name)?.06:margin
   const X=l+margin+(r-l-2*margin)*(i+.5)/30,S=a+inset+(b-a-2*inset)*(i+.5)/30
   for(const h of [.12,.5,1,1.5,1.95,2.1,2.41]){
     for(const dir of [-1,1]){
       const edge=dir<0?l:r
       if(Math.abs(edge)<12.65||!windows.some(o=>Math.abs(o.s-S)<=o.w+.01&&Math.abs(o.z-floor(edge,-S,'C')-h)<=o.h+.01))
       {
         const gap=Math.min(...openings.filter(o=>o.x===edge).map(o=>Math.abs(S-o.s)))
         if(gap>.54||h>2.04)near(edge-dir*.18,S,h,dir,0,0,.13,lateral?.06:.013)
         else if(gap<.32)near(edge-dir*.18,S,h,dir,0,0,null)
       }
       const station=dir<0?a:b
       const gap=Math.min(...openings.filter(o=>o.s===station).map(o=>Math.abs(X-o.x)-o.half))
       if(station===15.24&&dir<0){
         // C-7 and C-8 meet the round outer lights of study 627.
         const radius=Math.hypot(Math.abs(X)-35*.3048,h-1.8288)
         if(radius<.145)near(X,station+.18,h,0,-1,0,.18,.001)
         else if(radius<.19)near(X,station+.18,h,0,-1,0,.15,.036)
         else near(X,station+.18,h,0,-1,0,.13,.013)
       }else if(gap>.11||h>2.04)near(X,station-dir*.18,h,0,dir,0,.13,.06)
       else if(gap<-.11)near(X,station-dir*.18,h,0,dir,0,null)
     }
   }
 }
 for(const {x,s,lateral} of openings){
 const direction=s===b||x===r?1:-1
 for(const dx of [-.28,0,.28])for(const h of [2,2.06,2.11,2.15])
   if(lateral)near(x-direction*.18,s+dx,h,direction,0,0,h===2?null:.1395,.003)
   else near(x+dx,s-direction*.18,h,0,direction,0,h===2?null:.1395,.003)
 }
 for(const o of windows)verifyLight(o,name,side)
 const fit=nav.fit28.filter(o=>o[0]===name)
 assert(fit.length)
 fixtures+=fit.length
 for(const [j,[,,u,v,w,h]] of fit.entries()){
   assert(u-w/2>l&&u+w/2<r&&v-h/2>a&&v+h/2<b)
   for(const [,,X,S,W,H] of fit.slice(j+1))
     assert(Math.abs(X-u)>=(w+W)/2||Math.abs(S-v)>=(h+H)/2)
 }
 for(const {x,s,lateral,door} of openings)for(const speed of [1,3,6])for(const sign of [-1,1]){
   trials++
   function cross(){
     const p={x:lateral?x-sign*.37:x,y:lateral?-s:-s+sign*.37,level:'C'}
     for(let n=0;n<8;n++)walk(p,sign,0,lateral?Math.PI/2:Math.PI,.0925/(1.4*speed),speed)
     return sign*(lateral?p.x-x:-p.y-s)
   }
   assert(cross()<0,name)
   doors.set(door,true)
   doors.advance(1)
   assert(cross()>.36,name)
   doors.set(door,false)
   doors.advance(1)
 }
}
}finally{useDoorCollision(null)}
if(!rows)assert.equal(lights,14)
console.log(rooms.length,'cabins,',lights,'lights,',count,'rays,',fixtures,'footprints and',trials,'threshold trials passed')
return {lights,fixtures,count}
}
inspect()
