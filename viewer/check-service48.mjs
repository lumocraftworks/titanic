import assert from 'node:assert/strict'
import {nav,clear,views,zone,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const sys=doorSystem(nav.leaves,[],nav.obstacles)
function checkWalks(paths){
 for(const path of paths)for(const reverse of [false,true])for(const speed of [1,3,6]){
  const steps=reverse?[...path].reverse():path.slice()
  const [x,s,level]=steps.shift(),pos={x,y:-s,level}
  for(let i=0;steps.length&&i<5000;i++){
    const result=stepRoute(pos,steps,i%2?.016:.08,speed)
    assert(!result.blocked,JSON.stringify({pos,speed,next:steps[0]}))
  }
  assert.equal(steps.length,0)
 }
}
useDoorCollision(sys.blocks)
const leaves=sys.leaves.filter(d=>d.family==='ServiceLeaf'&&d.level==='d')
assert.equal(leaves.length,10)
for(const d of leaves){
 assert(!clear(d.x,-d.s,'d'))
 const gate=atlas.links.find(g=>g.name===d.label&&g.points[0][3]==='d')
 assert.equal(gate?.spaces.length,2,d.label)
 for(const j of [-1,1]){
   const eye={x:d.x-j*.42,y:d.z+1.55,z:d.s}
   assert.equal(sys.target(eye,{x:j,z:0},'d')?.label,d.label)
 }
 sys.set(d,true)
}
sys.advance(1)

checkWalks(nav.serviceWalks)
for(const [,name] of nav.service48){
 const [,x,y,,,k]=views.find(([v])=>v==='D Deck · '+name)
 assert(clear(x,y,k),name)
 assert.equal(zone(x,y,k),'D Deck · '+name)
}
useDoorCollision(null)
const saloon=graph.findIndex(([x,s,k])=>k==='d'&&Math.hypot(x/10-4.48,s/10-105)<.5)
assert(saloon>=0)
const service=new Set([saloon])
for(const i of service)for(const j of graph[i].slice(4))service.add(j)
for(const [,name,a,b,l,r] of nav.service48){
 assert([...service].some(i=>{
   const [x,s,k]=graph[i]
   return k==='d'&&x/10>l+.5&&x/10<r-.5&&s/10>a&&s/10<b
 }),name+' disconnected from saloon')
}
console.log('Ten D Deck rooms connected to saloon, door targets, views and two-way walks passed')
