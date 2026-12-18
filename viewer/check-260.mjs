import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {projected} from './check-251.mjs'
import {nav,q} from './walk.js'
import marks from '../exterior/ports260.json' with {type:'json'}

const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
assert.equal(marks.length,3)
let total=0,edges=0
for(const [k,s,z,d,band,,face,r,shift] of marks){
 const id=band==='F'?247:k<0?1855:1856
 const [b,,S,X,Z,,,D,mesh]=rows[id-1]
 assert.deepEqual([b,+S,Math.sign(X),+Z,+D,mesh],[band,s,k,z,d,'shell.Lights.glass'])
 const skin=Math.abs(+X)
 assert(z-d/2>q.water)
 const centre=s+shift
 const room=nav.lowerRooms[(band==='F'?186:k<0?192:202)-1]
 const station=band==='F'?15.24:183.47
 assert(room.includes(station))
 const gap=Math.abs(centre-station)-.037-1.14*r
 assert(gap>.006)
 const pos=(x,u=0,v=0)=>new Vector3(k*x,z+v,s+shift*(skin-x)/(skin-face+.008)+u)
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const a=pos(face-.045,i*r*.25,j*r*.25)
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
   assert(wall.some(h=>Math.abs(h.point.x*k-face)<.001)&&wall.some(h=>Math.abs(h.point.x*k-face-.074)<.001),[id,i])
   edges++
 }
}
console.log(total,'two-way berth-light samples and',edges,'collars and wall shoulders')
// Verify a usable direction from a clear standing point, separately from
// the local aperture. On G the berth rail leaves only a sliver of sky.
import {clear,floor,zone} from './walk.js'
for(const [x,s,level,yaw,pitch] of [
 [-8.30,15.71973,'f',-1.4485,-.07233],
 ...[-1,1].map(k=>[k*8.1,183.0443087,'n',k*1.71443054,-.09954423])
]){
 assert(clear(x,-s,level)&&zone(x,-s,level).includes('Third-class'))
 const eye=new Vector3(x,floor(x,-s,level)+1.65,s)
 const direction=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw))
 const hits=projected(eye,eye.clone().addScaledVector(direction,4))
 assert(hits.some(h=>h.object.userData.name==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[x,s,hits.map(h=>h.object.userData.name)])
}
console.log('Three oblique standing paths to glazing passed')
