// Forward shoulder comparison. Read only. See sprint554.md for crops and limits.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q,floor} from './walk.js'
const data=file=>JSON.parse(readFileSync(file))
const {bulkheads:{N,O,D,E},spaces}=data('docs/spaces/manifest.json')
const ft=.3048,low=32.25*ft,load=q.water-q.keel
const AP=q.frameZero+(6121-1029)*850*ft/(11229-1029)
const station=i=>AP-(i-1)*850*ft/24
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const show=xs=>xs.map(x=>+x.toFixed(3))
near(q.beam,92*ft)
near(load,(34+7/12)*ft)
near(O-N,54*ft)
near(E-D,54*ft)
const raw=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
scene.updateMatrixWorld(true)
const sides=[]
scene.traverse(o=>{
 if(!o.isMesh)return
 const name=o.userData.name||o.name
 if(!name.startsWith('Hull_stations')&&!['shell.hull','shell.UpperSide.hull','shell.UpperSide.chalk'].includes(name))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
 o.raycast=acceleratedRaycast
 sides.push(o)
})
function width(s,h,sign=-1){
 const ray=new Raycaster(new Vector3(sign*16,h+q.keel,s),new Vector3(-sign,0,0),0,16)
 const hit=ray.intersectObjects(sides,false)[0]
 assert(hit,['Unresolved shell ray',s,h,sign])
 return sign*hit.point.x
}
function edge(s,k){
 let x=10
 const height=()=>floor(-x,-s,k)-q.keel
 for(let i=0;i<6;i++)x=width(s,height())
 near(x,width(s,height()))
 near(x,width(s,height(),1),.01)
 return [x,height()]
}
// 1911 Plates IV and V. Column origin 6850. V uses its own local D–E
// divisions. The three rows on IV borrow the 542 local N–O pitch.
const plate=[
 // deck, floor key, pitch px per 54 ft, column anchor, s anchor,
 // width near midships in px, [column, port, starboard] at 18 and 19
 ['C','W',639,2349,0,1082.5,[878,107,1175.5],[1297,117,1162]],
 ['D','d',639,2236,2.69,1082,[870,43,1100.5],[1289,55,1085.5]],
 ['E','E',639,2082,2.69,1071.5,[716,22.5,1065.5],[1135,36,1054]],
 ['F','f',645.5,641,E,1090,[671,79,1127.5],[1094,93,1102.5]],
 ['G','g',637,641,E,1087,[670,57.5,1099.5],[1088,80,1068]]
]
// Halpern, Appendix B, p. 10, forward crop of study 548.
// Compare the heights of D through G, not just the one blue waterline.
// The G ordinate is a level through the wings of No. 6, not a walk.
const sections=[
 [[341,972],[525,975],[707,972],[841,967]],
 [[312,949],[496,942.5],[668,929.5],[822,915.5]]
]
const half=u=>(u-26)*46*ft/(985-26)
const pitch=22.08461/.9144
const previous=width(station(17),low)
console.log('Section 17 half breadth at 32 ft 3 in',show([previous]))
for(const [j,i] of [18,19].entries()){
 const s=station(i),slices=[],prints=[],beamScale=[]
 console.log('Section',i,'at',+s.toFixed(4),'height, shell, plate local, plate by beam, body figure')
 for(const [n,[deck,k,px,origin,base,full,...readings]] of plate.entries()){
   const [x,h]=edge(s,k)
   const [column,p,t]=readings[j]
   near(column,origin+(base-s)*px/(E-D),.6)
   const local=(t-p)*(E-D)/(2*px),scaled=(t-p)*q.beam/(2*full)
   const row=[h,x,local,scaled]
   if(n){
     const [v,u]=sections[j][n-1]
     near(v,1513-h*659/low,.6)
     row.push(half(u))
   }
   console.log(deck,show(row))
   slices.push(x)
   prints.push(local)
   beamScale.push(scaled)
 }
 // Apply the independent D frame registration from study 270 and
 // the F and G bulkhead spacings on the related Swiss plates.
 const swiss=[
   [3405.69+(q.frameZero-s)*pitch,1/pitch,[4714,148,801],[4975,157,794.5]],
   [4666+(E-s)*403.5/(E-D),(E-D)/403.5,[4684,68.5,711],[4949,83.5,700.5]],
   [4641+(E-s)*405/(E-D),(E-D)/405,[4660,78.5,744.5],[4925,99.5,724]]
 ].map(([expected,k,...cells])=>{
   const [x,l,r]=cells[j]
   near(x,expected,.6)
   return (r-l)*k/2
 })
 console.log('Swiss D, F, G',show(swiss))
 const [c,d,e,f,g]=slices
 assert(c>d&&d>e&&e>f&&f>g)
 assert(prints[0]<c&&beamScale[0]<c&&prints[4]>g&&beamScale[4]>g&&swiss[2]>g)
 assert(swiss[2]>swiss[1])
 if(i===18)assert(prints[4]>prints[3]&&beamScale[4]<beamScale[3])
 const target=half([967,910][j]),delta=target-width(s,low)
 const pixel=half(27),shifts=[-.5,0,.5].map(ds=>width(s+ds,low))
 console.log('Lower figure less shell, range at ±10 px and ±0.5 m',
   show([target-10*pixel-Math.max(...shifts),target+10*pixel-Math.min(...shifts)]))
 assert(target-10*pixel>Math.max(...shifts))
 const fade=h=>width(s,h)+delta*Math.max(0,Math.min(1,(19.1-h)/(19.1-load)))
 const a=fade(14.63),b=fade(17.25)
 console.log('Lower figure and change, G past F, D past C, fade at 14.63 and 17.25',
   show([target,delta,g+delta-f,d+delta-c,a,b]))
 assert(g+delta>f&&d+delta>c&&a>b,'Reassess the forward correction trials')
 if(i===18)assert(target>previous,'Recheck longitudinal fairness')
 for(const id of ['G016','G017','G018']){
   const {box:[u,v]}=spaces.find(o=>o.id===id)
   assert(u<s&&s<v)
 }
}
const ports=data('exterior/ports244.json').filter(([,s])=>s>station(20)&&s<station(17))
console.log('D–G marks between sections 17 and 20 by deck and side, port first')
for(const deck of 'DEFG'){
 const counts=[-1,1].map(sign=>ports.filter(([hand,,,,band])=>band===deck&&hand===sign).length)
 console.log(deck,counts)
}
