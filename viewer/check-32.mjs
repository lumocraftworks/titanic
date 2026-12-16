import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {quarterPaths} from './quarters32.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const system=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(system.blocks)
const leaves=system.leaves.filter(d=>d.kind==='officer')
assert.equal(leaves.length,28)
for(const [axis,x,s,w,id] of nav.quarterDoors){
 const link=atlas.links.find(o=>o.points.some(([d,a,b])=>d==='Boat'&&Math.hypot(a-s,b-x)<.001))
 assert.equal(link?.spaces.length,2,JSON.stringify({x,s,link}))
 assert.equal(clear(x,-s,'T'),!id,'closed '+x+' '+s)
}
for(const d of leaves){
 for(const j of [-1,1]){
   const dir={x:j*d.us,z:-j*d.ux}
   const eye={x:d.x-dir.x*.36,z:d.s-dir.z*.36,y:d.z+1.45}
   assert.equal(system.target(eye,dir,'T')?.label,d.label)
 }
 system.set(d,true)
}
system.advance(1)
const paths=quarterPaths(nav)
for(const path of paths)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const pos={x:route[0][0],y:-route[0][1],level:'T'}
 assert(clear(pos.x,pos.y,'T'),JSON.stringify(pos))
 for(const [x,s] of route.slice(1)){
   const dx=x-pos.x,ds=s+pos.y,len=Math.hypot(dx,ds),n=Math.ceil(len/(.023*speed))
   for(let i=0;i<n;i++)walk(pos,1,0,Math.atan2(dx,-ds),len/(1.4*speed*n),speed)
   assert(Math.hypot(pos.x-x,pos.y+s)<.001,JSON.stringify({pos,x,s}))
 }
}
console.log(leaves.length,'operable officers’ leaves,',paths.length*6,'directed walks at 1×, 3× and 6× passed')
