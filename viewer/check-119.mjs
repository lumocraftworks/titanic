import {inspectBank} from './bank116.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

// Study 480 replaces the old straight bank with transverse entrances.
// Only B's forward outer corner uses the smaller reserve at the
// projected trim envelope 85 mm below the cabin floor. See study 482.
await inspectBank('g',[177,215],['well'],.185)
await inspectBank('g',[178,179,216,217,353,354],['well'])
const bytes=readFileSync('dist/form/well.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const seat=scene.children.find(o=>o.userData.name==='well.SillSeat119.iron')
seat.material.side=DoubleSide
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(t=>t.label==='G Deck · Forward third-class cabin')
assert.equal(leaves.length,8)
useDoorCollision(doors.blocks)
let returns=0
try{
 for(const door of leaves){
   const {x,s,level:k,z,ux}=door,sign=s<1?1:s<3?-1:1
   assert.equal(Math.abs(ux),1)
   for(const u of [-.34,0,.34]){
     const X=x+u,S=s-ux*.075
     const ray=new Raycaster(new Vector3(X,z-.10,S),new Vector3(0,1,0),0,.35)
     const d=ray.intersectObject(seat,false)[0]?.distance
     assert(Math.abs(d-.076)<.001&&z-.024<floor(X,-S,k),[x,s,u,d])
   }
   for(const speed of [1,3,6]){
     const p={x,y:s<1?.33:-3.335,level:k}
     const start=-p.y
     for(const target of [s+sign*1.1,start]){
       const facing=Math.sign(target+p.y)
       const aim=doors.target({x,y:floor(x,p.y,k)+1.52,z:-p.y},{x:0,z:facing},k)
       assert.equal(aim,door)
       assert(!clear(x,-s,k))
       doors.set(door,true);doors.advance(1)
       const dt=Math.abs(target+p.y)/travelSpeed(speed),n=Math.ceil(dt*30)
       for(let j=0;j<n;j++)walk(p,1,0,facing===1?Math.PI:0,dt/n,speed)
       assert(p.level===k&&Math.hypot(p.x-x,p.y+target)<.001&&clear(p.x,p.y,k),[x,s,target,p.x,-p.y])
       assert(doors.set(door,false));doors.advance(1)
     }
     returns++
   }
 }
}finally{useDoorCollision(null)}
assert.equal(returns,24)
console.log('Eight forward G cabin sills, 24 seat probes and 24 doorway returns passed')
