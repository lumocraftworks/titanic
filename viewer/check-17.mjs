import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {floor,nav,q} from './walk.js'
const meshes=new Map()
async function load(name){
 const data=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{if(o.isMesh){o.material.side=DoubleSide;meshes.set(o.userData.name,o)}})
}
await load('shell')
const minimum={}
for(const [id] of nav.boats){
 const key=String(id).padStart(typeof id==='number'?2:1,'0')
 const obj=meshes.get('shell.Boat.'+key+'.chalk')
 const v=obj.geometry.attributes.position
 const level=['A','B'].includes(id)?'F':'T'
 let low=Infinity
 for(let i=0;i<v.count;i++){
   const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(obj.matrixWorld)
   low=Math.min(low,p.y-floor(p.x,-p.z,level))
 }
 minimum[key]=+low.toFixed(3)
}
console.log('Hull clearances (m)',minimum)
let contact=0,ends=0
const deck=meshes.get('shell.deck')
for(const [id,x,s,L] of nav.boats){
 const folded=typeof id==='string',key=folded?id:String(id).padStart(2,'0')
 assert(minimum[key]>(folded?q.foldedBed[0]:.4),key)
 if(id<=2)continue
 const level=['A','B'].includes(id)?'F':'T'
 const cradle=meshes.get('shell.Cradle.'+key+'.deck')
 for(const j of [-1,1]){
   const u=s+j*L*(folded?q.foldedBed[1]:.27)
   const top=floor(x,-u,level)
   const ray=new Raycaster(new Vector3(x,top-.09,u),new Vector3(0,1,0),0,1)
   const surface=ray.intersectObject(deck).find(h=>Math.abs(h.point.y-top)<.01)
   const foot=ray.intersectObject(cradle)[0]
   assert(surface&&foot&&Math.abs(surface.point.y-foot.point.y)<.01,key)
   contact++
 }
}
const wall=meshes.get('shell.chalk')
for(const [a,b,widths] of [[48,59.75,{A:8.6,B:8.06,T:7.65}],[129,136.2,{A:9.05,B:7.35}]]){
 for(const [level,width] of Object.entries(widths)){
   for(const s of [a,b])for(const sign of [-1,1])for(const h of [.12,1.13,1.7,2.41]){
     const x=sign*((s===136.2&&level==='A'?q.smokeBase:width)-.42)
     const dir=s===a?-1:1
     const ray=new Raycaster(new Vector3(x,floor(x,-s,level)+h,s-dir*.22),new Vector3(0,0,dir),0,.19)
     assert(ray.intersectObject(wall).length,[s,x,h,level].join())
     ends++
   }
   if(a===129&&level==='B')continue
   for(const sign of [-1,1])for(const h of [1.12,1.68]){
     const s=a===48?58.23:132,x=sign*width
     const ray=new Raycaster(new Vector3(x-.25,floor(x,-s,level)+h,s),new Vector3(1,0,0),0,.5)
     assert(!ray.intersectObject(wall).length,'Door '+[x,s,h])
   }
 }
}
console.log(contact,'bearing checks and',ends,'wall probes passed. Side entrances open.')
