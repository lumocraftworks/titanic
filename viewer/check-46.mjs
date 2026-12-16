import assert from 'node:assert/strict'
import {nav,clear,views,shortcuts,zone,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const doors=sys.leaves.filter(d=>d.family==='EndLeaf')
assert.equal(doors.length,3)
useDoorCollision(sys.blocks)
for(const d of doors){
 assert(!clear(d.x,-d.s,d.level))
 const gate=atlas.links.find(g=>g.name===d.label&&g.points[0][3]===d.level)
 assert.equal(gate?.spaces.length,2,d.label)
 for(const j of [-1,1]){
   const eye={x:d.x,y:d.z+1.55,z:d.s-j*.4}
   assert.equal(sys.target(eye,{x:0,z:j},d.level)?.label,d.label)
 }
 sys.set(d,true)
}
sys.advance(1)
for(const key of ['WINDLASS','FOREPEAK','STEERING','WARP']){
 const [name,x,y,,,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k),name)
 assert.equal(zone(x,y,k),name)
}
for(const path of nav.endWalks)for(const reverse of [false,true])for(const speed of [1,3,6]){
 const steps=reverse?[...path].reverse():path.slice()
 const [x,s,level]=steps.shift(),pos={x,y:-s,level}
 for(let i=0;steps.length&&i<5000;i++){
   const result=stepRoute(pos,steps,i%2?.016:.08,speed)
   assert(!result.blocked,JSON.stringify({pos,speed,next:steps[0]}))
 }
 assert.equal(steps.length,0)
}
for(const [x,s,k] of [[1.4,-21.4,'L'],[0,-29.1,'L'],[0,222.2,'C'],[-2.69,217.02,'C'],[0,227,'C']])
 assert(!clear(x,-s,k))
useDoorCollision(null)
console.log('Machinery doors, viewpoints, obstructions and two-way walks at 1×, 3× and 6× passed')
for(const [x,s,k,ends] of [[4.05,5.93,'W',[0]],[3.54,198,'C',[1,2,3]]]){
 const start=graph.findIndex(([u,v,t])=>t===k&&Math.hypot(u/10-x,v/10-s)<.3)
 assert(start>=0)
 const reached=new Set([start])
 for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
 for(const idx of ends){
   const [a,b,level]=nav.endWalks[idx].at(-1)
   assert([...reached].some(i=>{
     const [u,v,t]=graph[i]
     return level===t&&Math.hypot(u/10-a,v/10-b)<.25
   }),'No route from well to '+[a,b,level])
 }
}
console.log('Both machinery spaces connected to their respective wells')
