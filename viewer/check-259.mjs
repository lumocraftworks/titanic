import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,name,rows} from './check-250.mjs'
import {nav,floor,clear} from './walk.js'
import marks from '../exterior/ports259.json' with {type:'json'}

// Signed distance along the ship to the nearest transverse partition face.
const returns=new Map([[296,-1.363],[436,.363],[696,-.073],[1177,-.163],[1186,.063],[1399,-.163]])
let count=0,margin=Infinity
for(const [hand,s,z,d,deck,tag,f,r,shift] of marks){
 const id=1+rows.findIndex(([b,,u,x,h,,,diameter,mesh])=>b===deck&&+u===s&&Math.sign(x)===hand&&+h===z&&+diameter===d&&mesh==='shell.Lights.glass')
 assert(returns.has(id)&&tag==='lined259'&&deck==='E',id)
 const nearest=returns.get(id)
 returns.delete(id)
 const skin=Math.abs(+rows[id-1][3])
 const point=(x,u,v=0)=>new Vector3(hand*x,z+v,s+u)
 const test=(a,b)=>{
   for(const hits of [cast(a,b),cast(b,a)]){
     assert(hits.some(h=>name(h)==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[id,hits.map(name)])
     count++
   }
 }
 test(point(f-.025,0),point(skin+.16,0))
 for(const v of [-r,0,r]){
   const wall=cast(point(f-.014,shift,v),point(f-.014,shift+Math.sign(nearest)*Math.max(.35,Math.abs(nearest)+.02),v)).find(h=>name(h)==='shell.chalk')
   assert(wall&&Math.abs(wall.point.z-s-nearest)<.001,[id,'wall',v,wall?.point.z])
   margin=Math.min(margin,wall.distance-1.14*r)
 }
 for(let j=0;j<24;j++){
   const theta=j*Math.PI/12
   const at=(x,t)=>point(x,shift*(skin-x)/(skin-f+.008)+t*r*Math.cos(theta),t*r*Math.sin(theta))
   test(at(f-.025,.66),at(skin+.10,.66))
   const lip=cast(at(f-.016,1.07),at(f+.002,1.07))
   assert(lip.some(h=>name(h).endsWith('.Port244.E.buff')),[id,j,'lip'])
 }
}
assert.equal(returns.size,0)
assert(margin>.006)
// Existing door centres and washstands remain fixed. Berths follow the
// changed room ends so the opening need not pass through a partition.
for(const [id,station,basin,axis,dir] of [
 [146,100.956,100.59,102.80,-1],[147,104.948,104.948,102.80,1],
 [152,124.72125,124.39,126.55,-1],[153,128.90375,129.16,126.55,1]
]){
 const [level,a,b,l,r]=nav.lowerRooms[id-1]
 assert.equal(dir<0?b:a,axis)
 assert(nav.leaves.some(d=>d.level===level&&Math.abs(d.x-l)<.001&&Math.abs(d.s-station)<.001),id)
 const fittings=nav.fittings63.filter(([k,x,s])=>k===level&&l<x&&x<r&&a<s&&s<b)
 assert(fittings.some(([,,s,,,kind])=>kind==='wash'&&Math.abs(s-basin)<.001),id)
 assert(fittings.some(([,,s,,,kind])=>kind==='bunk'&&Math.abs(s-axis-.364*dir)<.001),id)
}
console.log(count,'E rays, 144 lip tests, four retained doors and washstands, minimum wall clearance',Math.round(margin*1000),'mm')
// A visitor may have to look across a berth from farther inboard.
// Keep the start inside the correct fitted room and the ray on its glass.
for(const [id,room,x,s] of [
 [296,323,10.90,21.70],[436,null,10.913,36.35],[696,139,11.913,63.944],
 [1177,147,9.463,103.735],[1186,103,-12.063,103.664],[1399,153,9.463,126.855]
]){
 const [k,a,b,l,r]=room?nav.lowerRooms[room-1]:['E',35.987,36.713,7.52,12.313]
 assert(k==='E'&&x>l&&x<r&&s>a&&s<b&&clear(x,-s,k),id)
 const [,,S,X,Z]=rows[id-1]
 const eye=new Vector3(x,floor(x,-s,k)+1.65,s)
 const hits=cast(eye,new Vector3(+X,+Z,+S).lerp(eye,-.04))
 assert(hits.some(h=>name(h)==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[id,hits.map(name)])
}
console.log('All six E Deck standing rays clear the regional furnishings')
