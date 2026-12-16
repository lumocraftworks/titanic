import assert from 'node:assert/strict'
import {walk,ladder,ladderTrip,q,travelSpeed,p,nav} from './walk.js'
import {regionPlan} from './stream.js'
import {sections} from './sections.js'

for(const speed of [1,3,6]){
 const distance=.1*travelSpeed(speed)
 for(const sign of [-1,1]){
   const [,,,x,a,b]=nav.stairs[0]
   const flight={level:0,x,y:-(a+b)/2}
   walk(flight,sign,0,0,.1,speed)
   assert(Math.abs(flight.y+(a+b)/2-sign*distance)<1e-6)
   const stairs={x:sign*p.stair_offset,y:-.2,level:'W'}
   walk(stairs,1,0,Math.PI,.1,speed)
   assert(Math.abs(stairs.y+.2+distance)<1e-6)
   for(const [[x,s],level,direction] of [[q.roofLadder,'T',1],[q.ladder,'A',-1]]){
     const foot={x:x*sign,y:-s+direction*.66,level}
     const top=ladder(foot)
     const trip=ladderTrip(top,foot)
     assert(!trip.up&&trip.vertical>0&&trip.vertical<1)
     assert.equal(trip.length,ladderTrip(foot,top).length)
     assert(!walk({...top},0,1,0,.1,speed))
     assert(!walk({...top},-direction,0,0,.1,speed))
     assert(!walk({...foot},-direction,0,0,.1,speed))
     assert.deepEqual(walk({...top},direction,0,0,.1,speed),foot)
     const approach={...top,y:top.y-direction*.55}
     assert.deepEqual(walk(approach,direction,0,0,.1,speed),foot)
   }
 }
}
const cold=()=>false
for(const compact of [true,false]){
 for(const sign of [-1,1]){
   const {wanted,required}=regionPlan(128-sign*54,compact,sign*8.4,cold)
   assert.equal(wanted.find(n=>!required.includes(n)),sign>0?'after':'amidships')
   assert(!required.includes(sign>0?'after':'amidships'))
   for(let s=-38;s<=231;s+=.25){
     const plan=regionPlan(s,compact,sign*8.4,cold)
     assert(plan.wanted.length<=3)
     for(const [name,[a,b]] of Object.entries(sections)){
       if(s>a-2&&s<b+2)assert(plan.required.includes(name)&&plan.wanted.includes(name))
     }
   }
 }
}
console.log('Three paces, four ladder approaches, bidirectional prefetch and boundary guards passed')
