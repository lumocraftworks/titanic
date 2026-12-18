import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,walk,views,shortcuts,useDoorCollision,travelSpeed,zone} from './walk.js'
import {doorSystem} from './doors.js'
import {routes325} from './routes325.js'
import {evidence} from './evidence.js'
const {spaces,links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const a=spaces.filter(o=>o.deck==='A')
const room=id=>a.find(o=>o.id===id)
assert.deepEqual(a.filter(o=>/pantry/i.test(o.name)).map(o=>o.id).sort(),['A054','A069'])
assert(room('A069').box[0]>150)
assert.equal(room('A077').name,'Tank room')
assert.equal(room('A057').name,'Aft cloakroom')
assert(links.filter(g=>g.spaces.includes('A077')).every(g=>g.kind==='review'))
assert(links.filter(g=>['X186','X187'].includes(g.id)).every(g=>g.kind==='review'))
const ret=links.find(g=>g.id==='X1036')
assert.equal(ret.kind,'open edge')
assert.deepEqual(ret.spaces,['A054','A053'])
for(const id of ['A013','A015','A017','A051','A054','A057','A077']){
 const [u,v,l,r]=room(id).box
 for(const o of a)if(o.id!==id){
   const [b,e,x,y]=o.box
   assert(e<=u||b>=v||r<=x||l>=y,id+' overlaps '+o.id)
 }
}
const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
const doors=sys.leaves.filter(d=>d.gate325)
assert.equal(doors.length,2)
for(const [i,d] of doors.entries()){
 const gate=links.find(g=>g.kind==='door'&&g.name===d.gate325)
 assert.deepEqual(gate.spaces,i?['A057','A017']:['A054','A015'])
 const [,s,x]=gate.points[0]
 assert(Math.hypot(d.x-x,d.s-s)<.001&&d.level==='A')
 assert(evidence('Landing',d).links.length)
 assert(!clear(x,-s,'A'))
 assert.equal(zone(x-1,-s,'A').toLowerCase(),'a deck · '+d.label.toLowerCase())
 const [,u,y,,,level]=views[shortcuts.indexOf(i?'CLOAK325':'PANTRY325')]
 assert(u>x&&y===-s&&level==='A'&&clear(u,y,level))
 sys.set(d,true)
 sys.advance(1)
 assert(d.dx>.999&&clear(x,-s,'A'))
 assert(!sys.set(d,false,{x,z:s}))
}
let count=0
for(const path of routes325(nav))for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const pos={x:route[0][0],y:-route[0][1],level:'A'}
 for(const [x,s] of route.slice(1)){
   const dx=x-pos.x,dy=-s-pos.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
   for(let j=0,n=Math.ceil(time*35);j<n;j++)walk(pos,1,0,Math.atan2(dx,dy),time/n,speed)
   assert(pos.level==='A'&&Math.hypot(pos.x-x,pos.y+s)<.001,JSON.stringify({pos,x,s,speed}))
 }
 count++
}
for(const [x,s] of [[4.5,121],[4.5,125],[1,119],[1,127],[4.5,111.5],[4.5,129]])assert(!clear(x,-s,'A'),[x,s])
for(const d of doors){sys.set(d,false);sys.advance(1);assert(!clear(d.x,-d.s,'A'))}
console.log(count+' directed A Deck walks · independent thresholds · tank room and engine casing sealed')
