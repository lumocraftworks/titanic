import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,q,clear} from './walk.js'

const [,k,a,b,,H,u,v,,r,lane]=q.cargo37[4]
const walls=[],cold=[],steel=[],bank=[]
for(const key of ['shell','stern']){
 const bytes=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   const group=name==='shell.Hold5.chalk'?walls:name?.includes('.Cold208.')?cold:
     name==='stern.HoldFrame204.iron'?steel:name?.includes('.Brine165.')?bank:null
   if(!group)return
   o.material.side=DoubleSide
   group.push(o)
 })
}
for(const group of [cold,walls,steel,bank])assert(group.length)
let rays=0
function ray(mesh,x,s,h,X,S,Y){
 rays++
 const r=new Raycaster(new Vector3(x,h+q.levels[k],s),new Vector3(X,Y,S),0,14)
 const hit=r.intersectObjects(mesh,false)[0]
 assert(hit,[x,s,h,X,S,Y])
 return hit.distance
}
const eq=(d,e,msg)=>assert(Math.abs(d-e)<.001,[msg,d,e])
const frames=nav.frames204.find(([n])=>n===5)[2]
const cuts=[a+.2104,...frames,u,v,b-.081].sort((l,r)=>l-r)
let gap=Infinity
for(const sign of [-1,1]){
 for(let j=1;j<cuts.length;j++){
   const s=(cuts[j-1]+cuts[j])/2
   const width=ray(walls,0,s,.0002,sign,0,0)-.60
   for(const h of [.021,1.03,2.132]){
     eq(ray(cold,0,s,h,sign,0,0),width,[s,h,'inner'])
     eq(ray(cold,sign*(width+.02),s,h,sign,0,0),.1704,[s,h,'outer'])
   }
   eq(ray(cold,0,s,2.35/17,sign,0,0),width+.003,[s,'board joint'])
   assert(!clear(sign*(width-.10),-s,k))
   if(s>a+.42&&s<b-.45)assert(clear(sign<0&&s>=192.25?-1.32:sign*lane,-s,k))
 }
 for(const s of frames){
   const S=s+.032
   const steelEdge=ray(steel,0,S,.03,sign,0,0)
   const outer=ray(cold,0,S,.03,sign,0,0)+.1904
   gap=Math.min(gap,steelEdge-outer)
   assert(steelEdge>outer,[sign,s,steelEdge,outer])
 }
 // The new facing returns onto the existing, thinner brine backing at O.
 eq(ray(cold,sign*4.68,b-1,1,0,1,0),.919,'aft wing')
 eq(ray(bank,1.54+sign*2.87,b-1,1,0,1,0),.919,'backing')
 eq(ray(cold,sign*lane,a+1,1,0,-1,0),.7896,'forward')
 for(const s of [a+.54,b-.54])assert(clear(sign<0&&s>=192.25?-1.32:sign*lane,-s,k))
 assert(!clear(sign*lane,-a-.38,k))
 assert(!clear(sign*4.1,-b+.26,k))
 const mid=(u+v)/2
 eq(ray(cold,0,mid,2.24,sign,0,0),r-.0405,'side reveal')
 eq(ray(cold,0,mid,2.24,0,sign,0),(v-u)/2-.045,'end reveal')
 for(const s of [u-.03,mid,v+.03]){
   for(const x of [lane,r+.03]){
     const top=s===mid&&x===lane?H-.30:2.155
     eq(ray(cold,sign*x,s,1.7,0,0,1),top-1.7,'recess')
   }
 }
 eq(ray(cold,sign<0?-1.32:sign*lane,b-.25,1.7,0,0,1),.65,'raised soffit')
 eq(ray(cold,sign<0?-1.32:sign*lane,b-.25,2.24,0,-1,0),.21,'soffit return')
}
assert(clear(-1.8,-185.6,k))
console.log(rays,'cold hold probes, minimum sampled air gap to channel flange',Math.round(1000*gap),'mm')
