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
for(let frame=0;frame<24;frame++){
 system.advance(.015)
 for(const leaf of leaves)for(let n=0;n<=32;n++){
   const x=leaf.hx+leaf.dx*leaf.w*n/32,s=leaf.hs+leaf.ds*leaf.w*n/32
   for(const [id,type,X,S,w,h] of nav.quarterFit){
     assert(Math.abs(x-X)>=w/2+.045||Math.abs(s-S)>=h/2+.045,leaf.label+' swing meets '+id+' '+type)
   }
 }
}
for(const id of [14,18,88,23,27,89,90]){
 const fitted=nav.quarterFit.filter(([room])=>room===id)
 for(const type of ['Bed','Seat','Desk','Shelf','Heater'])assert(fitted.some(([,t])=>t===type),id+' '+type)
}
for(const [id,name,kind] of nav.quarters)if(['C','S','H'].includes(kind)&&![15,16,81].includes(id))
 assert(nav.quarterFit.some(([room])=>room===id),name)

// The final exterior threshold is now a pair of operating leaves.
for(const d of system.leaves)if(d.family==='GrandEntry'||d.gate55&&d.level==='T')system.set(d,true)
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
// Flood from the wheelhouse using 10 cm steps, with all crew doors open.
const queue=[[0,277]],visited=new Set(),reached=new Set()
for(let k=0;k<queue.length;k++){
 const [u,v]=queue[k],key=u*1000+v
 if(visited.has(key)||Math.abs(u)>68||v<272||v>477)continue
 visited.add(key)
 const x=u/10,s=v/10
 if(!clear(x,-s,'T'))continue
 for(const [id,,,a,b,l,r] of nav.quarters)if(a+.21<s&&s<b-.21&&l+.21<x&&x<r-.21)reached.add(id)
 queue.push([u-1,v],[u+1,v],[u,v-1],[u,v+1])
}
for(const [id,name,kind] of nav.quarters)assert.equal(reached.has(id),kind!=='V',name)
console.log(reached.size,'reachable divisions, both trunks closed')
