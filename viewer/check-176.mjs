import assert from 'node:assert/strict'
import {nav,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import './check-119.mjs'

// Keep the original opening registration independent of the larger G005
// reservation. Study 480 restores the two spurs and four groups per side.
const half=16.5*.3048/2
const station=u=>2.69+(614.5-u)*2*half/65
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.label==='G Deck · Forward third-class cabin')
assert.equal(leaves.length,8)
let returns=0
useDoorCollision(doors.blocks)
try{
 for(const hand of [-1,1]){
   const fits=nav.fit482.filter(([k,x])=>k==='g'&&x*hand>0)
   assert.equal(fits.length,hand>0?10:9)
   for(const [n,x,s,end,expected] of [
     ['A',4.145,.115,2.75,2],['B',7.10,2.85,1.28,hand>0?3:2],
     ['C',7.45,3.82,4.865,3],['D',5.56,3.82,5.19,2]
   ]){
     const d=leaves.find(o=>Math.abs(o.x-hand*x)<.001&&Math.abs(o.s-s)<.001)
     const [k,a,b,l,r]=nav.lowerRooms.find(([k,a,b,l,r])=>k==='g'&&d.x>l&&d.x<r&&(s===a||s===b))
     const beds=fits.filter(([,X,S])=>X>l&&X<r&&S>a&&S<b)
     assert.equal(beds.length,expected)
     for(const [,X,S,W,L] of beds){
       assert(Math.abs(X)-W/2>10*.3048||S+L/2<station(647)||S-L/2>station(582))
       assert(S-L/2>a+.037&&S+L/2<b-.037&&X-W/2>l+.037&&X+W/2<r-.037)
     }
     const lane=[[4.23,-1.41],[4.23,-.33]]
     if(n!=='A')lane.push([hand*5.56,-.33],[hand*5.56,3.335])
     lane.push([hand*x,n==='A'?-.33:3.335])
     const berth=[[hand*x,end]]
     if(n==='D')berth.push([hand*4.22,end])
     for(const hz of [20,30,60])for(const speed of [1,3,6]){
       const p={level:k,x:4.23,y:1.41}
       function follow(path){
         for(const [X,S] of path){
           const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
           for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
           assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[n,hand,X,S,p.x,-p.y])
         }
       }
       follow(lane)
       assert(!clear(d.x,-d.s,k))
       doors.set(d,true);doors.advance(1)
       follow(berth)
       assert(Math.hypot(p.x-d.hx,-p.y-d.hs)>d.w+.21)
       doors.set(d,false);doors.advance(1)
       assert(!clear(d.x,-d.s,k))
       doors.set(d,true);doors.advance(1)
       follow([...berth].reverse())
       follow([...lane].reverse())
       doors.set(d,false);doors.advance(1)
       returns++
     }
   }
 }
}finally{useDoorCollision(null)}
assert.equal(returns,72)
console.log('176 · 19 stacks clear of No. 2 projection and 72 stair-to-berth returns passed')
