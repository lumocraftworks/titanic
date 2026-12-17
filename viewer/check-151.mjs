import assert from 'node:assert/strict'
import {inspectBank} from './bank116.mjs'
import {nav,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import './check-147.mjs'

await inspectBank('E',[110,111],['amidships','after'])
// E sheet rendered 13,000 px wide, bow right. Compare with the study 50
// centres measured at half that resolution. These are plan readings only.
const station=x=>141.0484-(x-4206)*(141.0484-120.0172)/(5230-4206)
const fore=station(4944),aft=station(4514)
const rooms=nav.lowerRooms.filter(([k,a,b,l,r])=>k==='E'&&a>=125.78&&b<151&&Math.abs(r+9.8354)<.001)
assert.deepEqual(rooms.map(t=>t[5]),['Storekeepers','Engine staff mess','Aft service compartment',
  'Aft service compartment return'].map(name=>'E Deck · '+name))
const overlap=rooms.map(([,a,b])=>Math.max(0,Math.min(aft,b)-Math.max(fore,a)))
assert(overlap[0]>3&&overlap[1]>5.6&&overlap[2]===0&&overlap[3]===0)
const [,a,b,l,r]=rooms[1],s=(a+b)/2
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const door=doors.leaves.find(d=>d.label===rooms[1][5]&&Math.abs(d.s-s)<.001)
assert(door&&Math.abs(door.x-r)<.001)
for(const [k,X,S,W,L] of nav.mess147){
  assert(X-W/2>l+.051&&X+W/2<r-.041)
  assert(S-L/2>Math.max(a,fore)&&S+L/2<Math.min(b,aft))
  assert(Math.abs(S-s)-L/2>.43)
  // Distance from hinge to the nearest point on this item's footprint.
  assert(Math.hypot(Math.max(Math.abs(door.hx-X)-W/2,0),Math.max(Math.abs(door.hs-S)-L/2,0))>door.w+.04)
  assert(!clear(X,-S,k))
}
// Check access to the ends of every bench with the leaf shut.
useDoorCollision(doors.blocks)
try{
 for(const speed of [1,3,6]){
   const p={level:'E',x:-11.01,y:-s}
   function go(X,S){
     const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level==='E'&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,p.level),[X,S,p.x,-p.y])
   }
   for(const [k,X,S,W,L,kind] of nav.mess147){
     if(kind!=='Bench')continue
     const sign=Math.sign(S-s)
     go(X,s)
     go(X,S-sign*(L/2+.30))
     go(X,s)
     go(-10.53,s)
     go(-10.53,S+sign*(L/2+.39))
     go(X,S+sign*(L/2+.39))
     go(-10.53,S+sign*(L/2+.39))
     go(-10.53,s)
   }
 }
}finally{useDoorCollision(null)}
console.log('Comparative overlaps (m)',overlap.map(v=>v.toFixed(2)),'and 24 bench approaches passed')
