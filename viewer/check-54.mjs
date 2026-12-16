import assert from 'node:assert/strict'
import {nav,clear,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
const doors=sys.leaves.filter(d=>d.entrance54)
assert.equal(doors.length,13)
for(const id of [784,785,786,787,792,793,858,859,1177,1178]){
 const gate=atlas.links[id-1]
 const [[deck,s,x]]=gate.points
 const group=doors.filter(d=>Math.abs(d.x-x)<.01&&d.entrance54===s)
 assert.equal(group.length,id===859?0:deck==='B'?2:1,gate.id)
 const level=u=>deck==='E'&&Math.abs(u)<4.32?'e':deck
 if(id===859)assert.equal(gate.kind,'open edge')
 else{
   assert(!clear(x,-s,deck),id)
   for(const d of group)for(const dir of [-1,1]){
     const eye={x:x-dir*.61,y:d.z+1.52,z:d.s}
     assert.equal(sys.target(eye,{x:dir,z:0},level(eye.x)),d,gate.id)
   }
   sys.set(group[0],true)
   sys.advance(1)
   assert(group.every(d=>d.open&&d.dx*Math.sign(x)>.99),gate.id)
   assert.equal(doors.filter(d=>d.open).length,group.length)
 }
 for(const dir of [-1,1])for(const speed of [1,3,6]){
   const start=x-dir*1.03,end=x+dir*1.03
   const pos={x:start,y:-s,level:level(start)}
   for(let i=0;i<100;i++)walk(pos,1,0,dir*Math.PI/2,.0206/(1.4*speed),speed)
   assert(Math.abs(pos.x-end)<.001&&pos.level===level(end),JSON.stringify({id,pos,end}))
 }
 if(group.length){
   assert(!sys.set(group.at(-1),false,{x,z:s}))
   sys.set(group.at(-1),false)
   sys.advance(1)
   assert(!clear(x,-s,deck))
 }
}
useDoorCollision(null)
console.log('Ten Grand openings, independent pairs, 60 walks at three speeds')
