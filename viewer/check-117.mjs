import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear} from './walk.js'

const parts=new Map()
for(const region of ['shell','room-bridge-3','room-amidships-5','room-after-8']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh||!(name==='shell.chalk'||name.includes('117.')||name.endsWith('.chalk')&&name.includes('.Cabin.')))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.set(name,o)
 })
}
const near=(a,b,d=.004)=>Math.abs(a-b)<d
for(const [room,d,X,S] of [['C-40',1,-10.2,54.98],['C-44',1,-10.2,58.4],['C-113',1,1.3,92.65],['C-120',-1,-1.3,93.9],['C-142',-1,-4.7,138]]){
 const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===room)
 const [,,x,s,w,h,side,axis]=nav.fit28.find(t=>t[0]===room&&t[1]==='Bed')
 assert(side===d&&!axis&&clear(X,-S,'C'),room)
 const region=s<65?'room-bridge-3':s<128?'room-amidships-5':'room-after-8'
 const wall=(d===1?l:r)+.05*d,head=s+d*h/2
 const hit=(part,u,t,z,dir)=>{
   const ray=new Raycaster(new Vector3(u,floor(u,-t,'C')+z,t),new Vector3(...dir),0,1)
   const point=ray.intersectObject(parts.get(part),false)[0]?.point
   assert(point,room+' '+part)
   return point
 }
 const bed=region+'.Cabin.'+Math.floor(s/8)+'.'+(x<0?'P':'S')+'.chalk'
 const top=t=>hit(bed,x,t,1,[0,-1,0]).y-floor(x,-t,'C')
 assert(top(head-d*.28)>.595&&top(s-d*(h/2-.28))<.57,room+' pillow')
 for(const [part,offset,z,depth] of [['Call117.chalk',.234,1.145,.044],['Lamp117.buff',.234,1.45,.203],['Basket117.buff',.59,1.12,.13]]){
   const t=head-d*offset
   assert(t>a&&t<b)
   const ray=n=>hit(n,x,t,z,[-d,0,0]).x
   assert(near(ray('shell.chalk'),wall))
   const front=ray(region+'.'+part)
   assert(near((front-wall)*d,depth)&&(front-x)*d<w/2,room+' '+part)
 }
}
console.log('Five inner cabins, ten pillow and foot probes, fifteen fixture and partition pairs')
