import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,walk,views,shortcuts,floor,q} from './walk.js'

const meshes=new Map()
for(const file of ['shell','bridge','amidships','after','fine-amidships','fine-after']){
 const data=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   meshes.set(o.userData.name,o)
 })
}
function mesh(name){
 assert(meshes.has(name),name)
 return meshes.get(name)
}
// Cast through the middle of each span, avoiding the sockets. Check the
// vertical location against the walking deck including its local crown.
let samples=0
const pitch=(165.4-87.9616)/q.promenadeBays
for(const side of [-1,1])for(let i=0;i<q.promenadeBays;i++){
 const s=87.9616+(i+.5)*pitch
 const section=s-pitch/2<128?'amidships':'after'
 for(const [name,h] of [['Upper',q.wireHeight],['Lower',q.lowerWire]]){
   if(!h)continue
   const p=new Vector3(12.7*side,floor(13.12,-s,'A')+h-.017,s)
   const ray=new Raycaster(p,new Vector3(side,0,0),0,.6)
   const hit=ray.intersectObject(mesh(section+'.A.Wire.'+name+'.iron'))[0]
   assert(hit&&Math.abs(Math.abs(hit.point.x)-13.12)<.01,JSON.stringify({s,side,name}))
   samples++
 }
}
for(const s of ['amidships','after']){
 mesh(s+'.Knee.chalk')
 mesh(s+'.Detail.Carling.iron')
}
for(const fixture of ['Heater.buff','Wicker.deck','Planter.deck'])mesh('amidships.Detail.'+fixture)
for(const l of ['d','A'])mesh('bridge.Grand.Lamp.'+l+'.chalk')
const deck=mesh('shell.deck')
let probes=0
for(const [key,[a,run,w,len]] of Object.entries(q.grand)){
 const level=key==='forward'?'T':'A'
 const arc=nav.wells.find(row=>row[0]===level&&row[1]===a)[5]
 assert(Math.abs(arc[0][1]-a-len-run-q.grandCurves[key].apron)<.0001)
 for(const side of [-1,1])for(const i of [0,5,9,13,16]){
   const [u,s]=arc[i],x=side*u
   for(const delta of [-.32,.34]){
     const y=floor(x,-s-delta,level)
     const ray=new Raycaster(new Vector3(x,y+.04,s+delta),new Vector3(0,-1,0),0,.09)
     assert.equal(!!ray.intersectObject(deck).length,delta>0,key+' slab '+i)
     const [u0,s0]=arc[Math.max(0,i-1)],[u1,s1]=arc[i+1]
     const angle=i?Math.atan2(s0-s1,u1-u0):0
     assert.equal(clear(x+side*delta*Math.sin(angle),-s-delta*Math.cos(angle),level),delta>0,key+' collision '+i)
     probes++
   }
 }
}
for(const [key,goal] of [['G1','5'],['G8','2']]){
 const [,X,y,yaw,,level]=views[shortcuts.indexOf(key)]
 for(const x of [X,-X])for(const speed of [1,3,6]){
   const pos={x,y,level}
   for(let i=0;i<160;i++)walk(pos,1,0,yaw,.1,speed)
   assert.equal(pos.level,goal,key)
 }
}
console.log(samples,'wire intersections,',probes,'rounded deck-edge checks, fittings and both divided lanes at three speeds passed')
