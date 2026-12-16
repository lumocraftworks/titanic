import assert from 'node:assert/strict'
import {departure,stepRoute} from './promenade.js'
import {nav,useDoorCollision,clear} from './walk.js'
import {doorSystem} from './doors.js'
const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(doors.blocks)
let count=0
for(const side of [-1,1])for(const route of ['bow','stern','crew'])for(const speed of [1,3,6])for(const back of [false,true]){
 for(const [u,v,k] of [[11.9,88.7,'A'],[11.9,167.78,'A'],[10.8,180,'B'],[11.95,171.15,'C']]){
   if(k!=='A'&&route==='crew')continue
   const {here,path}=departure({x:side*u,y:-v,level:k},route)
   assert(here)
   assert.equal(path.at(-1)[2],route==='bow'?'W':'P')
   if(back)path.reverse()
   const [x,s,level]=path.shift(),pos={x,y:-s,level}
   for(const leaf of doors.leaves)if(leaf.open)doors.set(leaf,false)
   doors.advance(1)
   assert(clear(x,-s,level))
   for(let frame=0;frame<20000&&path.length;frame++){
     const dt=frame%2?.1:.016
     doors.advance(dt)
     const result=stepRoute(pos,path,dt,speed,doors)
     assert(!result.blocked,JSON.stringify({side,route,speed,back,pos,next:path[0]}))
     if(result.to)Object.assign(pos,result.to)
   }
   assert.equal(path.length,0)
   count++
 }
}
useDoorCollision(null)
console.log(count,'promenade walks passed with door collision enabled')

// A walk in the viewer must also be usable by the deck atlas.
const {default:graph}=await import('../docs/spaces/paths37.json',{with:{type:'json'}})
for(const side of [-1,1]){
 const near=(x,s,k)=>graph.findIndex(([u,v,l])=>l===k&&Math.hypot(u/10-x,v/10-s)<.6)
 const start=near(side*11.9,88.7,'A')
 assert(start>=0)
 const reached=new Set([start])
 for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
 for(const [x,s,k] of [[-.65,-30.85,'W'],[side*1.05,229,'P'],[side*9.35,169,'T']])
   assert(reached.has(near(x,s,k)),JSON.stringify({side,x,s,k}))
 assert(graph.some(([x,s,k,,...edges])=>k==='A'&&x*side===94&&s===1703&&
   edges.some(i=>graph[i][2]==='T'&&graph[i][1]===1690)))
}
console.log('Both promenades connected to stem, stern and crew ladders in the atlas')
