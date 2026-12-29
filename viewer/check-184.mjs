import assert from 'node:assert/strict'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

// 26,000 px sheet, starboard crop at (7810,1850). See study 184.
const station=column=>141.0484+(8412-7810-column)*(141.0484-120.0172)/2048
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const divide=nav.casing50[4][3]
assert(Math.abs(divide-station(338))<.03)
assert.equal(divide,nav.casing50[5][2])
assert.equal(nav.casing50[2][3],144.19)
assert.equal(nav.casing50[3][2],144.19)
assert.equal(nav.casing50[5][3],146.76)
const partitions=nav.obstacles.filter(([k,a,b,l,r])=>
 k==='E'&&a>141.5&&b<146.6&&l===3.32&&r===7.64)
assert.equal(partitions.length,1)
assert(Math.abs(partitions[0][1]-divide+.037)<.001)
assert(Math.abs(partitions[0][2]-divide-.037)<.001)
for(const x of [3.64,4.62,5.70,6.58,7.33])assert(!clear(x,-divide,'E'))
assert(clear(6.4,-144.19,'E'),'stale partition at former station')
assert(clear(5.99,-142.50,'E'))
const gates=sys.leaves.filter(d=>d.level==='E'&&d.s>141.24&&d.s<146.76&&Math.abs(d.x-7.64)<.001)
assert.equal(gates.length,2)
let trips=0
// Verify the cabin approaches with the intervening L sliding door open.
const bulkheadL=sys.leaves.find(d=>d.gate512==='X168')
assert(bulkheadL&&sys.set(bulkheadL,true))
sys.advance(1)
useDoorCollision(sys.blocks)
try{
 for(const [i,column,old] of [[4,440,142.52],[5,182,145.47]]){
   const [name,,a,b,l,r,s]=nav.casing50[i]
   const gate=gates.find(d=>d.label==='E Deck · '+name)
   assert(gate&&gate.turn===-1&&gate.us===1)
   assert(Math.abs(gate.hs-station(column))<.03)
   assert(Math.abs(gate.s-s)<.001&&s+.46<b-.037)
   const mid=(a+b)/2
   const path=nav.lowerPaths.find(p=>{
     const [x,t,k]=p.at(-1)
     return k==='E'&&Math.abs(x-l-.99)<.001&&Math.abs(t-mid)<.001
   })
   assert(path&&path.length===5,name)
   // Straight ahead reaches the forward room’s aft frame or leaves only 66 mm to spare.
   assert(!clear(l+.99,-s-.08,'E'))
   for(const speed of [1,3,6]){
     const p={x:path[0][0],y:-path[0][1],level:'E'}
     const eye=()=>({x:p.x,z:-p.y,y:floor(p.x,p.y,'E')+1.58})
     for(const [x,t] of [...path.slice(1),...path.slice(0,-1).reverse()]){
       const cross=(p.x-r)*(x-r)<0
       if(cross){
         assert(!clear(r,-s,'E'))
         assert.equal(sys.target(eye(),{x:Math.sign(x-p.x),z:0},'E'),gate)
         assert(sys.set(gate,true,eye()))
         sys.advance(1)
         assert(clear(r,-s,'E')&&!clear(r,-old,'E'))
       }
       const dx=x-p.x,dy=-t-p.y,dt=Math.hypot(dx,dy)/travelSpeed(speed)
       const steps=Math.ceil(dt*60)
       for(let j=0;j<steps;j++)walk(p,1,0,Math.atan2(dx,dy),dt/steps,speed)
       assert(p.level==='E'&&Math.hypot(p.x-x,p.y+t)<.001,[i,speed,x,t,p.x,-p.y])
       if(cross){
         assert(sys.set(gate,false,eye()))
         sys.advance(1)
         assert(!clear(r,-s,'E'))
       }
     }
     trips++
   }
 }
}finally{useDoorCollision(null)}
console.log('Two four-place E bays, separate port division, two aft-offset entrances,',trips,'return walks')
