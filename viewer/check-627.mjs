// Forward house station and forward-facing stateroom lights, C Deck.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,clear,q,nav,p,shortcuts,views} from './walk.js'
import {assets} from './sections.js'

const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b,t])
const ft=.3048,inch=.0254,face=15.24,feet=[7,14,28,35]
const mean=values=>values.reduce((a,b)=>a+b,0)/values.length
const sum=values=>values.reduce((a,b)=>a+b,0)
// Use the 21 consecutive marks per side in study 309. The front wall
// and the line beside the distance note are deliberately held out.
const estimates=[]
for(const [origin,hand,ink,wall,line] of [
 [2889,-1,[2049,1969,1905,1830,1736,1679,1593,1533,1457,1393,1309,1237,1164,1096,1013,946,871,797,724,656,577],2137,2187],
 [3060.5,1,[2018.5,1946.5,1875,1803.5,1713,1647,1569.5,1511.5,1430,1353.5,1279.5,1212,1129,1059.5,982.5,913,839,759.5,693.5,614.5,540.5],2112,2160]
]){
 const marks=hand<0?
 [1449.8,1485.8,1521.8,1557.9,1593.9,1629.9,1665.9,1701.9,1737.9,1773.9,1809.9,1845.9,1881.9,1917.9,1953.9,1989.9,2025.9,2061.9,2097.9,2133.85,2169.9]:
 [4499.3,4463.3,4427.3,4391.3,4355.3,4319.25,4283.25,4247.25,4211.3,4175.25,4139.25,4103.25,4067.25,4031.25,3995.25,3959.25,3923.25,3887.25,3851.25,3815.35,3779.25]
 const observations=marks.map((u,i)=>[ink[i],q.frameZero-hand*(u-origin)/19.685])
 function fit(rows){
  const x=mean(rows.map(([u])=>u)),y=mean(rows.map(([,v])=>v))
  const m=sum(rows.map(([u,v])=>(u-x)*(v-y)))/sum(rows.map(([u])=>(u-x)**2))
  return u=>y+m*(u-x)
 }
 const at=fit(observations)
 const residual=Math.sqrt(mean(observations.map(([x,y])=>(y-at(x))**2)))
 assert(residual<.14)
 near(at(wall),hand<0?16.639:16.677,.0006)
 near(at(line),hand<0?15.391:15.489,.0006)
 estimates.push(...observations.map((_,j)=>fit(observations.filter((_,i)=>i!==j))(wall)))
}
near(Math.min(...estimates),16.604,.001)
near(Math.max(...estimates),16.717,.001)
const proposed=q.frameZero-82.5*3*ft
near(proposed,16.622)
near(proposed-(12*36+6*33)*inch,.62)
near(180*ft-p.length-proposed,.142)
near(proposed+4*36*inch,20.2796)
near((10538-9888)*850*ft/(12096-1566),15.993,.002)
assert.equal(nav.cabinLights.filter(r=>r.s<proposed&&['C-7','C-8'].includes(r.room)).length,2)
// The passenger print confirms the order and spacings of the eight marks.
// Independent scale on the two enlargements through the centreline.
for(const [centre,marks] of [[303,[264,226,145,110]],[327,[407.5,497,672.5,750.5]]]){
 const offset=marks.map(t=>Math.abs(t-centre))
 const scale=sum(offset.map((v,i)=>v*feet[i]))/sum(feet.map(v=>v*v))
 offset.forEach((v,i)=>near(v*ft/scale,feet[i]*ft,.135))
}
for(const [i,ftOff] of feet.entries())for(const hand of [1,-1]){
 const col=(hand>0?[1135,967,631,463]:[1471,1639,1975,2143])[i]
 near((1303-col)*inch/2,hand*ftOff*ft)
}

const pane='shell.CabinFront627.pane'
const ledger=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n')
const boxes=[],shellOnly=process.argv.includes('--shell-only')
for(const name of shellOnly?['shell']:assets){
 const data=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
  if(!m.isMesh)return
  const b=new Box3().setFromObject(m)
  if(b.max.z<11||b.min.z>19||b.max.y< -3.6||b.min.y>.5)return
  m.material.side=DoubleSide
  if(m.geometry.attributes.position.count>3200){
   m.geometry.boundsTree??=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
  }
  boxes.push([m,b])
 })
}
let probes=0
function cast(origin,dir,l){
 const ray=new Raycaster(origin,dir.clone().normalize(),0,l)
 probes++
 return ray.intersectObjects(boxes.filter(([,b])=>ray.ray.intersectsBox(b)).map(([m])=>m),false)
}
function transparent(hits){
 assert(hits.length&&hits.every(h=>h.object.userData.name===pane&&h.object.material.transparent&&h.object.material.opacity<.2),hits.map(h=>h.object.userData.name))
 for(const h of hits)near(h.point.z,face)
}
function body(x,s,k){
 assert(clear(x,-s,k))
 for(let j=0;j<=12;j++){
  const X=x+(j?.21*Math.sin(j*Math.PI/6):0),S=s+(j?.21*Math.cos(j*Math.PI/6):0)
  const z=floor(X,-S,k)
  assert.equal(cast(new Vector3(X,z+.17,S),new Vector3(0,1,0),1.55).length,0)
  assert(cast(new Vector3(X,z+.12,S),new Vector3(0,-1,0),.15).length)
 }
}
const dims=i=>i===3?[12*inch,12*inch]:[17*inch,22*inch]
const walls=nav.obstacles.filter(([k,a,b,l,r])=>k==='C'&&Math.abs(a-15.19)<.001&&b<15.30&&l===-12.65&&r===12.65)
assert.equal(walls.length,1)
for(const [i,offset] of feet.entries())for(const hand of [1,-1]){
 const id=2*i+(hand>0?1:2)
 const x=hand*offset*ft,z=floor(x,-face,'C')+6*ft
 const [w,h]=dims(i)
 const [band,side,t,u,v,width,height,,mesh,status,count,study]=ledger[2069+id].split(',')
 assert.deepEqual([band,side,mesh,status,count,study],['C',hand>0?'starboard':'port',pane,'through','8','sprint627'])
 for(const [a,b] of [[t,face],[u,x],[v,z],[width,w],[height,h]])near(+a,b,.0006)
 const [,a,b,l,r]=nav.accommodation.find(row=>row[0]==='C-'+id)
 near(a,face)
 assert(l<x-w/2&&x+w/2<r&&b>16.78)
 assert(!clear(x,-face,'C'))
 for(const sign of [-1,1]){
  const dir=new Vector3(0,0,-sign)
  for(let j=0;j<24;j++){
   const angle=(j+.37)*Math.PI/12,c=Math.cos(angle),s=Math.sin(angle)
   const radius=Math.min(h/2,w/2/Math.abs(c))
   for(const fraction of [.45,.86]){
    const from=new Vector3(x+c*radius*fraction,z+s*radius*fraction,face+sign*.082)
    transparent(cast(from,dir,.164))
   }
   const edge=cast(new Vector3(x+c*radius*1.13,z+s*radius*1.13,face+sign*.082),dir,.164)
   assert(edge.length&&edge.every(t=>t.object.userData.name!==pane),[x,sign,j])
  }
  // Check an unbroken strip beside each window, including the former
  // overlap between two transverse boxes at the cabin boundary.
  for(const dx of [-.42,.42]){
   const raw=cast(new Vector3(x+dx,z,face+sign*.082),dir,.164).filter(h=>h.object.userData.name==='shell.chalk')
   assert.deepEqual([...new Set(raw.map(t=>Math.round(t.point.z*1000)))].sort(),[15190,15290])
  }
 }
 const X=hand*[1.55,4.75,7.93,10.89][i],S=16.78
 body(X,S,'C')
 for(const eye of [p.standing,p.seated]){
  const from=new Vector3(X,floor(X,-S,'C')+eye,S),delta=new Vector3(x,z,face).sub(from)
  transparent(cast(from,delta,delta.length()+.30))
 }
}
const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf('WELL627')]
assert.equal(k,'W')
body(x,-y,k)
const start=new Vector3(x,floor(x,y,k)+p.standing,-y)
const sight=cast(start,new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw)),3.50)
transparent(sight)
near(sight[0].point.x,7*ft,.002)
near(sight[0].point.y,floor(7*ft,-face,'C')+6*ft,.002)
console.log('C-1 to C-8, 83F trial',proposed,'m, 42 omissions',Math.min(...estimates),Math.max(...estimates),'m,',probes,'rays',shellOnly?'shell':'full')
