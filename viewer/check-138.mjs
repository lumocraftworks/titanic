import {inspectBank} from './bank116.mjs'
import {inspectTiers} from './tiers134.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {clear,floor,nav,useDoorCollision} from './walk.js'

import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

// Direct doors still modelled on this passage. The inquiry's eight alternate
// rooms are an aggregate. The eight outboard cabins now have their own tests in 436.
const rooms=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n').map(line=>line.split(','))
for(const [name,count] of [['First class',4],['Alternate first or second class',0],['Second class',19]]){
 const matches=rooms.filter(row=>row[2]==='E'&&row[3]===name&&Number(row[7])>0)
 assert.equal(matches.length,count)
 for(const row of matches){
   const [a,b,l,r,t,x]=row.slice(4).map(Number)
   assert(x===l&&a<t&&t<b&&x<r,row[0])
   assert.equal(nav.leaves.filter(d=>d.level==='E'&&Math.hypot(d.x-x,d.s-t)<.001).length,1,row[0])
 }
}
for(const id of [132,133,134,135,136,324,325,326]){
 const [a,b,l,r,t,x]=rooms[id].slice(4,10).map(Number)
 assert((t===a||t===b)&&x>l&&x<r)
 assert.equal(nav.leaves.filter(d=>d.level==='E'&&Math.hypot(d.x-x,d.s-t)<.001).length,1)
}
const ids=[157,158,159]
await inspectBank('E',ids,['after'])
await inspectTiers(ids,'E',['after'])

// Retire the old R36-128 pull at its original coordinates. Its replacement
// E-5 has a transverse door, with a route around berth 1 to the side light.
const [k,x,s]=['E',7.89,24.54]
assert(!nav.fittings63.some(([level,u,t])=>level===k&&u>7.5&&t>21.62&&t<24.92))
const bytes=readFileSync('dist/form/bridge.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const ray=new Raycaster(new Vector3(x+.6,floor(x,-s,k)+.91,s-.16),new Vector3(-1,0,0),0,.45)
scene.traverse(o=>{
 if(o.userData.name!=='bridge.CabinLocker63.buff')return
 o.material.side=DoubleSide
 assert.equal(ray.intersectObject(o,false).length,0)
})
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const d=sys.leaves.find(d=>d.label==='E Deck · E-5')
assert(d&&Math.hypot(d.x-8.4,d.s-27.70)<.001)
useDoorCollision(sys.blocks)
try{
 assert(!clear(7.52,-23.27,k)&&clear(6.85,-23.27,k))
 assert(!clear(d.x,-d.s,k))
 sys.set(d,true)
 sys.advance(1)
 const path=[[8.40,28.10],[8.40,27.16],[8.57,26.98],[8.57,24.96],[9.39,24.86],[9.39,24.45],[11.60,24.45]].map(([x,s])=>[x,s,k])
 for(const speed of [1,3,6])for(const route of [[...path],[...path].reverse()]){
   const p={x:route[0][0],y:-route[0][1],level:k}
   for(let j=0;route.length&&j<400;j++)assert(!stepRoute(p,route,1/30,speed)?.blocked)
   assert(!route.length&&clear(p.x,p.y,k),[speed,p.x,p.y])
 }
}finally{useDoorCollision(null)}
console.log('R36-128 old locker retired and six E-5 light traversals passed')
