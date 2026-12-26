import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision,views,shortcuts} from './walk.js'
import {route415} from './route410.js'
import {checkLink} from './connection-check.mjs'
import {stepRoute} from './promenade.js'

const centre=8.33+(10098.5-9991)*5.24/217
const {system}=await checkLink(415,'X1758',['C248','C249'],['C-81','C-83'],centre,126.78,route415,1)
const leaf=system.leaves.find(d=>d.study===415)
const gate=system.leaves.find(d=>d.label==='C-81')
assert.equal(gate.us,-1)
assert.equal(gate.turn,-1)
assert(Math.abs(gate.s-(123.56+(5524-5496)*3.22/129))<.025)
assert.deepEqual(views[shortcuts.indexOf('CLINK415')].slice(1,3),[10.95,-125.90])
for(const n of ['C-81','C-83']){
 const beds=nav.fit28.filter(([name,kind])=>name===n&&kind==='Bed')
 assert.deepEqual(beds.map(([,,x,s,w,h])=>Math.max(w,h)),[1.97,1.97])
}
assert.deepEqual(nav.cabinLights.filter(d=>['C-81','C-83'].includes(d.room)).map(d=>d.s),[124,125.85,127.7,129.5])
useDoorCollision(system.blocks)
try{
 // Stand clear of the moving edge on the C-83 side during the entire swing.
 for(const [z,direction] of [[125.90,1],[127.85,-1]])for(const h of [1.15,1.65]){
  const eye={x:10.95,y:leaf.z+h,z}
  for(const open of [false,true]){
   assert.equal(system.target(eye,{x:0,z:direction},'C'),leaf)
   assert(system.set(leaf,open,eye))
   for(let i=0;i<48;i++){
    system.advance(1/120,eye)
    assert(clear(eye.x,-z,'C'))
   }
   assert.equal(clear(leaf.x,-leaf.s,'C'),open)
  }
 }
 for(const d of system.leaves)if(d.kind==='room')system.set(d,true)
 system.advance(1)
 const trunk=[[7.68,124.24,'C'],...route415,[7.68,129.36,'C']]
 for(const speed of [1,3,6])for(const line of [trunk,trunk.toReversed()]){
  const [[x,t,level],...steps]=line,pos={x,y:-t,level}
  for(let i=0;steps.length&&i<1500;i++)
   assert(!stepRoute(pos,steps,i%2?.016:.08,speed,system).blocked,JSON.stringify({pos,next:steps[0],speed}))
  assert.equal(steps.length,0)
 }
}finally{useDoorCollision(null)}
console.log('Two operating positions, two eye heights and six additional alley-to-alley walks passed')
