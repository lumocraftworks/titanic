import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import assert from 'node:assert/strict'
import {clear,walk,floor,nav,shortcuts,views as starts,p,travelSpeed} from './walk.js'
const objects=[],bounds=new Box3(new Vector3(-4,-24,-17),new Vector3(4,.1,-9))
const regions=process.argv.includes('--shell-only')?['shell']:['shell','bow','fine-bow','well','fine-well']
for(const stem of regions){
 const buf=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.raycast=acceleratedRaycast
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   objects.push(o)
 })
}
const S=-13.75,W=2.1336,R=1.8288
const g=(x,s)=>floor(x,-s,'g')
const c=(x,s)=>floor(x,-s,'L')
// Trace through the actual GLB triangles, including low-detail shell views.
assert(nav.obstacles.some(([k,a,b,l,r])=>k==='L'&&a===-15.625&&b===-11.85&&l===-2.18&&r===2.18))
function first(x,s,y,u,t,z){
 const a=new Vector3(x,y,s),b=new Vector3(u,z,t).sub(a)
 const hits=new Raycaster(a,b.clone().normalize(),0,b.length()+.01).intersectObjects(objects,false)
 return hits[0]
}
let holes=0,bars=0,blocked=0,trips=0,walls=0
const down=(x,s,dy=.5)=>first(x,s,c(x,s)+dy,x,s,g(x,s)-.02)
for(let i=0;i<24;i++)for(let j=0;j<30;j++){
 const x=W*((2*i+1)/24-1),s=S+R*((2*j+1)/30-1)
 const report=down(x,s)
 assert(report&&Math.abs(report.point.y-g(x,s)-.26)<.045,JSON.stringify({x,s,h:report?.point.y,name:report?.object.userData.name}))
 holes++
 for(const [u,t,h] of [[x,s+R/30,.23],[x+W/24,s,.192]]){
   if(u>W-.001||t>S+R-.001)continue
   const bar=down(u,t)
   assert(bar&&Math.abs(bar.point.y-c(u,t)-h)<.05,JSON.stringify({u,t,h,p:bar?.point}))
   bars++
 }
 for(const k of ['L','U','E','f','g']){
   assert(!clear(x,-s,k),JSON.stringify({x,s,k}))
   blocked++
 }
}
for(const h of [-2.7,-4.1,-5.9,-8.5,-10.7,-12.2]){
 for(const [x,s] of [[W,S],[-W,S],[0,S-R],[0,S+R]]){
   const hit=first(0,S,h,x,s,h)
   assert(hit&&Math.hypot(hit.point.x-x,hit.point.z-s)<.01,JSON.stringify({h,x,s,p:hit?.point}))
   walls++
 }
}
for(const [x,s] of [[2.4,S],[-2.4,S],[0,-15.86]]){
 const h=c(x,s)
 assert(clear(x,-s,'L'))
 const hit=first(x,s,h+1.8,x,s,h-.04)
 assert(hit&&Math.abs(hit.point.y-h)<.015)
}
const views=[]
let cameraRays=0,passages=0
for(const sign of [-1,1]){
 const key=sign<0?'GRATE528P':'GRATE528S'
 const [,x,y,yaw,pitch,level]=starts[shortcuts.indexOf(key)]
 assert.equal(level,'L')
 assert.equal(x,sign*2.41)
 assert.equal(y,-S)
 // Confirm the actual focus of both cameras and modest aim changes.
 // Aiming straight across the shaft would centre the view on a crossbar.
 for(const eye of [p.seated,p.standing])for(const da of [-.015,0,.015])for(const dh of [-.015,0,.015]){
   const start=c(x,S)+eye,d=-12.3/Math.tan(pitch+dh)
   const hit=first(x,S,start,x+d*Math.sin(yaw+da),S-d*Math.cos(yaw+da),start-12.3)
   assert(hit&&Math.abs(hit.point.y-g(hit.point.x,hit.point.z)-.26)<.05,key)
   assert.equal(hit.object.userData.name,'shell.port')
   cameraRays++
 }
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const direction of [-1,1]){
   const pos={x,y,level},time=1.5/travelSpeed(speed),steps=Math.ceil(time*hz)
   for(let i=0;i<steps;i++)walk(pos,direction,0,0,time/steps,speed)
   assert(pos.level==='L'&&Math.hypot(pos.x-x,pos.y-y-direction*1.5)<.001,key)
   passages++
 }
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const level of ['L','U']){
   const p={x:sign*(level==='L'?3.36:2.91),y:-S,level}
   assert(clear(p.x,p.y,level))
   for(let i=0;i<hz;i++)walk(p,1,0,-sign*Math.PI/2,1/hz,speed)
   assert(p.level===level&&p.x*sign>2.37&&p.x*sign<2.71,JSON.stringify(p))
   trips++
 }
 for(const eye of [p.seated,p.standing]){
   let n=0
   assert(clear(x,-S,'L'))
   for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){
     const u=i*.18,t=S+j*.16
     const hit=first(x,S,c(x,S)+eye,u,t,g(u,t))
     if(hit&&Math.abs(hit.point.y-g(hit.point.x,hit.point.z)-.26)<.05)n++
   }
   views.push(n)
   assert(n>=10,JSON.stringify({x,eye,n}))
 }
}
console.log('No. 1 grating, G cover, blocked approaches and sight lines',{holes,bars,blocked,walls,trips,views,cameraRays,passages})
// From the middle of the forward cross aisle, seated and standing visitors
// can see down to the lower cover through the free edge of the grating.
for(const eye of [p.seated,p.standing]){
 let n=0
 assert(clear(.09,15.86,'L'))
 for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){
    const u=i*.18,t=S+j*.16
    const hit=first(.09,-15.86,c(.09,-15.86)+eye,u,t,g(u,t))
    if(hit&&Math.abs(hit.point.y-g(hit.point.x,hit.point.z)-.26)<.05)n++
 }
 console.log('Forward edge',eye,n)
 assert(n>=10)
}
// Verify actual floor and headroom on both sides of the former D slab,
// including the newly exposed inboard strip of the C passage.
let supports=0
for(const sign of [-1,1])for(const [level,u] of [['L',2.41],['L',3.36],['U',2.74]]){
 for(let i=0;i<=30;i++){
   const x=u*sign,s=S-1.5+i/10,h=floor(x,-s,level)
   assert(clear(x,-s,level),JSON.stringify({x,s,level}))
   const hit=first(x,s,h+1.82,x,s,h-.025)
   assert(hit&&Math.abs(hit.point.y-h)<.012,JSON.stringify({x,s,level,h,f:hit?.point}))
   supports++
 }
}
for(let i=-24;i<=24;i++){
 const x=i/10,s=-15.86,h=c(x,s)
 assert(clear(x,-s,'L'))
 const hit=first(x,s,h+1.82,x,s,h-.025)
 assert(hit&&Math.abs(hit.point.y-h)<.012,JSON.stringify({x,s,h,f:hit?.point}))
 supports++
}
console.log('Retained crew and watch floor probes',supports)
