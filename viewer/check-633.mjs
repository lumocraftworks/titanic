// Study 633. Stiffeners and crew clearance at the cargo face of C.
import assert from 'node:assert/strict'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {evidence} from './evidence.js'
import {q,clear,floor,zone,walk,travelSpeed,views,shortcuts,escapeAt,ladder} from './walk.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
const meshes=[],box=new Box3(new Vector3(-12,-25,-10),new Vector3(12,2,7))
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
const {B,C}=atlas.bulkheads,ft=.3048
const [,,,b,w,H,,,,r]=q.cargo37[1]
const near=(x,y,e=.001)=>assert(Math.abs(x-y)<e,JSON.stringify([x,y,e]))
const pitch=(29+7/8)*.0254
const z=q.levels.Cargo,top=q.levels.Motor,roof=z+q.crew37.height+.07
const beam='bow.Stay633.iron',knee='bow.Knee633.iron'
const fits=meshes.filter(m=>[beam,knee].includes(m.userData.name))
assert.equal(fits.length,2)
const high=s=>floor(r,-s,'g')-.18
for(const key of ['STAY633','CHANNEL633']){
 const [name,x,y,yaw,p,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k))
 for(const title of [name,zone(x,y,k)]){
   const note=evidence(title)
   for(const mark of ['wilding02.php','BOTInq19Wilding05.php'])
     assert(note.links.some(([url])=>url.includes(mark)),[title,mark])
 }
 const v=new Vector3(Math.sin(yaw),Math.tan(p),-Math.cos(yaw)).normalize()
 for(const h of [1.65,1.15]){
   const o=cast(x,-y,floor(x,y,k)+h,v.x,v.z,v.y,8)[0]
   assert.equal(id(o),key==='STAY633'&&h===1.65?knee:beam)
 }
}
// Plate V cuts. These indicate a discrepancy in the width of the
// protected passage. Do not silently widen a walking surface.
near(C-B,51*ft)
near(C-b,.0816)
const spans=[[345,449],[344,448.5],[343.5,448.5],[342.5,448],[341.5,447.5],[340,446]]
  .map(([p,s])=>(s-p)*(C-B)/(823-229))
for(const width of spans){
 near(width,9*ft,.04)
 assert(width>2*w+.05+1.1)
}
let arms=0,profiles=0,seats=0,stops=0
for(const sign of [-1,1])for(let i=0;i<=10;i++){
 const x=sign*(i+.5)*pitch
 for(const k of i>6?['Motor']:['Motor','Cargo']){
   const lower=k==='Cargo'
   const foot=lower?i?z:roof:top
   const cap=lower?z+H:high(b)
   const end=lower?'shell.Hold2.chalk':'shell.Motor601.chalk'
   for(const d of [.405,(cap-foot)/2,cap-foot-.405]){
     const y=foot+d
     const strikes=cast(x,b-.4,y,0,1,0,.46)
     const faces=strikes.filter(o=>id(o)===beam)
     assert.equal(faces.length,3)
     ;[.1524,.1404,.012].forEach((gap,j)=>near(b-faces[j].point.z,gap,.0001))
     assert(faces[0].face.normal.z<-.99)
     near(strikes.find(o=>id(o)===end)?.point.z,b)
     const web=cast(x-.1,b-.075,y,1,0,0,.2).filter(o=>id(o)===beam)
     assert.equal(web.length,2)
     near(web[0].point.x,x+.028)
     near(web[1].point.x,x+.038)
     profiles++
   }
   for(const dir of [-1,1]){
     const face=dir<0?foot:cap
     const angle=dir===1&&!lower?high(b-.3048)-high(b):0
     const hits=cast(x,b-.4,face+angle-dir*.032,0,1,0,.31)
     near(hits.find(o=>id(o)===knee)?.point.z,b-.3048)
     for(const gap of [.17,.205,.235,.27,.302]){
       const s=b-gap,datum=dir===1&&!lower?high(s):face
       const reach=cast(x+.018,s,datum-dir*.03,0,0,dir,.045)
       near(reach.find(o=>id(o)===knee)?.point.y,datum-dir*.012)
       near(reach.find(o=>id(o).startsWith('shell.'))?.point.y,datum)
       seats++
     }
     arms++
   }
   if(!lower||i){
     assert(!clear(x,-(b-.3048-.21+.001),k))
     if(clear(x,-(b-.54),k)){
       assert(clear(x,-(b-.3048-.21-.001),k))
       stops++
     }
   }
 }
}
assert.equal(arms,72)
assert(stops>=30)
console.log({spans,profiles,arms,seats,stops})
const isTank=o=>id(o)==='shell.Hold3.chalk'
let gap=0
for(const h of [.17,.8,1.6,2.75,3.37,4.3,4.81]){
 for(let i=-48;i<=48;i++){
   const x=i*.1
   const a=cast(x,b-.01,z+h,0,1,0,.11)
   if(Math.abs(x)<w&&h<q.crew37.height){
     assert(!a.some(o=>isTank(o)||id(o)==='shell.Hold2.chalk'))
   }else{
     near(a.find(o=>id(o)==='shell.Hold2.chalk')?.point.z,b)
     near(a.find(isTank)?.point.z,C)
     gap++
   }
 }
}
console.log({gap})
const nearC=meshes.map(m=>[m,m.matrixWorld.clone().invert(),new Box3().setFromObject(m)])
function body(x,s,h,parts=nearC){
 const b=new Box3(new Vector3(x-.21,h+.014,s-.21),new Vector3(x+.21,h+1.82,s+.21))
 for(const [m,inv,bb] of parts)if(bb.intersectsBox(b)){
   assert(!m.geometry.boundsTree.intersectsBox(b,inv),JSON.stringify([m.userData.name,x,s,h]))
 }
}
const structure=nearC.filter(([m])=>fits.includes(m))
let poses=0,trips=0,frames=0
for(const k of ['Motor','Cargo','Pipe']){
 for(let j=0;j<=32;j++){
   const s=5.89+.02*j
   for(let i=-390;i<=390;i++){
     const x=.02*i
     if(!clear(x,-s,k))continue
     body(x,s,floor(x,-s,k),structure)
     poses++
   }
 }
}
for(const [k,a,b,s] of [['Motor',-6.04,6.04,5.95],['Cargo',1.63,3.92,6.01],
        ['Cargo',-1.63,-3.92,6.01],['Pipe',5.2,8.6,null]]){
 for(const [start,end] of [[a,b],[b,a]])for(const speed of [1,3,6])for(const rate of [20,30,60]){
   const p={x:s?start:0,y:s?-s:-start,level:k}
   const duration=Math.abs(start-end)/travelSpeed(speed),steps=Math.ceil(rate*duration)
   const yaw=s?(end>start?Math.PI/2:-Math.PI/2):(end>start?Math.PI:0)
   for(let i=0;i<steps;i++){
     assert(!walk(p,1,0,yaw,duration/steps,speed))
     assert(clear(p.x,p.y,k)&&!ladder(p)&&!escapeAt(p)&&p.level===k)
     body(p.x,-p.y,q.levels[k])
     frames++
   }
   near(s?p.x:-p.y,end)
   trips++
 }
}
console.log({poses,trips,frames})
