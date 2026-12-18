import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,walk,views,shortcuts,useDoorCollision,travelSpeed,zone,guidance} from './walk.js'
import {doorSystem} from './doors.js'
import {routes328} from './routes328.js'
import {evidence} from './evidence.js'
const {links,spaces}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const room=n=>spaces.find(o=>o.id==='B0'+n)
const link=n=>links.find(o=>o.id==='X'+n)
const near=(x,y)=>assert(Math.abs(x-y)<.0001,[x,y])
const [title,x,y,,,level]=views[shortcuts.indexOf('LOCKERS328')]
assert(level==='B'&&clear(x,y,level)&&evidence(title).links.length===2)
assert.deepEqual(link(1424).spaces,['B023','B026'])
assert.equal(link(1424).name,'Stewards’ pantry')
assert.equal(nav.midRooms.filter(([name])=>/pantry/i.test(name)).length,1)
for(const n of [185,186,1044]){
 assert.equal(link(n).kind,'review')
 assert(link(n).spaces.includes(n===1044?'B027':'B069'))
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
// No unlock needed to move between the two accommodation passages.
for(const n of [1379,1388]){
 const [d,s,u]=link(n).points[0]
 assert.equal(link(n).kind,'open edge')
 assert(link(n).spaces.includes('B028')&&clear(u,-s,d))
 near(s,-y)
}
let previous=79.84
for(const n of [26,67,27,68,28,64,29,69]){
 const [a,b]=room(n).box
 near(previous,a)
 previous=b
}
near(previous,129)
for(const n of [27,29,67,68,69]){
 const o=room(n),[a,b,l,r]=o.box
 assert.equal(o.kind,'V')
 assert(links.filter(g=>g.spaces.includes(o.id)).every(g=>g.kind==='review'))
 for(let u=l+.03;u<r;u+=.125)for(let s=a+.03;s<b;s+=.125)
   assert(!clear(u,-s,'B'),[n,u,s])
}
assert.equal(nav.lockers328.length,3)
let end=-3.3
for(const [i,[name,a,b,l,r,u,w]] of nav.lockers328.entries()){
 const o=room(64+i),g=links.find(g=>g.name===name)
 assert.equal(o.name,name)
 assert.deepEqual(g.spaces,[o.id,'B028'])
 assert.equal(g.kind,'open edge')
 near(g.width,w)
 near(l,end)
 end=r
 near(a,room(28).box[1])
 near(b,room(29).box[0])
 for(const step of [-.16,0,.16])assert(clear(u+step,-a-.04,'B'))
 assert(!clear(u,-b+.15,'B')&&!clear(l,-a-.43,'B')&&!clear(r,-a-.43,'B'))
 assert.equal(zone(u,-a-.42,'B'),'B Deck · '+name)
 assert.match(guidance({x:u,y:-a-.42,level:'B'}),/crossing/)
}
near(end,3.3)
let count=0
for(const path of routes328(nav))for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const pos={x:route[0][0],y:-route[0][1],level:'B'}
 for(const [x,s] of route.slice(1)){
   const dx=x-pos.x,dy=-s-pos.y,t=Math.hypot(dx,dy)/travelSpeed(speed)
   for(let j=0,n=Math.ceil(t*20);j<n;j++)walk(pos,1,0,Math.atan2(dx,dy),t/n,speed)
   assert(pos.level==='B'&&Math.hypot(pos.x-x,pos.y+s)<.001,JSON.stringify({pos,x,s,speed}))
 }
 count++
}
console.log(count+' directed locker approaches from both alleys · no casing crossings')
