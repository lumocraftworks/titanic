import assert from 'node:assert/strict'
import {nav,move,guidance,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {routes223} from './routes223.js'
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaf=doors.leaves.find(o=>o.gate55==='X871')
assert(leaf&&Math.abs(leaf.x+3.72)<.001&&Math.abs(leaf.s-203.04)<.001)
// Isolate X871 here. Check 551 exercises the new port slide at O.
const gate=doors.leaves.find(o=>o.gate551==='X179')
assert(doors.set(gate,true))
doors.advance(1)
let count=0
useDoorCollision(doors.blocks)
try{
 routes223(path=>{
   const [x,s,level]=path[0]
   assert.match(guidance({x,y:-s,level}),/inboard/)
   const passage=path.at(-1)[2]==='E'
   for(const step of [.025,.075,.15])for(const points of [path,path.slice().reverse()]){
     assert(doors.blocks(leaf.x,leaf.s,'N'))
     const [u,t,k]=points[0],p={x:u,y:-t,level:k}
     for(const [a,b,d] of points.slice(1)){
       const crossing=passage&&p.level!==d
       if(crossing){
         assert.equal(doors.target({x:p.x,z:-p.y,y:leaf.z+1.52},{x:Math.sign(a-p.x),z:0},p.level),leaf)
         doors.set(leaf,true);doors.advance(1)
       }
       const dx=a-p.x,dy=-b-p.y,n=Math.ceil(Math.hypot(dx,dy)/step)
       for(let i=0;i<n;i++)move(p,dx/n,dy/n)
       assert(p.level===d&&Math.hypot(a-p.x,b+p.y)<.001,JSON.stringify({p,a,b,d}))
       if(crossing){doors.set(leaf,false);doors.advance(1)}
     }
     count++
   }
 })
}finally{useDoorCollision(null)}
assert.equal(count,24)
console.log(count,'stern alley journeys via X871 or both lower flights')
