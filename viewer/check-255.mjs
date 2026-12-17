import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {projected} from './check-251.mjs'
import {nav,floor,clear} from './walk.js'
import marks from '../exterior/ports255.json' with {type:'json'}

const windows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(x=>x.split(','))
assert.deepEqual(marks.map(([k,s])=>[k,s]),[[-1,62.85],[-1,120.35],[1,120.35],[1,156.05]])
let probes=0
for(const [k,s,z,d,band,,face,r,shift] of marks){
 const records=windows.filter(([b,,u,x,h,,,,type])=>b===band&&k===Math.sign(x)&&+u===s&&+h===z&&type==='shell.Lights.glass')
 assert.equal(records.length,1)
 const glass=Math.abs(records[0][3])
 const pt=(x,u,v)=>new Vector3(k*x,z+v,s+u)
 // Test the fitted leg along its axis and perpendicular to the outside
 // centre. A clear centre alone would miss a return cutting off one edge.
 const test=(a,b)=>{
   for(const hits of [projected(a,b),projected(b,a)]){
     assert(hits.some(h=>h.object.userData.name==='shell.Lights.glass')&&
       hits.every(h=>h.object.material.transparent),[s,k,a.toArray(),hits.map(h=>h.object.userData.name)])
     probes++
   }
 }
 test(pt(face-.025,0,0),pt(glass+.10,0,0))
 for(let j=0;j<24;j++){
   const a=j*Math.PI/12
   const mouth=(x,t)=>pt(x,shift+t*r*Math.cos(a),t*r*Math.sin(a))
   const edge=mouth(face-.025,.65)
   const pane=pt(glass,.65*r*Math.cos(a),.65*r*Math.sin(a))
   test(edge,pane.lerp(edge,-.08))
   const lip=projected(mouth(face-.022,1.06),mouth(face+.003,1.06))
   assert(lip.some(h=>h.object.userData.name?.endsWith('.Port244.F.buff')),[s,k,j,'lip'])
   const sides=projected(mouth(face-.018,1.18),mouth(face+.085,1.18))
     .filter(h=>h.object.userData.name==='shell.chalk').map(h=>k*h.point.x-face)
   assert(sides.some(t=>Math.abs(t)<.001)&&sides.some(t=>Math.abs(t-.074)<.001),[s,k,j,sides])
 }
}
// Check the physical partitions on both sides and keep every nearby leaf in place.
const rooms=nav.lowerRooms
for(const [id,axis,x,station,doorX] of [
 [227,120.15,-13.22,121.934,-11.71],[240,120.15,13.22,122.113,11.71],
 [256,62.695,-12.94,63.90,-7],[312,62.695,-11.68,59.76,-10.62],
 [255,62.695,-8.82,59.76,-8.30],[84,156.125,13.18,156.125,11.895]]){
 const [level,a,b]=rooms[id-1]
 assert(a===axis||b===axis)
 assert(nav.leaves.some(d=>d.level===level&&Math.abs(d.x-doorX)<.001&&Math.abs(d.s-station)<.001))
 for(const h of [.24,1,1.88]){
   const point=s=>new Vector3(x,floor(x,-axis,level)+h,axis+s)
   const offsets=projected(point(-.045),point(.045)).filter(h=>h.object.userData.name==='shell.chalk').map(h=>h.point.z-axis)
   for(const sign of [-1,1])assert(offsets.some(t=>Math.abs(t-sign*.037)<.001),[id,h,offsets])
 }
}
console.log(probes,'F Deck glass rays, 96 lip and wall pairs and six unchanged entrances passed')
// A clear local bore still needs a viable eye position. Check standing
// views from both engineering bays, the stewards' bay and the cross aisle.
for(const [level,x,s,glassX,target,z] of [
 ['l',-12,120.45,-14.05,120.35,-11.596],['l',12,120.45,14.05,120.35,-11.596],
 ['f',-12.6,62.984,-14.025,62.85,-11.15],['l',11.8,155.818,13.947,156.05,-11.387]
]){
 assert(clear(x,-s,level),[x,s])
 const eye=new Vector3(x,floor(x,-s,level)+1.65,s)
 const hits=projected(eye,new Vector3(glassX,z,target).lerp(eye,-.06))
 assert(hits.some(h=>h.object.userData.name==='shell.Lights.glass')&&
   hits.every(h=>h.object.material.transparent),[x,s,hits.map(h=>h.object.userData.name)])
}
console.log('All four standing eye rays reached clear glazing')
