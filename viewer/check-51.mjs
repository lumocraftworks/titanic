import assert from 'node:assert/strict'
import {nav,q,views,shortcuts,clear} from './walk.js'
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
assert(!clear(1.18,-201,'ER'))
for(const key of ['HALL','SHAFT','TAIL','DYNAMO'])verify(key)
console.log('Hall machines, shaft centres, N and O approaches and four connected viewpoints passed')
