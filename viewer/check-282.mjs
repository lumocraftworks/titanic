import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,zone,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {routes282} from './routes282.js'
const system=doorSystem(nav.leaves,[],nav.obstacles)
const doors=system.leaves.filter(d=>d.family==='MessLeaf')
assert.deepEqual(doors.map(d=>d.label),['Officers’ mess','Officers’ pantry','Deck chair store'])
useDoorCollision(system.blocks)
let trials=0
try{
 for(const [i,path] of routes282.entries()){
   const [u,v]=path.at(-1)
   assert(zone(u,-v,'T').includes(doors[i].label))
   for(const d of doors)assert(!clear(d.x,-d.s,'T'))
   for(const j of i===1?[0,1]:[i])system.set(doors[j],true)
   system.advance(1)
   for(const speed of [1,3,6])for(const line of [path,path.toReversed()]){
     const pos={level:'T',x:line[0][0],y:-line[0][1]}
     for(const [x,s] of line.slice(1)){
       const dx=x-pos.x,dy=-s-pos.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*30)
       for(let j=0;j<n;j++)walk(pos,1,0,Math.atan2(dx,dy),time/n,speed)
       assert(pos.level==='T'&&Math.hypot(x-pos.x,s+pos.y)<.002,[i,speed,x,s,pos.x,-pos.y])
     }
     trials++
   }
   for(const d of doors)system.set(d,false)
   system.advance(1)
 }
}finally{useDoorCollision(null)}
const access=readFileSync('docs/spaces/access35.csv','utf8')
for(const id of ['Boat055','Boat057','Boat095'])assert(access.includes(id+',Boat,Main route group,'))
console.log(trials,'directed midships walks with only the required leaves released')
