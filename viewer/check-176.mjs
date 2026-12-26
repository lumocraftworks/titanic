import assert from 'node:assert/strict'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import './check-119.mjs'

// Register the comparison via the actual hatch, not the larger reservation
// of the entire G005 envelope. The central cross division is provisional.
const half=16.5*.3048/2
const station=u=>2.69+(614.5-u)*2*half/65
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.label==='G Deck · Forward third-class cabin')
assert.equal(leaves.length,6)
useDoorCollision(doors.blocks)
try{
 for(const hand of [-1,1]){
   const side=leaves.filter(d=>d.x*hand>0).sort((a,b)=>a.s-b.s)
   assert.equal(side.length,3)
   const fits=nav.thirdBerths59.filter(([k,x,s])=>k==='g'&&x*hand>0&&s>-.78&&s<6.56)
   assert.equal(fits.length,4)
   for(const [lo,hi] of [[582,614.5],[614.5,647]]){
     const group=fits.filter(([,X,S,W,L])=>S-L/2>station(hi)&&S+L/2<station(lo))
     assert.equal(group.length,2)
   }
   for(const [index,door] of side.entries()){
     const {level:k,x,s}=door
     const stacks=fits.filter(([,X,S])=>Math.abs(S-s)<1.22)
     assert.equal(stacks.length,index===1?2:1)
     for(const [,X,S,W,L] of stacks){
       assert(Math.abs(S-s)-L/2>.43)
       assert(Math.abs(S-s)+L/2<7.34/6-.051)
       assert(hand*X-W/2>4.95+.051&&hand*X+W/2<7.68-.051)
     }
     for(const hz of [20,30,60])for(const speed of [1,3,6]){
       const lane=hand>0?4.23:4.22,start=hand>0?-1.41:-.33
       const p={level:k,x:hand*lane,y:-start}
       function go(u,S=s){
         const X=hand*u,dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
         for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
         assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[s,X,S,p.x,-p.y])
       }
       function swing(open){
         if(open){
           assert(!clear(x,-s,k))
           assert.equal(doors.target({x:p.x,y:floor(p.x,p.y,k)+1.52,z:s},{x:Math.sign(x-p.x),z:0},k),door)
         }
         assert(Math.hypot(p.x-door.hx,-p.y-door.hs)>door.w+.21)
         doors.set(door,open)
         doors.advance(1)
       }
       go(lane)
       go(3.93)
       swing(true)
       go(6.10)
       swing(false)
       for(const [,X,S] of stacks){
         const t=S+Math.sign(s-S)*.65
         go(6.10,t)
         go(hand*X+.69,t)
         go(hand*X-.69,t)
         go(6.10,t)
         go(6.10)
       }
       swing(true)
       go(3.93)
       swing(false)
       go(lane)
       go(lane,start)
     }
   }
 }
}finally{useDoorCollision(null)}
console.log('Four comparative footprint checks, 72 head-to-foot walks and 54 passage returns passed')
