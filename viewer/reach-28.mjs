import {doorSystem} from './doors.js'
import {useDoorCollision,nav,clear,views,shortcuts,zone} from './walk.js'
import assert from 'node:assert/strict'
if(process.argv.includes('--doors')){
 const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms])
 for(const d of doors.leaves)if(d.kind==='room')doors.set(d,true)
 doors.advance(1)
 useDoorCollision(doors.blocks)
}
// Four-neighbour grid, with the same 21 cm clearance as walk.js.
// Never step diagonally past a jamb. Check the real viewer at each visited point.
// A 10 cm grid disconnects the diagonal approach in the C-85 bath (411).
const pitch=20,stride=32*pitch,index=(x,s)=>Math.round(s*pitch)*stride+Math.round(x*pitch)+stride/2
const cells=new Uint8Array(160*pitch*stride)
function paint([level,a,b,l,r],pad,v){
 if(level!=='C')return
 for(let i=Math.max(15*pitch,Math.ceil((a-pad)*pitch));i<=Math.min(158*pitch,Math.floor((b+pad)*pitch));i++){
  const j=i*stride+stride/2
  cells.fill(v,j+Math.ceil((l-pad)*pitch),j+Math.floor((r+pad)*pitch)+1)
 }
}
for(const a of nav.areas)paint(a,.0001,1)
for(const a of nav.obstacles)paint(a,.20999,0)
const queue=[index(-7.68,60.6)]
for(let j=0;j<queue.length;j++){
 const k=queue[j]
 for(const t of [k-1,k+1,k-stride,k+stride]){
  if(cells[t]!==1)continue
  const x=(t%stride-stride/2)/pitch,s=Math.floor(t/stride)/pitch
  if(!clear(x,-s,'C')){cells[t]=0;continue}
  cells[t]=2
  queue.push(t)
 }
}
const missing=[]
function check(name,x,s){
 if(cells[index(x,s)]!==2)missing.push([name,x,s])
}
for(const [,s,x,,label] of [...nav.roomDoors,...nav.suiteDoors])check(label,x,s)
for(const [name,x,s] of nav.serviceStarts)check(name,x,s)
for(const [name,x,s] of nav.cabinStarts){
 const key=name.replace('-','')
 const view=views[shortcuts.indexOf(key)]
 assert(view&&clear(x,-s,'C')&&zone(x,-s,'C').includes(name),name)
 check(name,x,s)
}
console.log(queue.length,'samples',missing.length,'unreached',missing.slice(0,30))
assert.equal(missing.length,0)
if(process.argv.includes('--survey')){
 assert(process.argv.includes('--doors'))
 const {readFileSync,writeFileSync}=await import('node:fs')
 const routes=JSON.parse(readFileSync('output/paths34.json'))
 const connected=[]
 for(const [i,line] of routes.entries()){
   if(line.some(([x,s,k])=>k==='C'&&cells[index(x,s)]===2))connected.push(i)
 }
 writeFileSync('output/cdeck35.json',JSON.stringify(connected))
}
