import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,q,clear,floor} from './walk.js'
const data=readFileSync('dist/form/amidships.glb')
const {nodes}=JSON.parse(data.toString('utf8',20,20+data.readUInt32LE(12)))
const seats=nodes.filter(o=>o.name.startsWith('DiningSeat.'))
const byName=new Map(seats.map(o=>[o.name,o]))
assert.equal(nav.dining25.length,113)
assert.equal(seats.length,532)
assert.equal(new Set(seats.map(o=>o.mesh)).size,1)
const all=[]
for(const [id,x,s,kind,w,l,places] of nav.dining25){
 for(const [i,[dx,ds,theta]] of places.entries()){
   const key='DiningSeat.'+id+'.'+(i+1)
   const {translation:[u,h,v],rotation:r=[0,0,0,1]}=byName.get(key)
   assert(Math.hypot(u-x-dx,v-s-ds,h-floor(u,-v,'d'))<.001,key)
   assert(Math.cos(theta-2*Math.atan2(r[1],r[3]))>.99999,key)
   assert(!clear(u,-v,'d'),key)
   assert(Math.abs(u)<q.passenger.dining[2]-.3)
   // Oriented 439 x 427 mm seat pans. Test all four separating axes.
   const forward=[Math.cos(theta),-Math.sin(theta)]
   const axes=[forward,[-forward[1],forward[0]]]
   const span=([a,b],[c,d])=>.2135*Math.abs(a*c+b*d)+.2195*Math.abs(a*d-b*c)
   for(const other of all){
     const X=u-other.u,Y=v-other.v
     if(X*X+Y*Y>.4)continue
     assert([...axes,...other.axes].some(t=>Math.abs(t[0]*X+t[1]*Y)>=span(t,forward)+span(t,other.axes[0])),key+' / '+other.key)
   }
   all.push({key,u,v,axes})
 }
}
for(let s=73.4;s<107.4;s+=.05)for(const hand of [-1,1])assert(clear((s>105?q.galley.saloonDoor:5)*hand,-s,'d'),s)
for(const s of [100,105,110,114])assert(!clear(0,-s,'d'))
console.log('113 groups, 532 exported positions and seat pans, both dining aisles and closed No. 3 casing passed')
