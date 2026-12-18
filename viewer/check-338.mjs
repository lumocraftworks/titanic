// Run after a Blender export. Also repeats the rejected section trials.
import assert from 'node:assert/strict'
import {Vector3,Raycaster} from 'three'
import {cast,hull,meshes,P,storeEnd} from './check-335.mjs'
import {q,nav,clear,walk,travelSpeed,guidance,views,shortcuts,zone,escapeAt,ladder} from './walk.js'
import {evidence} from './evidence.js'
const z=q.levels.AftStore
const eps=(x,y,t=.0001)=>assert(Math.abs(x-y)<t,[x,y])
const [,,,,,H,,,,,lane]=q.cargo37[5]
eps(storeEnd,210.11)
const [,x,y,yaw,,level]=views[shortcuts.indexOf('CARGO338')]
assert.equal(level,'AftStore')
assert(clear(x,y,level))
eps(yaw,Math.PI)
assert(guidance({x,y,level}).includes('No. 6 cargo end'))
assert.equal(evidence(zone(x,y,level)).links.length,3)
assert.equal(nav.frames204[5][2].length,22)
const name=o=>o.userData.name||o.name
const flat='shell.Hold6.deck',wall='shell.Hold6.chalk'
let joints=0,samples=0,walks=0
for(const sign of [-1,1]){
 for(const height of [.12,.6,1.15,1.65,2.45]){
   for(const step of [-1,1]){
     const point=ds=>new Vector3(sign*lane,z+height,storeEnd+ds)
     const hit=cast(point(-.34*step),point(.34*step)).find(o=>o.id===wall)
     assert(hit)
     eps(hit.p.z,storeEnd)
     joints++
   }
 }
 for(let n=0;n<40;n++){
   const s=storeEnd+(P-storeEnd)*(n+.5)/40
   for(const dx of [.15,.54,.75,.96,1.18]){
     const point=h=>new Vector3(sign*dx,z+h,s)
     const hits=cast(point(-.2),point(H+.2))
     const floor=hits.find(o=>o.id===flat)
     assert(floor&&!hits.some(o=>o.id===wall))
     eps(floor.p.y,z)
     assert(!clear(sign*dx,-s,level))
     samples++
   }
 }
 for(const dir of [-1,1])for(const pace of [1,3,6]){
   const a=207.8,b=storeEnd-.52
   const p={x:sign*lane,y:dir===1?-a:-b,level}
   assert(!escapeAt(p)&&!ladder(p))
   const duration=(b-a)/travelSpeed(pace)
   const n=Math.ceil(duration*60)
   for(let i=0;i<n;i++)walk(p,1,0,dir===1?Math.PI:0,duration/n,pace)
   eps(-p.y,dir===1?b:a,.001)
   assert.equal(p.level,level)
   walks++
 }
}
console.log(joints,'two-sided end rays,',samples,'closed flat probes,',walks,'approach and return trials')

// Recover both original triangles in each panel of the centre fairing.
// The chord AC, shared across the faces, need not lie in a ring plane.
const ring=(i,s,rx,rz)=>new Vector3(rx*Math.cos(i*Math.PI/16),q.keel+3.75+rz*Math.sin(i*Math.PI/16),s)
const panels=[]
for(let i=0;i<32;i++){
 const a=ring(i,207,.63,1.28),b=ring(i+1,207,.63,1.28)
 const c=ring(i+1,214,.85,1.10),d=ring(i,214,.85,1.10)
 panels.push([a,b,c],[c,d,a])
}
const red=meshes.find(o=>name(o)==='shell.red')
const skin=meshes.filter(o=>hull({id:name(o)}))
let min=Infinity,inside=0,retained=0
for(const [a,b,c] of panels){
 const normal=b.clone().sub(a).cross(c.clone().sub(a)).normalize()
 for(let j=0;j<56;j++)for(let k=0;k<6;k++){
   const p=a.clone().lerp(b,(k+.5)/6).lerp(c,(j+.5)/56)
   if(p.z<P){
     const sign=Math.sign(p.x)||1
     const hit=new Raycaster(new Vector3(sign*4,p.y,p.z),new Vector3(-sign,0,0),0,4)
       .intersectObjects(skin,false)[0]
     assert(hit)
     min=Math.min(min,Math.abs(hit.point.x)-Math.abs(p.x))
     inside++
   }else{
     const hit=new Raycaster(p.clone().addScaledVector(normal,-.04),normal,0,.08)
       .intersectObject(red,false)[0]
     assert(hit)
     eps(hit.distance,.04)
     retained++
   }
 }
}
assert(min>.030)
const pos=red.geometry.attributes.position
let start=Infinity
for(let i=0;i<pos.count;i++){
 const p=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(red.matrixWorld)
 if(Math.abs(p.x)<1&&p.z>=207&&p.z<=214)start=Math.min(start,p.z)
}
eps(start,P)
console.log(inside,'hidden sector probes, minimum inside hull',min,retained,'retained surface rays')
