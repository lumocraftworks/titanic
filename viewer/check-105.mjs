// Scotland Road to the forward watch via the exposed well. Never tunnel
// through the closed E–D division or borrow an illustrative escape flight.
import assert from 'node:assert/strict'
import {clear,walk,travelSpeed} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

for(const k of ['E','f','g'])for(let i=-140;i<=140;i++)
 assert(!clear(i/10,-atlas.bulkheads.B,k),'Unexpected crossing at bulkhead B '+k+' '+i/10)

for(const h of [-1,1])for(const speed of [1,3,6])for(const back of [false,true]){
 const path=[[h*6.46,2.9],[h*5.25,2.9],[h*5.25,6.3]]
 if(back)path.reverse()
 const p={x:path[0][0],y:-path[0][1],level:'W'}
 for(const [x,s] of path.slice(1)){
   const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed)
   const steps=Math.ceil(t*30)
   for(let n=0;n<steps;n++)walk(p,1,0,Math.atan2(dx,dy),t/steps,speed)
   assert(p.level==='W'&&Math.hypot(p.x-x,p.y+s)<.001,JSON.stringify(p))
 }
}

const at=(x,s,k)=>graph.findIndex(([a,b,c])=>x===a&&s===b&&k===c)
const road=at(-58,170,'E'),crew=at(-3,-113,'g')
assert(road>=0&&crew>=0)
for(const [start,end] of [[road,crew],[crew,road]]){
 const prev=new Map([[start,null]])
 for(const i of prev.keys()){
   if(i===end)break
   for(const j of graph[i].slice(4)){
     const [,s,k,d]=graph[j]
     if(prev.has(j)||s>180||s< -180)continue
     if(typeof k==='number'||['C','D','E','F','G'].includes(d))prev.set(j,i)
   }
 }
 assert(prev.has(end),'Missing short route through the forward well')
 const path=[]
 for(let i=end;i!==null;i=prev.get(i))path.push(graph[i][2])
 assert(path.includes('W')&&path.includes('U')&&path.includes('f'))
}
console.log('Two forward crew connections, 12 well walks and 843 closed bulkhead probes passed')
