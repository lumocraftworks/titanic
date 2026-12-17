// Probe the after landing panels, post shoulders, table rims and chair arms
// independently of the Blender assembly dimensions and local axis helpers.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,q} from './walk.js'

const details=[]
for(const section of ['room-bridge-3','room-amidships-4','room-after-8']){
 const b=readFileSync('dist/form/'+section+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(!o.isMesh||!o.userData.name?.endsWith('242.deck'))return
  o.material.side=DoubleSide
  details.push(o)
 })
}
let probes=0
function probe(name,x,s,z,dir=[0,1,0]){
 const targets=details.filter(o=>o.userData.name.endsWith('.'+name+'242.deck'))
 const v=new Vector3(...dir)
 const ray=new Raycaster(new Vector3(x,z,s).addScaledVector(v,-.04),v,0,.08)
 assert(ray.intersectObjects(targets,false).length,[name,x,s,z])
 probes++
}
const [a,run,w,landing]=q.grand.after,b=a+landing+run
for(const k of ['6','7'])for(let j=-4;j<4;j++){
 const x=(j+.5)*w/4
 for(const h of [.5,1.52])probe('LandingField',x,a+.056,floor(0,-a,k)+h,[0,0,1])
}
for(const k of ['A','B'])for(const side of [-1,1]){
 const x=side*(w+.19)
 for(const [r,h] of [[.17,.19],[.144,.83],[.141,(k==='A'?2.15:2.64)-.26]])
  probe('ReturnPost',x+side*r,b,floor(x,-b,k)+h,[1,0,0])
}
function setting(k,x,s,n){
 const r=n===4?.46:.28
 probe('TeaTable',x+.8*r,s,floor(x,-s,k)+.69)
 for(let j=0;j<n;j++){
  const angle=(1+2*j)*Math.PI/n,c=Math.cos(angle),t=Math.sin(angle)
  const X=x+(r+.215)*c,S=s-(r+.215)*t
  for(const hand of [-1,1])for(const u of [.145,.173]){
   const v=hand*(.2+.02*(.215-u)/.36)
   probe('CaneBinding',X+u*c-v*t,S-u*t-v*c,floor(X,-S,k)+.68)
  }
 }
}
for(const sign of [-1,1]){
 for(const s of [63.35,66,68.65,71.15])for(const x of [7.7,11.91])setting('d',sign*x,s,4)
 for(const s of [65.95,71.15])setting('d',sign*9.76,s,2)
}
for(const x of [7.97,11.7])setting('B',x,138.4,4)
console.log(probes,'after landing, post, reception table and arm binding checks')
