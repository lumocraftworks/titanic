import assert from 'node:assert/strict'
import {nav,q,views,shortcuts,zone,serviceCode,guidance,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {cDeckPaths} from './cdeck44.js'
import {stepRoute} from './promenade.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(system.blocks)
assert.equal(nav.serviceStarts.length,108)
assert.equal(new Set([...nav.cabinStarts,...nav.suiteRooms].map(([name])=>name).filter(n=>/^C-\d+$/.test(n))).size,137)
for(const [name,x,s] of nav.serviceStarts){
 const id=serviceCode(name)
 assert.equal(shortcuts.filter(c=>c===id).length,1,id)
 assert.deepEqual(views[shortcuts.indexOf(id)].slice(1,3),[x,-s])
 assert.match(guidance({x,y:-s,level:'C'}),/Grand/,name)
 assert(clear(x,-s,'C')&&zone(x,-s,'C').includes(name),name)
}
const trunks=nav.accommodation.filter(([n])=>n.endsWith('fan trunk'))
assert.equal(trunks.length,2)
for(const [name] of trunks)
 assert(!nav.roomDoors.some(d=>d[4]===name))
for(const name of ['Port restaurant manager','Port chief steward','Starboard assistant doctor','Starboard doctor bedroom','Starboard steward'])
 assert(nav.fit28.some(([n,t,,,w,h])=>n===name&&t==='Bed'&&Math.max(w,h)===1.97),name)
const paths=cDeckPaths(nav,q)
function verify(line,speed){
 const [x,s,level]=line[0],pos={x,y:-s,level},steps=line.slice(1)
 for(let i=0;steps.length&&i<12000;i++){
  const result=stepRoute(pos,steps,i%2?.016:.08,speed)
  assert(!result.blocked,JSON.stringify({pos,next:steps[0],speed}))
 }
 assert.equal(steps.length,0)
}
// Prove both public passages with all private rooms shut first.
for(const speed of [1,3,6])for(const line of paths.filter(p=>p[0][0]===0)){
 verify(line,speed)
 verify([...line].reverse(),speed)
}
for(const d of system.leaves)if(d.kind==='room')system.set(d,true)
system.advance(1)
for(const speed of [1,3,6])for(const line of paths){
 verify(line,speed)
 verify([...line].reverse(),speed)
}
useDoorCollision(null)
console.log(paths.length*6,'C passage and branch walks, plus 12 with cabin doors shut')
// Test C Deck connectivity independently of deck changes and adjacent decks.
const [a,run,,landing]=q.grand.forward
// The central divider in study 304 separates the two approaches.
const starts=[-8,8].map(side=>graph.findIndex(([x,s,l])=>x===side&&s===Math.round((a+run+landing+1.14)*10)&&l==='C'))
const reached=new Set([starts[0]])
assert(!reached.has(-1))
for(const i of reached)for(const j of graph[i].slice(4))if(graph[j][2]==='C')reached.add(j)
assert(reached.has(starts[1]),'C approaches must connect on this deck')
const nodes=[...reached].map(i=>graph[i])
const missing=[]
for(const [name,x,s] of [['After Grand',0,135.41],...nav.cabinStarts,...nav.serviceStarts,
 ...nav.suiteDoors.slice(0,4).map(([,s,x,,name])=>[name,x,s])]){
 if(!nodes.some(([u,v])=>Math.hypot(u/10-x,v/10-s)<.55))missing.push(name)
}
assert.deepEqual(missing,[])
// A nearby point across a wall is insufficient, especially in the suite wardrobes.
for(const [name,a,b,l,r,kind] of [...nav.accommodation,...nav.suiteRooms]){
 if(kind==='V')continue
 assert(nodes.some(([x,s])=>s/10>a+.15&&s/10<b-.15&&x/10>l+.15&&x/10<r-.15),name)
}
