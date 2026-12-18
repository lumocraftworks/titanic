import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,name,rows} from './check-250.mjs'
import {nav,floor,clear} from './walk.js'
import {inspectBank} from './bank116.mjs'
import marks from '../exterior/ports263.json' with {type:'json'}

const sites=new Map([
 [125.85, [1388,110,125.748,125.822,-12.20,126.10438]],
 [146.85, [1571,113,146.603,146.757,-11.20,147.175]]
])
const firstWall=(a,b)=>cast(a,b).find(h=>name(h)==='shell.chalk')
let count=0,margin=Infinity
for(const [hand,s,z,d,deck,tag,f,r,shift] of marks){
 const [id,room,fore,aft,x,station]=sites.get(s)
 sites.delete(s)
 const [band,side,S,X,Z,,,D,mesh]=rows[id-1]
 assert.deepEqual([band,side,+S,+Z,+D,mesh,hand,tag],['E','port',s,z,d,'shell.Lights.glass',-1,'lined263'])
 const skin=Math.abs(+X)
 const point=(l,u,v=0)=>new Vector3(-l,z+v,s+u)
 const test=(a,b)=>{
   for(const hits of [cast(a,b),cast(b,a)]){
     assert(hits.some(h=>name(h)==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[id,a.toArray(),hits.map(name)])
     count++
   }
 }
 test(point(f-.025,0),point(skin+.16,0))
 for(const v of [-r,0,r]){
   const a=point(f-.014,shift,v),b=point(f-.014,-.40,v)
   const rear=firstWall(a,b),front=firstWall(b,a)
   assert(Math.abs(rear?.point.z-aft)<.001&&Math.abs(front?.point.z-fore)<.001,[id,v,rear?.point.z,front?.point.z])
   margin=Math.min(margin,rear.distance-1.14*r)
 }
 for(let j=0;j<24;j++){
   const theta=j*Math.PI/12
   const at=(l,t)=>point(l,shift*(skin-l)/(skin-f+.008)+t*r*Math.cos(theta),t*r*Math.sin(theta))
   test(at(f-.025,.66),at(skin+.10,.66))
   const lip=cast(at(f-.016,1.07),at(f+.002,1.07))
   assert(lip.some(h=>name(h).endsWith('.Port244.E.buff')),[id,j,'lip'])
 }
 const [k,a,b,l,right]=nav.lowerRooms[room-1]
 assert(k===deck&&x>l&&x<right&&station>a&&station<b&&clear(x,-station,k),room)
 const eye=new Vector3(x,floor(x,-station,k)+1.65,station)
 test(eye,new Vector3(+X,+Z,+S).lerp(eye,-.04))
}
assert.equal(sites.size,0)
assert(margin>.006)
// The passage widens toward the centreline at the jog. Its outboard
// lining must still separate the passage from the paired ends.
for(const [s,right] of [[146.5,-7.2856],[147.25,-4.5256]]){
 const at=x=>new Vector3(x,floor(-8.54,-s,'E')+1.5,s)
 for(const [x,face] of [[-10,-9.7944],[-4,right]]){
   const wall=firstWall(at(-8.54),at(x))
   assert(Math.abs(wall?.point.x-face)<.001,[s,x,face,wall?.point.x])
 }
}
for(const s of [124.1975,127.3725,132.49,143.395,148.895]){
 assert(nav.leaves.some(d=>d.level==='E'&&Math.abs(d.x+9.8354)<.001&&Math.abs(d.s-s)<.001),s)
}
console.log(count,'E through rays including both eyes, 48 lips, five doors, passage jog and minimum wall clearance',Math.round(margin*1000),'mm')
await inspectBank('E',[109,110,112,113],['amidships','after'])
