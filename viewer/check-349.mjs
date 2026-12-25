// Run after plan/build.py, survey and plan/paths37.py.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {support,skin,station} from './check-349-slab.mjs'
import {cast,vertical} from './check-335.mjs'
import {clear,floor,guidance,nav,shortcuts,travelSpeed,useDoorCollision,views,walk,zone} from './walk.js'
import {evidence} from './evidence.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const [,x,y,,,level]=views[shortcuts.indexOf('AFTER349')]
assert.equal(level,'V')
assert(clear(x,y,level))
assert.match(guidance({x,y,level}),/Side doors/)
assert.match(guidance({x:1.10,y:-214,level}),/ladder is separate/)
const ray=(x,s,h)=>new Vector3(x,floor(x,-s,level)+h,s)
const centre=atlas.links.find(l=>l.id==='X1235')
assert.match(centre.grade,/solid partition/)
for(const u of [-.36,0,.36]){
 assert(!clear(u,-209.32,level))
 assert(cast(ray(u,209.1,1.45),ray(u,209.5,1.45)).some(o=>o.id==='shell.chalk'))
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.study===349)
assert.equal(leaves.length,2)
useDoorCollision(doors.blocks)
let margin=Infinity
for(const hand of [-1,1]){
 const d=leaves.find(d=>d.x*hand>0)
 assert(Math.abs(d.s-station(733))<.10&&Math.abs(d.x-hand*4.40)<.001)
 assert(!clear(d.x,-d.s,level))
 const id=hand<0?'X1064':'X1065',side=hand<0?'D055':'D056'
 const gate=atlas.links.find(l=>l.id===id)
 assert.deepEqual(gate.spaces,[side,'D057'])
 assert.deepEqual(gate.points,[['D',208.58,4.40*hand,'V']])
 const open=atlas.links.find(l=>l.kind==='open edge'&&l.spaces.includes(side)&&l.spaces.includes('D058'))
 assert.deepEqual(open.points,[['D',209.32,5.10*hand,'V']])
 for(const sign of [-1,1]){
   const eye={x:d.x-.43*sign,z:d.s,y:d.z+1.4}
   assert.equal(doors.target(eye,{x:sign,z:0},level),d)
   for(const off of [-.30,0,.30]){
     const hits=cast(ray(d.x-.4*sign,d.s+off,1.28),ray(d.x+.4*sign,d.s+off,1.28))
     assert(hits.length&&hits.every(o=>o.id.startsWith('shell.LowerLeaf.')))
   }
 }
 for(let j=0;j<=80;j++){
   const t=207.945+3.80*j/80
   margin=Math.min(margin,skin(hand*5.78,t))
   for(const u of [4.405,5.10,5.775])support(hand*u,t)
 }
 for(const [u,t] of [[3.08,208.58],[5.10,208.58],[1.10,214]]){
   assert.equal(evidence(zone(hand*u,-t,level)).links.length,3)
 }
 doors.set(d,true)
}
doors.advance(1)
assert(leaves.every(d=>clear(d.x,-d.s,level)&&d.dx*d.x<0))
console.log('Both sides aligned and targeted, hull margin',margin.toFixed(3),'m')
const paths=nav.lowerPaths.filter(row=>row.every(([,s,k])=>k===level)&&row.some(([,s])=>s>209.32))
assert.equal(paths.length,5)
let head=0,sills=0
for(const line of paths){
 for(let i=1;i<line.length;i++){
   const [a,b]=line[i-1],[u,t]=line[i]
   const n=Math.ceil(Math.hypot(u-a,t-b)/.05)
   for(let j=0;j<=n;j++){
     const x=a+(u-a)*j/n,s=b+(t-b)*j/n,h=floor(x,-s,level)
     support(x,s)
     // Registered doors in the rest transform include trim in the stern GLB.
     // Allow only the measured, low iron sill underneath the moving leaf.
     const hits=vertical(x,s,h+.03,h+1.90).filter(o=>{
       if(Math.abs(Math.abs(x)-4.40)>.20||Math.abs(s-208.58)>.01)return true
       if(o.id==='stern.FixedJamb.LowerLeaf.iron'&&o.p.y-h<.04){sills++;return false}
       return !/^(shell|stern)\.(?:Detail\.DoorTrim\.)?LowerLeaf\./.test(o.id)
     })
     assert.equal(hits.length,0,JSON.stringify([x,s,h,hits]))
     head++
   }
 }
 for(const speed of [1,3,6])for(const route of [line,[...line].reverse()]){
   const p={x:route[0][0],y:-route[0][1],level}
   for(const [u,t] of route){
     const dx=u-p.x,dy=-t-p.y
     const seconds=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(30*seconds)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),seconds/steps,speed)
     assert(Math.hypot(p.x-u,p.y+t)<.001&&p.level===level&&clear(p.x,p.y,level))
   }
 }
}
const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
const reach=new Set([root])
for(const i of reach)for(const j of graph[i].slice(4))reach.add(j)
const aft=[...reach].map(i=>graph[i]).filter(([,s,k])=>k===level&&s>2093)
// The former dead end at 215.2 now lies on a compressed edge to the next turn.
for(const x of [-11,11])assert(aft.some(([u,s,,, ...links])=>u===x&&s<=2152&&links.some(i=>{
 const [v,t,k]=graph[i]
 return v===x&&k===level&&t>2152
})))
assert(aft.every(([,,,d,...links])=>d==='D'&&links.every(i=>graph[i][2]===level)))
assert(sills>0)
console.log(head,'headroom tests, 30 traversals and',aft.length,'D nodes. No ladder shortcut.')
