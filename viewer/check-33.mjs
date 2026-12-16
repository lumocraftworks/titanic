import assert from 'node:assert/strict'
import {q,nav,walk,clear,zone,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {routes33} from './routes33.js'
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
const lamp=doors.leaves.find(d=>d.kind==='lamp')
assert(!clear(lamp.x,-.08,'W')&&!clear(lamp.x,.08,'L'))
for(const side of [-1,1]){
 const eye={x:lamp.x,y:lamp.z+1.6,z:side*.65}
 assert.equal(doors.target(eye,{x:0,z:-side},side>0?'W':'L'),lamp)
}
doors.set(lamp,true)
for(const d of doors.leaves.filter(d=>d.kind==='leisure')){
 assert(!clear(d.x,-d.s,d.level))
 for(const side of [-1,1]){
   const eye={x:d.x,y:d.z+1.6,z:d.s+side*.5}
   assert.equal(doors.target(eye,{x:0,z:-side},d.level),d)
 }
 doors.set(d,true)
}
doors.advance(1)
assert(!clear(10,-45,'Bath'))
assert.equal(zone(lamp.x,1,'L'),'C Deck · Lamp room')
const paths=routes33(q)
for(const path of paths)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const pos={x:route[0][0],y:-route[0][1],level:route[0][2]}
 assert(clear(pos.x,pos.y,pos.level))
 for(const [x,s,level] of route.slice(1)){
   const dx=x-pos.x,ds=s+pos.y,len=Math.hypot(dx,ds),n=Math.ceil(len/(.022*speed))
   for(let i=0;i<n;i++)walk(pos,1,0,Math.atan2(dx,-ds),len/(1.4*speed*n),speed)
   assert(Math.hypot(pos.x-x,pos.y+s)<.01&&pos.level===level,JSON.stringify({pos,x,s,level}))
 }
}
console.log(paths.length*6,'directed walks at 1×, 3× and 6× passed')
