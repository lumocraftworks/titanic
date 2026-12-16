import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision} from './walk.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=sys.leaves.filter(d=>d.family==='MidLeaf')
const gates=leaves.filter(d=>d.label.includes('baize'))
assert.equal(gates.length,4)
useDoorCollision(sys.blocks)
for(const d of leaves){
 assert(!clear(d.x,-d.s,'B'),d.label)
 for(const sign of [-1,1]){
   const dir={x:sign*d.us,z:-sign*d.ux}
   const eye={x:d.x-dir.x*.39,z:d.s-dir.z*.39,y:d.z+1.5}
   assert.equal(sys.target(eye,dir,'B')?.label,d.label)
 }
}
let count=0
function verify(points){
 for(const speed of [1,3,6])for(const back of [true,false]){
   const path=back?[...points].reverse():points.slice()
   const [x,s,level]=path.shift(),pos={x,y:-s,level}
   for(let i=0;path.length&&i<16000;i++){
     const result=stepRoute(pos,path,i%2?.016:.08,speed)
     assert(!result.blocked,JSON.stringify({pos,next:path[0],speed,back}))
   }
   assert.equal(path.length,0)
   count++
 }
}
for(const sign of [-1,1]){
 const active=gates.filter(d=>d.x*sign>0)
 assert.equal(active.length,2)
 for(const d of active)sys.set(d,true)
 sys.advance(1)
 for(const d of gates)assert.equal(clear(d.x,-d.s,'B'),d.x*sign>0)
 verify(nav.midWalks.find(path=>path[0][0]===0&&sign*path[1][0]>0))
 for(const d of active)sys.set(d,false)
 sys.advance(1)
}
for(const d of leaves)sys.set(d,true)
sys.advance(1)
for(const path of nav.midWalks)if(path[0][0]!==0)verify(path)
useDoorCollision(null)
console.log(count,'B Deck walks through the accommodation and both halls')
