import assert from 'node:assert/strict'
import {inspectBank} from './bank116.mjs'
import {nav,clear,walk,travelSpeed,useDoorCollision,floor} from './walk.js'
import {doorSystem} from './doors.js'

const ids=Array.from({length:10},(_,i)=>282+i)
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.level==='N'&&d.family==='LowerLeaf')
assert.equal(leaves.length,ids.length)
useDoorCollision(doors.blocks)
try{
 for(const id of ids){
   const [k,a,b,l,r]=nav.lowerRooms[id-1]
   const leaf=leaves.find(d=>d.s>a&&d.s<b&&(Math.abs(d.x-l)<.001||Math.abs(d.x-r)<.001))
   assert(leaf&&k==='N',id)
   const {x,s,turn}=leaf
   const inner=id===282||id===285
   const hand=Math.sign(x)
   assert.equal(turn,inner?-hand:hand)
   const lane=hand*(inner?3.08:4.27)
   const inside=inner?hand*1.32:x+hand*Math.min(.94,(r-l)/2)
   for(const speed of [1,3,6]){
     const p={x:lane,y:-s,level:k}
     for(const end of [inside,lane]){
       const dx=end-p.x
       assert(!clear(x,-s,k))
       assert.equal(doors.target({x:p.x,y:floor(p.x,p.y,k)+1.48,z:s},{x:Math.sign(dx),z:0},k),leaf)
       doors.set(leaf,true)
       doors.advance(1)
       const dt=Math.abs(dx)/travelSpeed(speed),n=Math.ceil(dt*30)
       for(let i=0;i<n;i++)walk(p,1,0,Math.sign(dx)*Math.PI/2,dt/n,speed)
       assert(p.level===k&&Math.hypot(p.x-end,p.y+s)<.001,id)
       doors.set(leaf,false)
       doors.advance(1)
       assert(clear(p.x,p.y,k),id)
     }
   }
 }
}finally{useDoorCollision(null)}
console.log('30 two-way door trials including both outboard openings')
for(const id of [284,287]){
 const [k,a,b,l,r]=nav.lowerRooms[id-1]
 assert.equal(b,208.27)
 const side=Math.sign(l)
 for(const x of [side*4.27,(l+r)/2]){
   assert(clear(x,-207.96,k))
   assert(!clear(x,-208.18,k))
   assert(!clear(x,-208.50,k))
 }
}
await inspectBank('N',ids,['stern'])
