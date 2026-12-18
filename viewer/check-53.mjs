import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav} from './walk.js'
import {assets} from './sections.js'

// Check the actual export, including neighbouring walls and fixed joinery.
const lights=nav.leaves.filter(d=>d.roundLight)
assert.equal(lights.length,23)
const rays=[]
for(const d of lights){
 for(const side of [-1,1])for(const offset of [0,.10,.144,.19]){
   const dir=new Vector3(d.us*side,0,-d.ux*side)
   const eye=new Vector3(d.x+offset*d.ux,d.z+d.h-.43,d.s+offset*d.us).addScaledVector(dir,-.22)
   rays.push({d,side,offset,ray:new Raycaster(eye,dir,0,.44),hits:new Set()})
 }
}
for(const name of assets){
 const file=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   o.geometry.computeBoundingBox()
   for(const {hits,ray} of rays){
     for(const hit of ray.intersectObject(o,false)){
       hits.add(o.userData.name)
       if(o.userData.name.endsWith('.pane'))assert(o.material.transparent)
     }
   }
 })
}
let failures=0
for(const {d,side,offset,hits} of rays){
 const type=offset<.137?'pane':offset<.176?'iron':'deck'
 if(!hits.size||[...hits].some(n=>!n.endsWith('.'+d.family+'.'+type))){
   console.log(d.label,d.x,side,offset,[...hits])
   failures++
 }
}
assert.equal(failures,0)
console.log(lights.length,'glazed leaves,',rays.length,'two-sided probes passed')

import {doorSystem} from './doors.js'
import {clear,useDoorCollision,walk} from './walk.js'
import {evidence} from './evidence.js'
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
const gallery=doors.leaves.filter(d=>d.family==='A.Door')
assert.equal(gallery.length,2)
for(const d of gallery){
 const dx=d.x<0?0:1,ds=1-dx
 assert(Math.abs(d.s-(dx?62.5:59.75))<.01)
 assert(!clear(d.x,-d.s,'A'))
 for(const side of [-1,1]){
   assert.equal(doors.target({x:d.x-.5*side*dx,y:d.z+1.5,z:d.s-.5*side*ds},{x:side*dx,z:side*ds},'A'),d)
 }
 doors.set(d,true)
 doors.advance(1)
 for(const side of [-1,1])for(const speed of [1,3,6]){
   const pos={x:d.x-side*dx,y:-d.s+side*ds,level:'A'}
   for(let i=0;i<100;i++)walk(pos,1,0,Math.atan2(side*dx,-side*ds),.02/(1.4*speed),speed)
   assert(Math.hypot(pos.x-d.x-side*dx,pos.y+d.s+side*ds)<.01)
 }
}
useDoorCollision(null)
assert.match(evidence('B Deck · B-93 · inferred').summary,/Use documented/)
assert.match(evidence('F Deck · Second-class room · inferred').summary,/group documented/)
assert.match(evidence('E Deck · Forward service return · inferred').summary,/proposed/)
assert.match(evidence('E Deck · Other · inferred').summary,/unverified/)
for(const d of lights)assert(evidence('Landing',d).items.some(([key])=>key==='Glazing'))
console.log('A Deck gallery and port vestibule approaches and evidence labels passed')
