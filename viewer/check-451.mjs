import assert from 'node:assert/strict'
import {q,nav,walk,views,shortcuts,clear,guidance,floor,travelSpeed,useDoorCollision,zone} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'

const doors=doorSystem(nav.leaves,[],nav.obstacles)
const c=q.crew37,delta=c.path*Math.sin(c.gate)
let loops=0
useDoorCollision(doors.blocks)
try{
 for(const side of [-1,1])for(const origin of ['f','Pipe'])for(const pace of [1,3,6])for(const eye of [1.15,1.65]){
   const p={level:origin,x:side*(c.x+(origin==='f'?delta:-delta)),y:-c.landing}
   function stair(level){
     let trip
     for(let i=0;i<20&&!trip;i++)trip=walk(p,1,0,Math.PI,1/30,pace)
     assert.equal(trip?.to.level,level)
     Object.assign(p,trip.to)
     assert(clear(p.x,p.y,level))
   }
   function go(x,s){
     const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(pace),n=Math.ceil(30*t)
     for(let i=0;i<n;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),t/n,pace))
     assert(Math.hypot(x-p.x,p.y+s)<.001&&clear(x,-s,'g'),[origin,pace,x,s,p.x,-p.y])
   }
   stair('g')
   const back=p.x,x=side*2.93,turn=side<0?-17.88:-17.24,lane=side<0?-2.05:2.365
   const door=doors.leaves.find(d=>d.level==='g'&&Math.hypot(d.x-x,d.s+11.73)<.001)
   function cross(z){
     assert(!clear(x,11.73,'g'))
     assert.equal(doors.target({x,y:floor(p.x,p.y,'g')+eye,z:-p.y},{x:0,z},'g'),door)
     doors.set(door,true)
     doors.advance(1)
     go(x,z<0?-12.94:-10.78)
     doors.set(door,false)
     doors.advance(1)
   }
   go(side*2.93,c.landing)
   go(x,-10.78)
   assert(guidance(p).includes('wash place'))
   cross(-1)
   assert(guidance(p).includes(side<0?'leading firemen':'greasers'))
   go(x,turn)
   go(lane,turn)
   go(lane,-21.38)
   const record=evidence(zone(p.x,p.y,p.level))
   assert.match(record.items[0][1],side<0?/15 leading firemen/:/30 greasers/)
   assert.match(record.items[1][1],side<0?/port by inference/:/to starboard/)
   assert.match(record.items[2][1],side<0?/12 of 15/:/20 of 30/)
   assert.equal(nav.watch179.filter(([k,u,,,,type])=>k==='g'&&(u<-.60)===(side<0)&&type==='tiered berth').length,side<0?6:10)
   go(lane,turn)
   go(x,turn)
   go(x,-12.94)
   cross(1)
   go(side*2.93,c.landing)
   go(back,c.landing)
   stair(origin)
   loops++
 }
}finally{useDoorCollision(null)}
console.log(loops,'G watch returns from F and pipe passage at both eye heights')

for(const [key,claim] of [
 ['EWATCH448',/the stairs/],['EWATCH449',/24 trimmers/],
 ['EWASH450',/Proposed wash/],['EWASH450S',/Proposed wash/],
 ['WATCH179',/15 leading firemen/],['GREASE451',/30 greasers/]
]){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level),key)
 const {items,links}=evidence(zone(x,y,level))
 assert.match(items[0][1],claim)
 assert(links.length&&links.every(([url])=>url.startsWith('https://')))
}
