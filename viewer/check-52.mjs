import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,views,shortcuts,clear,walk,ladder,ladderTrip} from './walk.js'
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
for(const key of ['RETURN52','LINEN52','CASING2','CASING3','KACCESS','ALINEN','PORT79','FANS','TANK'])verify(key)
assert.equal(nav.lifts52.length,6)
for(const [name,k,h,x,s,u] of nav.lifts52){
 verify(name.replace(' ','').toUpperCase())
 const low={x,y:-s,level:k},high={x:u,y:-s,level:h}
 assert(clear(x,-s,k)&&!clear(x,-s,h))
 assert.deepEqual(ladder(low),high)
 for(const speed of [1,3,6])assert.deepEqual(walk({...high},1,0,Math.sign(x-u)*Math.PI/2,.2,speed),low)
 const up=ladderTrip(low,high),down=ladderTrip(high,low)
 for(let i=0;i<=60;i++)assert(up.at(i/60).every((v,j)=>Math.abs(v-down.at(1-i/60)[j])<1e-6))
}
console.log('Service viewpoints, peak access and ladder returns passed')
const audit=readFileSync('docs/spaces/access35.csv','utf8').split('\n')
for(const id of 'E001 E006 E053 E056 E058 E061 E062 E076 E079 E086 E087 F001 F015 F023 F039 F040 F041 F074 G001 G008 G023 G024 G025 G068'.split(' ')){
 assert(audit.some(line=>line.startsWith(id+','+id[0]+',Main route group,')),id)
}
