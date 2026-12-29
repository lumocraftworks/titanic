// Align the two fore hatches without translating a single production coordinate.
import assert from 'node:assert/strict'
import atlas from "../docs/spaces/manifest.json" with {type:"json"}
import {q,p,nav,clear,floor,walk,travelSpeed} from './walk.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
const meshes=[],box=new Box3(new Vector3(-12,-25,-10),new Vector3(12,3,19))
for(const part of ['shell','bow','fine-bow','well','fine-well']){
 const f=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!box.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const cast=(x,s,z,X,S,Z,l)=>new Raycaster(new Vector3(x,z,s),new Vector3(X,Z,S),0,l).intersectObjects(meshes,false)
const id=o=>o.object.userData.name||o.object.name

const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b,t])
const ft=.3048,inch=ft/12,mm=1e-3
const {bulkheads:h,links}=atlas
const link=n=>links.find(row=>row.id==='X'+n)
// Independent checks on the keel grid and the lower register.
const parts=[46,45,51,51,54,57,57,57,60,36,69,57,63,54,57,36]
assert.equal(parts.reduce((a,b)=>a+b),850)
const scale=850*ft/(12096-1566)
const breakCol=10538,FP=12096
const keel=x=>(breakCol-x)*scale
near(keel(FP),-38.33,.01)
const modelStart=h.C-(46+45+51)*ft
near(modelStart,-36.65)
near(h.D-h.C,51*ft)
near(h.C-h.B,51*ft)
near(h.B-h.A,45*ft)
// Independent of hatch positions, the stem at E falls on the FP.
near((12096.5-11529)*scale,46*ft,.08)
const regOffset=modelStart-keel(FP)
near(regOffset,1.68,.01)
const aCheck=[11529,10958,10327,9703].map((x,i)=>h['ABCD'[i]]-keel(x))
near(Math.min(...aCheck),1.42,.006)
near(Math.max(...aCheck),1.75,.006)
assert(regOffset>Math.min(...aCheck)&&regOffset<Math.max(...aCheck))
// Frame numbers from right to left. Never extend the 36-inch pitch ahead of 95F.
const frames=[101,95,92,88,83]
const stations=frames.map(f=>inch*(33*Math.min(6,101-f)+36*Math.max(0,95-f)))
const [u,v,a,b,back]=stations
const second=(u+v)/2,third=(a+b)/2
near(second,2.5146)
near(third,9.6012)
near(back-b,15*ft)
near(a-v,9*ft)
// Court profile and ruler readings use different rows in 14b. Read 3 and
// Read 7 are two views by the same draughtsman. Both scales are 12 px/ft.
near(third-second,23.25*ft)
const comparisons={}
for(const [label,s,cols] of [
 ['ruler',scale,[10533.5,10327,10213,10067.5,9883]],
 ['C profile',scale,[10537.5,10334,10211,10072.5,9888]],
 ['D profile',scale,[10535.5,10329,10209,10071,9888]],
 ['Read 3',inch,[1024,825,718,573,397]],
 ['Read 7',inch,[1165,966,859,714,534]]
]){
 const e=stations.map((t,i)=>(cols[0]-cols[i])*s-t)
 comparisons[label]=Math.max(...e.map(Math.abs))
 const profile=label.endsWith('profile')
 if(profile)near(e[2],.261,.004) // The No. 3 forward edge falls short on both sections.
 assert(e.every((v,i)=>profile&&i===2||Math.abs(v)<.12),[label,e])
}
near(v-u,p.hatches_y_width_length_height['C.No2'][2])
near(b-a,p.hatches_y_width_length_height['C.Bunker'][2])
const fromC=h.C-v
near(fromC,1.6024)
near(fromC+third,(q.cargo37[2][6]+q.cargo37[2][7])/2,.026)
// Registration alone leaves the fitted No. 2 lower centre over a metre forward.
const lower=q.cargo37.slice(1,3).map(row=>(row[6]+row[7])/2)
near(fromC+second-lower[0],1.427)
for(const [i,axis] of lower.entries()){
 const n=i+2
 near(link(120+n).points.at(-1)[1],axis)
 near(link(126+n).points[0][1],axis)
 near(link(120+n).points[0][1],q.hatchStations[n-1])
}
console.log('611 · comparison only',{stations,regOffset,aCheck,fromC,comparisons})
const hits=(x,s,k,height,d,length)=>cast(x,s,floor(x,-s,k)+height,0,d,0,length)
const face=(x,s,k,height,d,length,part)=>hits(x,s,k,height,d,length).find(h=>id(h)===part)?.point.z
const gate=face(-1.11,.5,'W',.45,-1,1.5,'shell.Hospital616.chalk')
near(gate,-33*inch+.045)
const fronts=[]
for(const deck of ['E','f','g'])for(const x of [-2.4,-1.1]){
 const end=face(x,.7,deck,1,-1,1,'shell.chalk')
 near(end,.152)
 fronts.push(end)
}
// Check the two broadside walls at the forward port service return.
const service=hits(-2.9,15.58,'E',1,1,.65).filter(h=>id(h)==='shell.chalk').map(h=>h.point.z)
const line=service.find(s=>s>16)
const endE=Math.min(...service),skin=Math.max(...service.filter(s=>s<16))-endE
near(line,16.063)
near(skin,.074)
near(endE,q.hatchStations[2]+21*ft)
const startBound=Math.max(gate,...fronts)
const endBound=line-skin-back
// Repeat with all other span errors unresolved. The minimum translation
// set by the forward return exceeds the maximum set by the service space.
assert(startBound>endBound)
near(startBound-endBound,.165)
// The longitudinal gap is narrower than the No. 3 opening. Sample the
// actual binary collision decision, independent of the nominal pads.
const current=q.hatchStations[2]+6*ft,delta=b-current
let trials=0,profiles=0
for(const sign of [-1,1]){
 const x=1.11*sign
 const wall=face(x,11.45,'W',.16,1,4,'shell.chalk')
 near(wall,15.19)
 const gear=face(x,11.45,'W',.16,1,1,'shell.Winch.'+(sign<0?1:2)+'.chalk')
 near(gear,11.815)
 const [,start,end]=nav.obstacles.find(([k,i,j,l,r])=>k==='W'&&l<x&&r>x&&i>11&&i<12)
 const intervals=[]
 for(let i=0;i<700;i++){
   const s=current+i*mm
   if(clear(x,-s,'W'))intervals.push(s)
 }
 const width=intervals.at(-1)-intervals[0]
 near(width,.1912,.002)
 near(delta-width,.110,.002)
 // Move the winch footprints aft together with No. 3 on paper. Preserve
 // both the current slot in front and the inspector's pads behind.
 assert(wall-end-delta>.93)
 assert(wall-end-delta-.47>.46)
 assert(wall-end-delta-startBound-.47>.30)
 for(let i=0;i<=70;i++){
   const a=sign*i*.05,s=11.48
   assert(clear(a,-s,'W'))
   const z=floor(a,-s,'W')
   assert(cast(a,s,z+.05,0,0,-1,.08).length)
   assert(!cast(a,s,z+.05,0,0,1,1.78).length)
   profiles++
 }
 for(const speed of [1,3,6]){
   const pos={x:-3.50*sign,y:-11.48,level:'W'}
   assert(!walk(pos,1,0,Math.PI/2*sign,7/travelSpeed(speed),speed))
   near(pos.x,3.5*sign)
   near(pos.y,-11.48)
   assert.equal(pos.level,'W')
   trials++
 }
 console.log('611 · No. 3 at winch',{x,width,delta,start,end,gear,wall})
}
console.log('611 · current C lane and empty common translation interval',{trials,profiles,startBound,endBound})
