import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,walk,clear,views,zone,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {suitePaths} from './suites30.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
for(const name of nav.upper29){
 const beds=nav.fit28.filter(([room,t])=>room===name&&t==='Bed')
 assert.equal(beds.length,2,name)
}
assert.equal(new Set(nav.upper29).size,60)
for(const n of [7,32,33,38,39])assert(nav.upper29.includes('C-'+n))
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const leaves=system.leaves.filter(d=>d.kind==='suite')
assert.equal(leaves.length,20)
assert.equal(nav.parlours.length,16)
for(const [label,a,b,l,r] of nav.parlours){
 const entry=atlas.spaces.find(o=>o.deck==='B'&&o.name===label)
 assert.deepEqual(entry.box,[a,b,l,r])
 assert(entry.access.length)
}
for(const [,s,x,w,name] of [...nav.bDoors,...nav.bOpen]){
 const link=atlas.links.find(o=>o.name===name&&o.points[0][1]===s&&o.points[0][2]===x)
 assert.equal(link?.spaces.length,2,name)
 assert.equal(link.width,w)
}
useDoorCollision(system.blocks)
for(const d of leaves){
 assert(!clear(d.x,-d.s,'B'),d.label)
 for(const j of [-1,1]){
   const dir={x:j*d.us,z:-j*d.ux}
   const eye={x:d.x-dir.x*.36,z:d.s-dir.z*.36,y:d.z+1.45}
   assert.equal(system.target(eye,dir,'B')?.label,d.label)
 }
}
for(const side of [-1,1]){
 const pair=leaves.filter(o=>o.family==='LobbyLeaf'&&side*o.x>0)
 assert.equal(pair.length,2)
 const [fore,aft]=pair
 assert.equal(fore.z,aft.z)
 assert.equal(fore.us,1)
 assert.equal(aft.us,-1)
 assert(Math.abs(aft.s-fore.s-(fore.w+aft.w)/2-.004)<.00001)
 system.set(pair[0],true)
 assert(pair[1].open)
 assert.equal(system.set(pair[0],false,{x:pair[1].x,z:pair[1].s}),false)
}
for(const d of leaves)system.set(d,true)
for(const d of system.leaves)if(d.family==='Gallery55'||d.family==='MidLeaf'&&d.s<65)system.set(d,true)
// Inspect the whole angular sweep against the fitted item footprints.
assert.equal(nav.bFixtures.length,32)
for(let t=0;t<24;t++){
 system.advance(1/72)
 for(const d of leaves)for(let i=1;i<=30;i++){
   const x=d.hx+d.dx*d.w*i/30,s=d.hs+d.ds*d.w*i/30
   for(const [name,u,v,w,h] of nav.bFixtures){
     assert(Math.abs(x-u)>=w/2+.04||Math.abs(s-v)>=h/2+.04,d.label+' contacts '+name)
   }
 }
}
system.advance(.01)
for(const [name,x,y,,,level] of views.filter(([n])=>n.startsWith('B-5'))){
 assert(clear(x,y,level),name)
 assert(zone(x,y,level).includes(name))
}
for(const side of [-1,1]){
 assert(!clear(side*9.63,-77.45,'B'))
 for(const path of suitePaths(side))for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
   const pos={x:route[0][0],y:-route[0][1],level:'B'}
   for(const [x,s] of route.slice(1)){
     const dx=x-pos.x,ds=s+pos.y,len=Math.hypot(dx,ds),count=Math.ceil(len/.04)
     for(let i=0;i<count;i++)walk(pos,1,0,Math.atan2(dx,-ds),len/(1.4*speed*count),speed)
     assert(Math.hypot(pos.x-x,pos.y+s)<.001,JSON.stringify({pos,x,s}))
   }
 }
}
console.log('60 triples, 16 B spaces, 20 movable leaves, 84 B suite traversals passed')
