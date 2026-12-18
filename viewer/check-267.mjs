// Study 267. Follow the port Grand vestibule through to the No. 2 casing.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {glaze219} from './glass219.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const d=sys.leaves[70],gallery=sys.leaves[66]
const near=(x,y)=>assert(Math.abs(x-y)<.001,[x,y])
assert.equal(d.label,'Port Grand vestibule')
assert(d.family==='A.Door'&&d.roundLight&&d.level==='A'&&d.kind==='public')
near(d.x,-7.62)
near(d.s,65.8)
near(d.hx,-7.23)
near(d.ux,-1)
assert(gallery.family==='A.Door'&&gallery.roundLight)
near(gallery.x,7.60)
near(gallery.s,65.8)
const group=new Group(),fixed=[]
for(const zone of ['shell','bridge','amidships','fine-bridge','fine-amidships']){
 const b=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const g=o.geometry,name=o.userData.name
   g.computeBoundingBox()
   const {min,max}=g.boundingBox
   if(max.y<1||min.y>4.4||max.z<54||min.z>75.4||min.x> -3)return
   glaze219(o)
   o.material.side=DoubleSide
   if(name?.includes('.A.Door.')&&sys.bind(group,name,g,o.material))return
   g.boundsTree=new MeshBVH(g)
   o.raycast=acceleratedRaycast
   fixed.push(o)
 })
}
assert(group.children.length>0)
const layers=[...fixed,...group.children]
const name=o=>o.object.userData.name||o.object.name
let rays=0
const probe=(x,s,h,dx,ds)=>{
 const at=new Vector3(x,floor(x,-s,'A')+h,s)
 rays++
 return new Raycaster(at,new Vector3(dx,0,ds).normalize(),0,Math.hypot(dx,ds)).intersectObjects(layers,false)
}
function empty(...args){
 const hits=probe(...args)
 assert(!hits.length,[...args,hits.map(name)])
}
// Eleven cross-sections aft of the refitted staircase must be
// clear across the whole former house, with the casing still continuous.
for(const station of [66.6,67.02,67.53,68.23,68.94,69.94,70.69,71.85,72.7,73.62,74.75]){
 for(const u of [-.31,0,.31]){
   const s=station+u
   for(const h of [.25,1.15,1.65,2.21]){
     for(const [x,dx] of [[-8.9,5.4],[-3.5,-5.4]])empty(x,s,h,dx,0)
     const wall=probe(-3.55,s,h,.5,0).find(t=>name(t)==='shell.chalk')
     near(wall?.point.x,-3.3)
   }
   assert(!clear(-3.3,-s,'A')&&clear(-3.75,-s,'A'))
 }
}
// Test both jambs, the forward wall, the open inner panel and its lining.
for(const h of [.35,1.15,1.65]){
 for(const x of [-8.18,-7.04]){
   near(probe(x,65.35,h,0,.7).find(t=>name(t)==='shell.chalk')?.point.z,65.748)
   near(probe(x,64.05,h,0,-.7).find(t=>name(t)==='shell.chalk')?.point.z,63.742)
 }
 for(const s of [64.05,65.51]){
   near(probe(-6.2,s,h,-.6,0).find(t=>name(t)==='shell.chalk')?.point.x,-6.488)
 }
 assert(probe(-7,64.65,h,0,-.45).some(t=>name(t)==='amidships.Vestibule267.deck'))
 for(const shift of [-.21,0,.21])empty(-5.8,64.8+shift,h,-1.94,0)
}
assert(!clear(-7,-64.38,'A'))
useDoorCollision(sys.blocks)
try{
 for(const sign of [-1,1]){
   const eye={x:d.x,y:d.z+1.52,z:d.s-sign*.64}
   assert.equal(sys.target(eye,{x:0,z:sign},'A'),d)
   const hits=probe(d.x,d.s-sign*.23,1.605,0,sign*.46)
   assert(hits.length&&hits.every(t=>name(t)==='shell.A.Door.pane'&&t.object.material.transparent),hits.map(name))
 }
 for(const speed of [1,3,6]){
   const pos={level:'A',x:-5.8,y:-64.8}
   function go(x,s){
     const dx=x-pos.x,dy=-s-pos.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*30)
     for(let i=0;i<n;i++)walk(pos,1,0,Math.atan2(dx,dy),time/n,speed)
     assert(pos.level==='A'&&clear(pos.x,pos.y,'A')&&Math.hypot(pos.x-x,pos.y+s)<.001,[x,s,pos.x,-pos.y,speed])
   }
   function swing(open){
     sys.set(d,open)
     sys.advance(1)
     sys.sync(group)
     assert.equal(clear(d.x,-d.s,'A'),open)
     assert(!gallery.open)
     if(open){
       near(d.ds,1)
       for(const h of [.25,1,1.65,1.91])for(const shift of [-.21,0,.21])empty(d.x+shift,64.8,h,0,2.25)
       assert(probe(-7.6,66.15,1.605,.65,0).some(t=>name(t)==='shell.A.Door.pane'))
     }else assert(probe(d.x,65.48,1.22,0,.61).some(t=>name(t)==='shell.A.Door.deck'))
   }
   go(d.x,64.8)
   assert(!clear(d.x,-d.s,'A'))
   swing(true)
   go(d.x,67.1)
   swing(false)
   go(-3.85,67.1)
   go(-3.85,69.4)
   go(-3.85,74.75)
   go(-4.2,74.75)
   go(-4.2,72.7)
   go(-10.5,72.7)
   go(-10.5,69.4)
   go(-10.5,67.1)
   go(d.x,67.1)
   swing(true)
   go(d.x,64.8)
   swing(false)
   go(-5.8,64.8)
 }
}finally{useDoorCollision(null)}
console.log(rays,'A Deck probes, port vestibule, eleven open promenade sections and three return walks passed')
