// K–L, port. A common passage on G must not be mistaken for a way
// down to the refrigeration wing. See the two independent plan fits.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {q,nav,clear,walk,floor,travelSpeed,useDoorCollision,views,shortcuts,guidance} from './walk.js'
import {doorSystem} from './doors.js'
const near=(a,b,e=.001)=>assert(Math.abs(a-b)<e,[a,b,e])
const data=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const link=id=>data.links.find(o=>o.id===id)
const [K,L]=q.plant.limits
const station=(k,l,c)=>K+(k-c)*(L-K)/(k-l)
const F=c=>station(1050,267,c), G=c=>station(949,157,c)
near(L-K,69*.3048)
for(const [a,b] of [[421,144],[435,151],[926,466]])near(F(a),station(540,44,b),.2)
for(const id of ['X194','X283'])assert.match(link(id).grade,/inferred/)
assert.equal(link('X195').kind,'proposed')
const [axis,u,v,width]=q.shop49
assert(F(926)<u&&F(421)>v&&F(435)>v)
const oil=nav.stores166.filter(d=>d[5]==='Oil tank group')
assert.equal(oil.length,3)
// The printed forward oil group collides in plan with the fitted
// stair landing if placed independently of the surrounding casing.
const tank=(586-218)*14.02/(586-54)
near(axis,tank,.15)
assert(G(586)>u-1.26&&G(586)<u)
assert(Math.abs(tank-axis)<width/2)
const {box:[a,b,,inner],gate:[x,s],corner:[tip,c]}=nav.brine196
near(c-a,inner-tip)
near(-inner-(586-172)*14.02/532,.35,.02)
near(-inner-(586-182)*14.02/532,.61,.02)
const [,,t,,length]=oil.at(-1)
const gap=a-.037-(t+length/2)
assert(gap>.55&&gap<.63,gap)
const edge=link('X1871')
assert.equal(edge.kind,'open edge')
assert.deepEqual(edge.points,[['G',135.31,-11.26,'i']])
for(const id of ['X1256','X1542']){
 assert.equal(link(id).kind,'door')
 assert.deepEqual(link(id).spaces,edge.spaces)
}
assert.deepEqual(edge.spaces,['G038','G039'])
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const branch=graph.findIndex(([X,S,k])=>k==='i'&&X===-109&&S===1353)
assert(branch>=0)
const cells=new Set([branch])
for(const i of cells)for(const j of graph[i].slice(4)){
 const [X,S,k]=graph[j]
 if(k==='i'&&X<=-107&&X>=-126&&S>=1290&&S<=1402&&(S===1353||X===-109))cells.add(j)
}
for(const [X,S] of [[-124,1353],[-109,1294],[-109,1400]]){
 assert([...cells].some(i=>graph[i][0]===X&&Math.abs(graph[i][1]-S)<=1),[X,S])
}
const [,vx,vy,,,vk]=views[shortcuts.indexOf('BRINE196')]
near(vx,-10.89)
assert(vk==='i'&&clear(vx,vy,vk)&&guidance({x:vx,y:vy,level:vk}).includes('Brine room'))
const system=doorSystem(nav.leaves,[],nav.obstacles)
const gate=system.leaves.find(d=>d.brine196)
const outer=system.leaves.find(d=>d.label==='G Deck · Oil and paint stores')
const flight=nav.lowerPaths.find(t=>t[0][0]===-11.09&&t[0][2]==='l'&&t.at(-1)[2]==='i')
const turn=nav.lowerPaths.find(t=>t[0][0]===-12.45&&t[0][1]===135.31)
const through=nav.lowerPaths.find(t=>t.at(-1)[0]===-12.94&&t.at(-1)[1]===139.21)
assert.deepEqual(turn[1],through[0])
const path=[...flight.slice(1,-1),...through.slice(0,2)]
let returns=0,steps=0
useDoorCollision(system.blocks)
try{
 for(const speed of [1,3,6])for(const rate of [20,30,60]){
   const p={x:path[0][0],y:-path[0][1],level:'l'}
   const go=([X,S,k])=>{
     const dx=X-p.x,dy=-S-p.y,dt=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(dt*rate)
     for(let j=0;j<n;j++){
       walk(p,1,0,Math.atan2(dx,dy),dt/n,speed)
       assert(!clear(outer.x,-outer.s,'i'))
       steps++
     }
     near(p.x,X)
     near(-p.y,S)
     assert.equal(p.level,k)
   }
   const operate=open=>{
     const eye={x:p.x,y:floor(p.x,p.y,p.level)+1.65,z:-p.y}
     assert(system.target(eye,{x:Math.sign(x-p.x),z:0},'i')===gate)
     assert(system.set(gate,open,eye))
     system.advance(1,eye)
     assert.equal(clear(x,-s,'i'),open)
   }
   for(const piece of path.slice(1))go(piece)
   operate(true)
   go(through[2])
   operate(false)
   operate(true)
   go(path.at(-1))
   operate(false)
   go(turn[1])
   go(turn[0])
   go(turn[1])
   for(const piece of path.slice(0,-2).reverse())go(piece)
   returns++
 }
}finally{useDoorCollision(null)}
assert.equal(returns,9)
console.log({returns,steps,gap})
