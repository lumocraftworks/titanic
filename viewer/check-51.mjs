import assert from 'node:assert/strict'
import {doorSystem} from './doors.js'
import {nav,q,views,shortcuts,clear,walk,ladder,ladderTrip,useDoorCollision} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
assert(root>=0)
const network=new Set([root])
for(const i of network)for(const j of graph[i].slice(4))network.add(j)
function verify(key){
 const [,x,y,,,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k),key)
 assert(graph.some(([a,b,t],i)=>network.has(i)&&t===k&&Math.hypot(a/10-x,b/10+y)<.57),key)
}
assert.equal(nav.hall51.length,2)
for(const [x,s,n,w] of nav.hall51)assert(x+w/2<0&&s>120&&s<141&&n===2)
assert.equal(nav.runs51.length,3)
for(const [i,[start,end]] of nav.runs51.entries()){
 const [,,,X,M,H]=nav.plant.shaftLines[i]
 assert.deepEqual(start,[X,-M,H])
 const [s,x,h]=q.screws[X?'wing':'centre']
 const t=(s-M)/(-end[1]-M)
 assert(Math.abs(X+(end[0]-X)*t-Math.sign(X)*x)<1e-6)
 assert(Math.abs(H+(end[2]-H)*t-h)<1e-6)
}
for(const [i,inches] of [82.5,90.5].entries()){
 const [name,x,s,w]=nav.plantGates[i+8]
 assert.equal(name,'NO'[i])
 assert(Math.abs(x-inches*.0254)<1e-6&&Math.abs(w-33*.0254)<1e-6)
 assert(!clear(0,-s,'ER'))
}
// Study 340 extends only the connected side below No. 6.
assert(clear(1.18,-201,'ER')&&!clear(-1.18,-201,'ER'))
assert(clear(.77,-210.16,'ER')&&!clear(.77,-210.25,'ER'))
for(const key of ['HALL','SHAFT','TAIL','DYNAMO'])verify(key)
console.log('Hall machines, shaft centres, N and O approaches and four connected viewpoints passed')

assert.equal(nav.ladders51.length,12)
for(const [n,x,s,t] of nav.ladders51){
 verify('LADDER'+n+(x<0?'P':'S'))
 const foot={x,y:-s,level:'ER'},head={x,y:-t,level:'Bunker'}
 assert.deepEqual(ladder(foot),head)
 assert.deepEqual(ladder(head),foot)
 assert.equal(ladderTrip(foot,head).length,ladderTrip(head,foot).length)
 assert(!clear(x,-s,'Bunker'))
 for(const speed of [1,3,6]){
  const yaw=t>s?0:Math.PI
  const pos={...head}
  assert.deepEqual(walk(pos,1,0,yaw,.28,speed),foot)
 }
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
const coal=doors.leaves.filter(d=>d.family==='BunkerLeaf')
assert.equal(coal.length,12)
for(const d of coal){
 assert(!clear(d.x,-d.s,d.level))
 for(const sign of [-1,1]){
  const eye={x:d.x-.46*sign,y:d.z+1.5,z:d.s}
  assert.equal(doors.target(eye,{x:sign,z:0},d.level),d,d.label)
 }
 doors.set(d,true)
}
doors.advance(1)
for(const d of coal)assert(clear(d.x,-d.s,d.level),d.label)
useDoorCollision(null)
console.log('Twelve coal doors and ladder returns at three speeds passed')
verify('ENGINEEXIT')
const [foot,head,station]=nav.escape51
const low={x:foot,y:-station,level:'ER'},high={x:head,y:-station,level:'E'}
assert.deepEqual(ladder(low),high)
assert.deepEqual(ladder(high),low)
for(const speed of [1,3,6])assert.deepEqual(walk({...high},1,0,Math.PI/2,.2,speed),low)
for(const base of [low,...nav.ladders51.map(([,x,s])=>({x,y:-s,level:'ER'}))]){
 const top=ladder(base)
 const up=ladderTrip(base,top),down=ladderTrip(top,base)
 for(let i=0;i<=100;i++){
  const p=up.at(i/100),r=down.at(1-i/100)
  assert(p.every((v,j)=>Math.abs(v-r[j])<.0001))
 }
 const approach=base===low?{...base,y:base.y+.24}:{...base,x:base.x+.24}
 const trip=ladderTrip(approach,ladder(approach))
 const [x,h,s]=trip.at(.5)
 assert(Math.hypot(x-base.x,s+base.y)<.001&&Number.isFinite(h))
}
console.log('Engine ladder to E and centred travel on all 13 engineering ladders passed')
