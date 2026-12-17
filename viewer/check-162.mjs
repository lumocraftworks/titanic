import {inspectBank} from './bank116.mjs'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {readFileSync} from 'node:fs'

await inspectBank('g',[180,181,232,245],['well','bridge'])
const parts=new Map()
for(const region of ['well','bridge']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(o.isMesh&&/\.(Sorting|BagStand)162\./.test(o.userData.name)){
     parts.set(o.userData.name,o)
     o.material.side=DoubleSide
   }
 })
}
assert.equal(nav.post162.length,2)
for(const [k,x,s,w,h,name] of nav.post162){
 assert(!clear(x,-s,k))
 const table=name==='Sorting'
 const iron=parts.get((table?'bridge.Sorting':'well.BagStand')+'162.iron')
 for(const u of table?[-.34,.34]:[-.27,.27]){
   for(const v of table?[-1.33,0,1.33]:[-.86,.86]){
     const X=x+(table?v:u),S=s+(table?u:v),H=floor(X,-S,k)
     const hits=new Raycaster(new Vector3(X,H-.03,S),new Vector3(0,1,0),0,.04).intersectObject(iron,false)
     assert(hits.length&&Math.abs(hits[0].point.y-H)<.003,[name,X,S,H,hits[0]?.point.y])
   }
 }
}
const cabinet=parts.get('bridge.Sorting162.deck')
for(let i=0;i<12;i++)for(let j=0;j<5;j++){
 const h=floor(8.61,-17.22,'g')+1.028+j*.174
 const ray=new Raycaster(new Vector3(8.61+(i-5.5)*.231,h,18),new Vector3(0,0,-1))
 const stop=ray.intersectObject(cabinet,false)[0]
 assert(Math.abs(stop.point.z-16.849)<.001)
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
try{
 for(const [x,s,start,end] of [[6.59,20,5.93,8.52],[5.41,12.7,4.11,6.68],[-4.53,8.555,-3.91,-6.84],[4.53,9.085,3.91,6.84]]){
   const d=doors.leaves.find(d=>d.level==='g'&&Math.hypot(d.x-x,d.s-s)<.001)
   assert(d)
   for(const speed of [1,3,6]){
     const p={x:start,y:-s,level:'g'}
     for(const dest of [end,start]){
       const eye={x:p.x,y:floor(p.x,p.y,p.level)+1.55,z:s}
       const dir=Math.sign(dest-p.x)
       assert(!clear(x,-s,'g')&&doors.set(d,true,eye))
       doors.advance(1)
       const dt=Math.abs(dest-p.x)/travelSpeed(speed),n=Math.ceil(dt*60)
       for(let j=0;j<n;j++)walk(p,1,0,dir*Math.PI/2,dt/n,speed)
       assert(p.level==='g'&&Math.hypot(p.x-dest,p.y+s)<.001,JSON.stringify([x,s,p,dest]))
       doors.set(d,false)
       doors.advance(1)
     }
   }
 }
}finally{useDoorCollision(null)}
console.log('60 sorting cells, 10 frame feet and 12 sea post and baggage returns passed')
