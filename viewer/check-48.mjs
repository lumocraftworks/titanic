import assert from 'node:assert/strict'
import {nav,clear,views,shortcuts,zone,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

assert.deepEqual(nav.boilerBanks.map(([n,,,s,l,x])=>[n,Math.round(l*1000),x.length]),[
 [6,6096,4],[5,6096,5],[4,6096,5],[3,6096,5],[2,6096,5],[1,3581,5]])
const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
const gates=sys.leaves.filter(d=>d.family==='PlantGate')
assert.equal(gates.length,10)
for(const d of gates){
 const row=nav.plantGates.find(([letter])=>d.label==='Bulkhead '+letter)
 const link=atlas.links.find(g=>g.kind==='bulkhead'&&g.points[0][3]==='ER'&&g.name===row[0]+' bulkhead')
 assert.equal(link?.points[0][2],row[1])
 assert(!clear(d.x,-d.s,'ER'))
 for(const j of [-1,1]){
   const eye={x:d.x,y:d.z+1.55,z:d.s-j*.54}
   assert.equal(sys.target(eye,{x:0,z:j},'ER')?.label,d.label)
 }
 sys.set(d,true)
}
for(const d of sys.leaves.filter(d=>d.family==='BunkerLeaf'||d.gate593))sys.set(d,true)
sys.advance(1)
for(const code of ['BOILER1','BOILER2','BOILER3','BOILER4','BOILER5','BOILER6','DYNAMO']){
 const [name,x,y,,,k]=views[shortcuts.indexOf(code)]
 assert(clear(x,y,k),name)
 assert.equal(zone(x,y,k),name)
}
for(const path of nav.plantWalks)for(const reverse of [false,true])for(const speed of [1,3,6]){
 const steps=reverse?[...path].reverse():path.slice()
 const [x,s,level]=steps.shift(),pos={x,y:-s,level}
 for(let i=0;steps.length&&i<20000;i++){
   const result=stepRoute(pos,steps,i%2?.016:.08,speed)
   assert(!result.blocked,JSON.stringify({pos,speed,next:steps[0]}))
 }
 assert.equal(steps.length,0)
}
useDoorCollision(null)
console.log('29 boilers, ten gate approaches, seven views and two-way walks at three speeds passed')
const first=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
assert(first>=0)
const reached=new Set([first])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
for(const station of [27,46,66,83,101,116,135,150,175]){
 assert([...reached].some(i=>graph[i][2]==='ER'&&Math.abs(graph[i][1]/10-station)<1),'Missing route to '+station)
}
console.log('D watch landing connects to all nine machinery compartments')
