// Port working passage, E. Recompute the two local N–O registrations.
// Rows here are hand readings on the crops specified in study 542.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {floor} from './walk.js'
const {bulkheads:{N,O}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const near=(u,v,t=.001)=>assert(Math.abs(u-v)<t,[u,v,t])
near(O-N,54*.3048)
const raw=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
scene.updateMatrixWorld(true)
const shell=[]
scene.traverse(m=>{
 if(!m.isMesh||!(m.userData.name||m.name).startsWith('Hull_stations'))return
 m.material.side=DoubleSide
 m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
 m.raycast=acceleratedRaycast
 shell.push(m)
})
assert(shell.length)
function breadth(s,h){
 const hit=new Raycaster(new Vector3(-16,h,s),new Vector3(1,0,0),0,16).intersectObjects(shell,false)[0]
 assert(hit,[s,h])
 return -hit.point.x
}
const round=x=>+x.toFixed(3)
for(const s of [N,O]){
 const raised=breadth(s,floor(-3.8,-s,'E')+.25)
 let radius=raised
 for(let i=0;i<6;i++)radius=breadth(s,floor(-radius,-s,'E'))
 near(radius,breadth(s,floor(-radius,-s,'E')))
 console.log('E hull, station, deck edge and raised comparison',s,round(radius),round(raised))
}
for(const [title,o,n,rows,cols] of [
 ['Plate IV',1025,1664,[[N,579,409,468,87,1078],[O,586,438,491,145,1028]],
  [[1776,1810],[1090,1125],[1513,1536],[1269,1306],[1167,1306],[829,950],[2114,2222]]],
 ['Comparative E',662,1470,[[N,800,575,653,177,1430],[O,796,601,669,247,1361]],
  [[1610,1658],[754,790],[1278,1304],[974,1015],[837,1015],[418,565],[2049,2183]]]
]){
 const k=(O-N)/(n-o)
 const station=u=>O-(u-o)*k
 const [inside,outside]=title==='Plate IV'?[705,752.5]:[951,1014.5]
 const starboard=((inside+outside)/2-rows[0][1])*k
 // Separate, secondary E door cross-check. F has a similar port offset.
 near(starboard,12.25*.3048,.13)
 console.log(title,'N starboard centre and wall spacing',round(starboard),round((outside-inside)*k))
 for(const [s,c,a,b,p,t] of rows){
   const radius=c-(a+b)/2
   const low=(radius-10)*(O-N)/(n-o+10),high=(radius+10)*(O-N)/(n-o-10)
   const half=(t-p)*k/2
   const aligned=radius*k*breadth(s,floor(-3.8,-s,'E')+.25)/half
   const target=s===N?3.70:3.225
   assert(low<target&&target<high&&high<4.1)
   assert(Math.abs(c-(p+t)/2)*k<.18)
   console.log(title,s,'outer, inner, centre, span, low, high, half beam, scaled centre',
     [(c-a)*k,(c-b)*k,radius*k,(b-a)*k,low,high,half,aligned].map(round))
 }
 const [nBranch,oBranch,stair,turn,five,six,gangway]=cols.map(pair=>pair.map(station))
 near((stair[0]+stair[1])/2,181.42,.25)
 near(turn[1],five[1])
 near(six[1],195.912,.2)
 near(six[0],198.96,.2)
 near(gangway[0]-gangway[1],9*.3048,.05)
 assert(nBranch[0]<N-2&&oBranch[0]<O-1.5)
 console.log(title,'N, O branches, stair, turn, hatches 5, 6, gangway',
   [nBranch,oBranch,stair,turn,five,six,gangway].map(pair=>pair.map(round)))
}
