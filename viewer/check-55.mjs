import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision,views,walk} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(system.blocks)
const groups=Object.groupBy(system.leaves.filter(d=>d.gate55),d=>d.gate55)
assert.equal(Object.keys(groups).length,65)
assert.equal(Object.values(groups).filter(g=>g.length===2).length,18)
for(const [name,x,y,,,level] of views)if(name!=='Whole ship')assert(clear(x,y,level),name)
for(const [id,group] of Object.entries(groups)){
 const d=group[0],gate=atlas.links.find(g=>g.id===id)
 const [,s,x]=gate.points[0]
 const centre=group.reduce(([u,v],leaf)=>[u+leaf.x/group.length,v+leaf.s/group.length],[0,0])
 assert(Math.hypot(centre[0]-x,centre[1]-s)<(d.slide ? .14 : .06),id+' plan registration')
 const side=u=>d.across&&Math.abs(u)>Math.abs(d.x)?d.across:d.level
 const level=(u,v)=>d.level==='L'&&v>0?'W':side(u)
 assert(evidence('Landing',d).links.length,id)
 assert(!clear(x,-s,d.level),id)
 if(group.length===2){
   const b=group[1]
   assert(d.ux===-b.ux&&d.us===-b.us&&d.turn===-b.turn,id)
   assert(Math.abs(Math.hypot(d.x-b.x,d.s-b.s)-d.w-.006)<.00003,id)
 }
 system.set(d,true)
 system.advance(.16667)
 if(d.slide)assert(Math.abs(d.shift-d.slide/2)<.0001&&d.angle===0,id)
 system.advance(1)
 assert.equal(system.leaves.filter(l=>l.open).length,group.length,id)
 assert(group.every(l=>l.open),id)
 for(const dir of [-1,1])for(const speed of [1,3,6]){
   const dx=d.us*dir,ds=-d.ux*dir
   const a=x-dx*.4,b=s-ds*.4
   const pos={x:a,y:-b,level:level(a,b)}
   for(let n=0;n<40;n++)walk(pos,1,0,Math.atan2(dx,-ds),.02/(1.4*speed),speed)
   assert(Math.hypot(pos.x-x-.4*dx,pos.y+s+.4*ds)<.001&&pos.level===level(x+.4*dx,s+.4*ds),id)
 }
 assert(!system.set(d,false,{x,z:s}),id)
 system.set(group.at(-1),false)
 system.advance(1)
 assert(!clear(x,-s,d.level),id)
}
useDoorCollision(null)
console.log('65 independently operable openings and 390 directed walks at three speeds')
