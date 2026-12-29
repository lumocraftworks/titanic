import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'
import {nav,views,shortcuts,clear,walk,ladder,ladderTrip,escapes,escapeAt,floor,useDoorCollision} from './walk.js'
import {cutaway,workingPassage} from './escape52.js'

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
assert.equal(nav.lifts52.length,8)
for(const [name,k,h,x,s,u] of nav.lifts52){
 verify(name.replace(' ','').toUpperCase())
 const low={x,y:-s,level:k},high={x:u,y:-s,level:h}
 assert(clear(x,-s,k)&&!clear(x,-s,h))
 assert.deepEqual(ladder(low),high)
 for(const speed of [1,3,6])assert.deepEqual(walk({...high},1,0,Math.sign(x-u)*Math.PI/2,.2,speed),low)
 for(const speed of [1,3,6]){
   const p={...low}
   assert(!walk(p,1,0,Math.sign(u-x)*Math.PI/2,.12/(1.4*speed),speed),name)
   assert(Math.abs(p.x-x-.12*Math.sign(u-x))<.001,name)
 }
 const up=ladderTrip(low,high),down=ladderTrip(high,low)
 for(let i=0;i<=60;i++)assert(up.at(i/60).every((v,j)=>Math.abs(v-down.at(1-i/60)[j])<1e-6))
}
console.log('Service viewpoints, peak access and ladder returns passed')
const audit=readFileSync('docs/spaces/access35.csv','utf8').split('\n')
for(const id of 'E001 E006 E053 E056 E058 E061 E062 E076 E079 E086 E087 F001 F015 F023 F039 F040 F041 F074 G001 G008 G023 G024 G025 G068'.split(' ')){
 assert(audit.some(line=>line.startsWith(id+','+id[0]+',Main route group,')),id)
}
assert.equal(escapes.length,20)
for(const {id,base,top} of escapes){
 verify(id)
 const {x,y,level}=top
 assert(clear(x,y,level)&&graph.some(([a,b,k],i)=>network.has(i)&&k===level&&Math.hypot(a/10-x,b/10+y)<.57),id)
 const up=cutaway(escapeAt(base),floor),down=cutaway(escapeAt(top),floor)
 assert.deepEqual(up.to,top)
 assert.deepEqual(down.to,base)
 for(let i=0;i<=100;i++)assert(up.at(i/100).every((v,j)=>Math.abs(v-down.at(1-i/100)[j])<1e-6))
}
console.log('20 reversible cutaways with connected meeting points')
const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
for(const {id,top} of escapes){
 if(top.level!=='E')continue
 for(const speed of [1,3,6]){
   // Start each tour with L and N shut. As in main.js the guide must wait for
   // the slide, without opening the door in the opposite passage.
   const gates=sys.leaves.filter(d=>d.gate512||d.gate544||d.gate551||d.gate553)
   for(const d of gates)sys.set(d,false)
   sys.advance(1)
   const path=workingPassage(top),pos={...top}
   for(let frame=0;path.length&&frame<10000;frame++){
     const dt=frame%2?.1:.016
     const result=stepRoute(pos,path,dt,speed,sys)
     sys.advance(dt)
     assert(!result.blocked,JSON.stringify({id,pos,speed,next:path[0]}))
   }
   assert.equal(path.length,0,id)
   assert.deepEqual(gates.filter(d=>d.progress===1).map(d=>d.gate512||d.gate544||d.gate551||d.gate553),-top.y>194.1986?['X167','X176','X179']:-top.y>177.7394?['X167','X176']:-top.y>148.1?['X167']:[],id)
   assert.equal(escapeAt(pos)?.row.id,'ESCAPESTAIR')
 }
}
useDoorCollision(null)
assert.equal(escapes.filter(({top})=>top.level==='E').length,9)
console.log('Nine working passage approaches to the escape stair passed at three speeds')
for(const [n,x,s,t] of nav.ladders51){
 const head=ladder({x,y:-s,level:'ER'})
 const {base,id}=escapes.find(row=>row.id===(x<0?'FIDLEY':'WORK')+n)
 for(const speed of [1,3,6]){
   const pos={...head},points=[[base.x,-base.y,base.level]]
   for(let step=0;points.length&&step<100;step++)assert(!stepRoute(pos,points,.08,speed).blocked,id)
   assert.equal(escapeAt(pos)?.row.id,id)
 }
}
console.log('All twelve boiler ladder approaches meet their cutaways')
