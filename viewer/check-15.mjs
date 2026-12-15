import assert from 'node:assert/strict'
import {clear,floor,nav,q,shortcuts,views,walk} from './walk.js'

const [c,run,width]=q.passage.dining
const flights=nav.stairs.filter(([name])=>name==='Dining')
assert.equal(flights.length,4)
for(const [,lo,hi,x,bottom,top,w] of flights){
 assert.deepEqual([lo,hi],['m','z'])
 assert.equal(w,width/4)
 assert.equal(bottom,c-Math.sign(x)*run/2)
 assert.equal(top,c+Math.sign(x)*run/2)
}
// Check both sides of each shared threshold against the same datum.
assert.equal(nav.portals.filter(([room])=>room!=='w').length,9)
for(const [room,x,a,b] of nav.portals){
 // A parked leaf occupies 128 mm of the reveal, plus body clearance.
 if(room!=='z')assert(!clear(x+Math.sign(x)*.31,-a-.26,'E'))
 for(const s of [a+.34,(a+b)/2,b-.34]){
   assert(Math.abs(floor(x,-s,room)-floor(x,-s,'E'))<.001)
   assert(clear(x+Math.sign(x)*.31,-s,'E'))
   assert(clear(x-Math.sign(x)*.31,-s,room))
 }
}
for(let x=-12;x<=12;x+=.1)assert(!clear(x,-c,'m'),'Open bulkhead at '+x)
for(const [id,target] of [['E1','e'],['E2','N'],['E3','m'],['E6','k']]){
 const [,x,y,yaw,,level]=views[shortcuts.indexOf(id)]
 for(const speed of [1,3,6]){
   const pos={x,y,level}
   for(let i=0;i<120&&pos.level!==target;i++)walk(pos,1,0,yaw,.1,speed)
   assert.equal(pos.level,target,id+' at '+speed)
   if(id==='E3')assert(-pos.y>c+run/2)
 }
}
console.log('Verified flush thresholds, opposed dining flights, F bulkhead and twelve approach walks')

// Shared-mesh draw batching assumes that the GLB contains one chair design.
// Verify each place faces its own table and rests on the curved deck.
const {readFileSync}=await import('node:fs')
const glb=readFileSync('dist/form/amidships.glb')
const {nodes}=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
const seats=nodes.filter(o=>o.name?.startsWith('DiningChair'))
assert.equal(new Set(seats.map(o=>o.mesh)).size,1)
const {rows,tables,seats:n,pitch}=q.passage.saloon
const positions=new Set()
for(const {translation:[x,h,s],rotation} of seats){
 const facing=Math.sign((rotation?.[1]??0)**2-.5)
 const centre=x+facing*.738
 assert(rows.some(r=>Math.abs(Math.abs(centre)-r)<.001))
 assert(tables.some(t=>Math.abs(Math.abs(s-c)-t)<n*pitch/2))
 assert(Math.abs(h-floor(x,-s,'m'))<.001)
 assert(!clear(x,-s,'m'))
 positions.add([x,s].join('/'))
}
assert.equal(positions.size,rows.length*tables.length*8*n)
assert.equal(positions.size,seats.length)
console.log('Checked',seats.length,'chair placements, orientations and floor heights')
