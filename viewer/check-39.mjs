import assert from 'node:assert/strict'
import {nav,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}

// Join the independently surveyed sections at the foot of the stair.
// Opening the target room must not also open the service division.
const approach=nav.lowerPaths.find(p=>p[0][2]==='E'&&p.at(-1)[2]==='i'&&p.at(-1)[1]===159.1)
assert(approach)
const stores=nav.lowerPaths.filter(p=>p[0][2]==='i'&&p[0][0]===-3.95&&
  Math.abs(p.at(-1)[0])>12&&p.at(-1)[1]<158.422)
assert.equal(stores.length,4)
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
let count=0
for(const path of stores){
 const [x,s]=path.at(-1),side=Math.sign(x)
 const panel=doors.leaves.find(d=>d.level==='i'&&Math.abs(d.x-side*11.71)<.01&&Math.abs(d.s-s)<.01)
 const division=doors.leaves.find(d=>d.level==='i'&&Math.abs(d.x-side*11.09)<.01&&Math.abs(d.s-158.422)<.01)
 for(const d of [panel,division])assert(!clear(d.x,-d.s,'i'))
 doors.set(panel,true)
 doors.advance(1)
 assert(!clear(division.x,-division.s,'i'))
 doors.set(division,true)
 doors.advance(1)
 const route=[...approach,...path]
 for(const pace of [1,3,6])for(const line of [route,[...route].reverse()]){
   const pos={x:line[0][0],y:-line[0][1],level:line[0][2]}
   for(const [u,v,k] of line){
     const dx=u-pos.x,dy=-v-pos.y
     const seconds=Math.hypot(dx,dy)/travelSpeed(pace)
     const steps=Math.ceil(seconds*24)
     for(let t=0;t<steps;t++)assert(!walk(pos,1,0,Math.atan2(dx,dy),seconds/steps,pace))
     assert(Math.hypot(pos.x-u,pos.y+v)<.001&&pos.level===k,JSON.stringify({pos,u,v,k}))
   }
   count++
 }
 for(const d of [panel,division])doors.set(d,false)
 doors.advance(1)
}
useDoorCollision(null)
const start=graph.findIndex(([x,s,k])=>k==='E'&&Math.hypot(x+57.8,s-1481)<6)
assert(start>=0)
const connected=new Set([start])
for(const i of connected)for(const j of graph[i].slice(4))connected.add(j)
for(const path of stores){
 const [x,s]=path.at(-1)
 assert(graph.some(([u,v,k],i)=>connected.has(i)&&k==='i'&&Math.hypot(x-u/10,s-v/10)<.2))
}
for(const side of [-1,1]){
 assert(!clear(side*11.09,-141.0484,'i'))
 assert(!clear(side*11.09,-143,'i'))
}
console.log(count,'walks from E through independently operated G doors, four atlas routes and both casing boundaries passed')

// A clear walking line cannot detect duplicated equipment along the walls.
const equipment=nav.obstacles.filter(([k,a,b,l,r])=>k==='i'&&a>120&&b<141&&
  Math.abs((l+r)/2)>11.4&&r-l>.3&&b-a>.4)
assert.equal(equipment.length,10,'Two stock racks, three paired oil tank groups, three benches and two brine tanks')
for(const [i,[,a,b,l,r]] of equipment.entries()){
 for(const [,c,d,u,v] of equipment.slice(i+1))
   assert(Math.min(b,d)<=Math.max(a,c)||Math.min(r,v)<=Math.max(l,u),'Overlapping workshop or store equipment')
}
