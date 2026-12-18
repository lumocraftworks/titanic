import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,q} from './walk.js'

const details=[]
for(const section of ['room-bridge-3','room-bridge-4','room-amidships-4']){
 const b=readFileSync('dist/form/'+section+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(!o.isMesh||!o.userData.name?.endsWith('278.deck'))return
  o.material.side=DoubleSide
  details.push(o)
 })
}
let probes=0
function probe(name,x,s,z,dir=[0,1,0]){
 const targets=details.filter(o=>o.userData.name.endsWith('.'+name+'278.deck'))
 const v=new Vector3(...dir)
 const ray=new Raycaster(new Vector3(x,z,s).addScaledVector(v,-.15),v,0,.30)
 assert(ray.intersectObjects(targets,false).length,[name,x,s,z])
 probes++
}
const [a,run,w,landing]=q.grand.forward,b=a+landing+run
for(const k of '12345')for(let j=-4;j<4;j++){
 if(k==='5'&&Math.abs(j+.5)<2)continue
 const x=(j+.5)*w/4
 for(const h of [.5,1.52])probe('LandingField',x,a+.056,floor(0,-a,k)+h,[0,0,1])
}
for(const [k,H] of [['T',2.15],['A',2.76],['B',2.64],['C',2.64],['d',3.09]])for(const side of [-1,1]){
 const x=side*(w+.19)
 for(const [r,h] of [[.17,.19],[.144,.83],[.141,H-.26]])
  probe('ReturnPost',x+side*r,b,floor(x,-b,k)+h,[1,0,0])
}
assert.equal(probes,102)
for(const x of [-1.14,-.38,.38,1.14])for(const z of [.48,1.56]){
 const ray=new Raycaster(new Vector3(x,floor(0,-a,'5')+z,a),new Vector3(0,0,1),0,.2)
 assert.equal(ray.intersectObjects(details,false).length,0)
}
console.log('72 forward fields, 30 capital and plinth returns, eight clock exclusions')

function lining(x,s,end=false){
 const dir=end?[0,0,-1]:[-Math.sign(x),0,0]
 for(const [u,h] of [[0,.736],[0,.363],[-.432,1.27],[.432,1.27],[.056,2.350]]){
   probe('ArchLining',x+dir[0]*.041+(end?u:0),s+dir[2]*.041+(end?0:u),floor(x,-s,'A')+h,dir)
 }
}
for(const x of [-8.536,8.536])for(const s of [57.28,59.10,62.75,64.60])lining(x,s)
for(const x of [-5.61,-4.10])lining(x,65.748,true)
assert.equal(probes,152)
console.log('50 inner lining and apron probes')
