import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {projected} from './check-251.mjs'
import {nav,q} from './walk.js'
import marks from '../exterior/ports264.json' with {type:'json'}

const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
assert.equal(marks.length,2)
let total=0,edges=0
for(const [k,s,z,d,band,,face,r,shift] of marks){
 const id=band==='F'?667:228
 const [b,,S,X,Z,,,D,mesh]=rows[id-1]
 assert.deepEqual([b,+S,Math.sign(X),+Z,+D,mesh],[band,s,k,z,d,'shell.Lights.glass'])
 const skin=Math.abs(+X)
 assert(z-d/2>q.water)
 const centre=s+shift
 const bath=band==='F'
 const station=bath?q.turkish.breaks[2]:11.66
 if(!bath)assert(nav.lowerRooms[246].includes(station))
 const thickness=bath?.090:.074
 const gap=Math.abs(centre-station)-thickness/2-1.14*r
 assert(gap>.006)
 // Since 322 this port is in the forward shampoo room, clear of the slab.
 if(bath)assert(face-.036>nav.leisureFit.find(([k,n])=>k==='Bath'&&n==='Shampoo slab')[2]+.44)
 const pos=(x,u=0,v=0)=>new Vector3(k*x,z+v,s+shift*(skin-x)/(skin-face+.008)+u)
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const a=pos(face-.035,i*r*.25,j*r*.25)
   const b=pos(skin+.095,i*r*.25,j*r*.25)
   for(const hits of [projected(a,b),projected(b,a)]){
     const names=hits.map(h=>h.object.userData.name??h.object.parent.userData.name)
     assert(names.includes('shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[id,i,j,names])
     total++
   }
 }
 for(let i=0;i<24;i++){
   const theta=i*Math.PI/12
   const point=(x,t)=>new Vector3(k*x,z+t*r*Math.sin(theta),centre+t*r*Math.cos(theta))
   const rim=projected(point(face-.035,1.06),point(face+.003,1.06))
   assert(rim.some(h=>h.object.userData.name?.endsWith('.Port244.'+band+'.buff')),[id,i])
   const wall=projected(point(face-.035,1.22),point(face+.10,1.22)).filter(h=>h.object.userData.name==='shell.chalk')
   assert(wall.some(h=>Math.abs(h.point.x*k-face)<.001)&&wall.some(h=>Math.abs(h.point.x*k-face-thickness)<.001),[id,i])
   edges++
 }
}
console.log(total,'two-way screened and berth-light samples and',edges,'collars and wall shoulders')

// Distinguish a geometrically open bore from an accessible sightline.
import {clear,floor,zone} from './walk.js'
for(const [x,s,level,height,yaw,pitch] of [
 [12.30,61.55774011,'Bath',1.65,1.26217283,.08569773],
 [10.55,61.52,'Bath',1.15,1.4550763324511973,.1664465976357197],
 [-9.135,11.96784247,'g',1.40,-1.37433871,-.02772741]
]){
 assert(clear(x,-s,level)&&zone(x,-s,level).includes(level==='g'?'Third-class':'Forward shampoo'))
 const eye=new Vector3(x,floor(x,-s,level)+height,s)
 const direction=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw))
 const hits=projected(eye,eye.clone().addScaledVector(direction,6))
 assert(hits.some(h=>h.object.userData.name==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[x,s,hits.map(h=>h.object.userData.name)])
}
console.log('Two shampoo-room eye heights and one intermediate berth height passed')
