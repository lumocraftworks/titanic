import assert from 'node:assert/strict'
import {nav,clear,views,shortcuts,zone,useDoorCollision,floor} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const doors=sys.leaves.filter(d=>d.family==='WatchLeaf')
assert.equal(doors.length,4)
useDoorCollision(sys.blocks)
for(const d of doors){
 assert(!clear(d.x,-d.s,'U'))
 const gate=atlas.links.find(g=>g.name===d.label&&g.points[0][3]==='U')
 assert.equal(gate?.spaces.length,2,d.label)
 assert(!gate.spaces.includes('D006'))
 for(const j of [-1,1]){
   const eye={x:d.x,y:d.z+1.55,z:d.s-j*.38}
   assert.equal(sys.target(eye,{x:0,z:j},'U')?.label,d.label)
 }
 sys.set(d,true)
}
for(let n=0;n<24;n++){
 sys.advance(.016)
 for(const d of doors)for(let i=1;i<=16;i++){
   const x=d.hx+d.dx*d.w*i/16,s=d.hs+d.ds*d.w*i/16
   for(const [u,v,w,h] of nav.watchRacks)
     assert(Math.abs(x-u)>w/2+.04||Math.abs(s-v)>h/2+.04,d.label)
 }
}
for(const key of ['WATCHPORT','WATCHSTBD','WASHPORT','WASHSTBD']){
 const [name,x,y,,,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k),name)
 assert.equal(zone(x,y,k),name)
 assert(Math.abs(floor(x,y,'L')-floor(x,y,k)-2.7432)<.001)
}
for(const sign of [-1,1]){
 assert.equal(nav.watchRacks.filter(([x])=>x*sign>0).length*2,54)
 assert(!clear(sign*6.5,6.46,'U'))
}
for(const [i,[x,s,w,l]] of nav.watchRacks.entries()){
 assert(!clear(x,-s,'U'))
 for(const [u,v,b,h] of nav.watchRacks.slice(i+1))
   assert(Math.abs(x-u)>=(w+b)/2||Math.abs(s-v)>=(l+h)/2)
}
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
checkWalks(nav.watchWalks)
// Check access to each rack beyond the main walking traces. Sample 5 cm
// orthogonal neighbours with doors open and the viewer's actual body radius.
for(const hand of [-1,1]){
 const stride=200,seen=new Set([226*stride+68])
 for(const id of seen){
   for(const next of [id-1,id+1,id-stride,id+stride]){
     if(seen.has(next))continue
     const u=next%stride,v=Math.floor(next/stride)
     if(u<1||u>165||v<130||v>536)continue
     if(clear(hand*u/20,v/20,'U'))seen.add(next)
   }
 }
 for(const [x,s,w,l] of nav.watchRacks){
   if(x*hand<0)continue
   const near=[...seen].some(id=>{
     const dx=Math.abs(id%stride/20-hand*x),ds=Math.abs(Math.floor(id/stride)/20+s)
     return dx<w/2+.42&&ds<l/2+.42&&(dx<w/2-.1||ds<l/2-.1)
   })
   assert(near,'No approach to '+[x,s])
 }
}
useDoorCollision(null)
console.log('108 berths, four doors, 24 directed walks and promenade separation passed')
const start=graph.findIndex(([x,s,k])=>k==='W'&&Math.hypot(x/10-4.05,s/10-5.93)<.5)
assert(start>=0)
const reached=new Set([start])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
for(const path of nav.watchWalks){
 const [x,s,k]=path.at(-1)
 assert([...reached].some(i=>{
   const [u,v,t]=graph[i]
   return t===k&&Math.hypot(u/10-x,v/10-s)<.25
 }),'Missing well route to '+[x,s,k])
}
console.log('Both watches and washrooms connected to the forward well')

useDoorCollision(sys.blocks)
const pantries=sys.leaves.filter(d=>d.family==='PantryLeaf')
assert.equal(pantries.length,4)
for(const d of pantries){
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
for(const key of ['WINE','SALADS','GLASS','SALOONBAR','PLATES','SERVE']){
 const [name,x,y,,,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k),name)
 assert.equal(zone(x,y,k),name)
}
for(const d of sys.leaves)if(['X387','X388','X390'].includes(d.gate55))sys.set(d,true)
sys.advance(1)
checkWalks(nav.pantryWalks)
for(const sign of [-1,1]){
 assert(!clear(sign*11.2,-107.436,'d'))
 assert(!clear(sign*11.2,-124.51,'d'))
}
useDoorCollision(null)
console.log('Both pantry returns, six views, four doors and 72 directed walks passed')
const saloon=graph.findIndex(([x,s,k])=>k==='d'&&Math.hypot(x/10-4.48,s/10-105)<.5)
assert(saloon>=0)
const service=new Set([saloon])
for(const i of service)for(const j of graph[i].slice(4))service.add(j)
for(const [side,,name,,,s] of nav.pantryRooms){
 assert([...service].some(i=>{
   const [x,v,k]=graph[i]
   return k==='d'&&side*x>113&&Math.abs(v/10-s)<.15
 }),name+' disconnected from saloon')
}
