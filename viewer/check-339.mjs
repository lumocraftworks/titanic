// Check the delivered pane outline against every original 7.5° station,
// including samples that now fall between vertices on the straight sides.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
const data=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const pane=scene.children.find(o=>o.userData.name==='shell.CabinReveal.pane')
const {cabinLights}=JSON.parse(readFileSync('dist/form/routes.json'))
assert.equal(cabinLights.length,170)
const pos=pane.geometry.attributes.position
const outlines=cabinLights.map(()=>[])
for(let i=0;i<pos.count;i++){
 const {x,y,z}=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(pane.matrixWorld)
 const lamp=cabinLights.findIndex(o=>o.hand*x>0&&Math.abs(o.s-z)<=o.width/2+.00003&&Math.abs(o.z-y)<=o.height/2+.00003)
 assert(lamp>=0)
 const o=cabinLights[lamp]
 outlines[lamp].push([z-o.s,y-o.z])
}
const area=ring=>Math.abs(ring.reduce((a,[u,v],i)=>{
 const [x,y]=ring[(i+1)%ring.length]
 return a+u*y-v*x
},0)/2)
let removed=0,maxError=0
for(const [i,{width:w,height:h}] of cabinLights.entries()){
 const full=Array.from({length:48},(_,j)=>{
   const a=j*Math.PI/24
   return [Math.max(-w,Math.min(w,h*Math.cos(a)))/2,h*Math.sin(a)/2]
 })
 const ring=outlines[i].sort(([x,y],[u,v])=>Math.atan2(y,x)-Math.atan2(v,u))
 assert.equal(ring.length,w===h?48:30)
 removed+=48-ring.length
 assert(Math.abs(area(full)-area(ring))<.00001)
 for(const [u,v] of full){
   const gap=Math.min(...ring.map(([x,y],j)=>{
     const [X,Y]=ring[(j+1)%ring.length],a=X-x,b=Y-y
     const t=Math.max(0,Math.min(1,((u-x)*a+(v-y)*b)/(a*a+b*b)))
     return Math.hypot(u-x-t*a,v-y-t*b)
   }))
   assert(gap<.00002,[i,u,v,gap])
   maxError=Math.max(gap,maxError)
 }
}
assert.equal(removed,2358)
console.log(48*cabinLights.length,'pane samples, maximum deviation in mm',1000*maxError,removed*17,'shell triangles saved')
