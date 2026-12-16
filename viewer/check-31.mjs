import assert from 'node:assert/strict'
import {nav,clear,zone,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {cabinPaths} from './cabins31.js'
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(system.blocks)
for(const key of ['C-35','C-37','C-39']){
 const items=nav.fit28.filter(([room])=>room===key)
 const beds=items.filter(([,type])=>type==='Bed')
 assert.equal(beds.length,2)
 assert(beds.every(([,,,,w,h])=>Math.max(w,h)>=1.97))
 assert(items.some(([,type])=>type==='Basin'))
 assert(nav.upper29.includes(key))
 const entry=system.leaves.find(d=>d.label===key)
 assert(!clear(entry.x,-entry.s,'C'))
}
assert.deepEqual(nav.cabinLights.filter(o=>o.room==='C-39').map(o=>o.s),[50.05,51.9])
function exercise(paths){
 for(const path of paths)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
   const pos={x:route[0][0],y:-route[0][1],level:route[0][2]}
   for(const [x,s] of route.slice(1)){
     const dx=x-pos.x,ds=s+pos.y,len=Math.hypot(dx,ds),n=Math.ceil(len/.04)
     for(let i=0;i<n;i++)walk(pos,1,0,Math.atan2(dx,-ds),len/(1.4*speed*n),speed)
     assert(Math.hypot(pos.x-x,pos.y+s)<.001,JSON.stringify({pos,x,s}))
   }
 }
}
for(const d of system.leaves)if(d.kind==='room'&&d.label!=='C-35')system.set(d,true)
system.advance(1)
exercise(cabinPaths.slice(0,2))
system.set(system.leaves.find(d=>d.label==='C-35'),true)
system.advance(1)
exercise(cabinPaths)
console.log('Six full-length beds, three washstands, independent access, 36 cabin walks passed')
