import assert from 'node:assert/strict'
import {nav,clear,walk,useDoorCollision,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const panels=doors.leaves.filter(d=>['LowerLeaf','PipeGate'].includes(d.family)||d.gate333==='X149'||d.gate488==='X147'||d.gate500==='X175'||d.gate504==='X170'||d.gate508||d.gate512||d.gate544||d.gate551||d.gate553||d.gate520||d.gate521||d.gate530)
assert.equal(panels.filter(d=>d.label.endsWith('Service division')).length,2)
assert.equal(panels.filter(d=>d.gate333==='X149'&&d.slide>d.w).length,1)
assert.equal(nav.leaves.filter(d=>d.secondary&&d.family==='LowerLeaf').length,4)
// The two Orlop passage leaves are outside the fitted room schedule.
assert.equal(panels.filter(d=>d.gate519&&d.level==='AftStore').length,2)
assert.equal(panels.filter(d=>d.gate520==='X174').length,1)
assert.deepEqual(panels.filter(d=>d.gate521).map(d=>d.gate521),['X1858','X1859'])
assert.equal(panels.filter(d=>d.gate530==='X1085').length,1)
assert.equal(panels.filter(d=>d.gate544==='X176').length,1)
assert.equal(panels.filter(d=>d.gate553==='X177').length,1)
assert.equal(panels.filter(d=>d.gate565==='X1862').length,1)
assert.equal(panels.length,nav.lowerRooms.length+27)
assert.equal(nav.lowerRooms.filter(r=>r[5]==='F Deck · Second-class room').length,64)
for(const [label,count] of [['First class',4],['Alternate first or second class',0],['Second class',19]])
 assert.equal(nav.lowerRooms.filter(r=>r[5]==='E Deck · '+label).length,count)
assert.deepEqual(nav.lowerRooms.slice(127,131).map(r=>r[5]),[5,6,7,8].map(n=>'E Deck · E-'+n))
assert.deepEqual([132,133,134,135,136,324,325,326].map(id=>nav.lowerRooms[id-1][5]),
 [9,10,16,17,18,19,20,21].map(n=>'E Deck · E-'+n))
useDoorCollision(doors.blocks)
for(const d of panels){
 assert(!clear(d.x,-d.s,d.level),d.label)
 for(const sign of [-1,1]){
   const dx=d.us*sign,dz=-d.ux*sign
   const eye={x:d.x-dx*.43,z:d.s-dz*.43,y:d.z+1.4}
   assert(doors.target(eye,{x:dx,z:dz},d.level)===d,JSON.stringify(d))
 }
 doors.set(d,true)
}
doors.advance(1)
let failures=0
const mail=[[6,13.21,'f'],[6,18.65,'g']]
const paths=[...nav.lowerPaths,mail]
for(const path of paths)for(const speed of [1,3,6])for(const route of [path,[...path].reverse()]){
 const [x,s,level]=route[0],pos={x,y:-s,level}
 for(const [u,v,k] of route){
   const a=u-pos.x,b=-v-pos.y,len=Math.hypot(a,b)
   const steps=Math.ceil(len/travelSpeed(speed)*30)
   for(let i=0;i<steps;i++)walk(pos,1,0,Math.atan2(a,b),len/steps/travelSpeed(speed),speed)
   if(Math.hypot(pos.x-u,pos.y+v)>.001||pos.level!==k||!clear(pos.x,pos.y,k)){
     if(speed===1)console.log(route,pos,u,v)
     failures++;break
   }
 }
}
assert.equal(failures,0)
console.log(panels.length,'closed and targeted doors,',paths.length*6,'bidirectional traversals at 1×, 3× and 6×')
