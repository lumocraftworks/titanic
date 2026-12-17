import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,p,floor,clear} from './walk.js'

const bytes=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const recess=[],tanks=[],feed=[]
scene.traverse(o=>{
 if(!o.isMesh)return
 const key=o.userData.name
 const group=key==='after.HallRecess.chalk'?recess:key?.startsWith('after.BrineReturn.')?tanks:
              key==='after.BrineHeader64.iron'?feed:null
 if(!group)return
 group.push(o)
 o.material.side=DoubleSide
})
const count=[...recess,...tanks].reduce((n,m)=>n+(m.geometry.index??m.geometry.attributes.position).count/3,0)
const delta=count-(96+392+456) // three affected mesh groups at 337d13a
assert(delta>0&&delta<2000,delta)
let rays=0
function ray(group,x,s,h,X,S,Y,length){
 rays++
 const r=new Raycaster(new Vector3(x,h,s),new Vector3(X,Y,S),0,length)
 return r.intersectObjects(group,false)[0]?.distance
}
function near(value,expected,msg){
 assert(Math.abs(value-expected)<.001,[msg,value,expected])
}
const base=q.keel+7.39
for(const side of [-1,1]){
 const X=-11.93+side*.53
 // A pipe in each cutout. Probe the lining just outside its circumference.
 for(const d of [-1,1]){
   assert.equal(ray(recess,X+d*.04,135.4,base+1.24,0,1,0,.2),undefined)
   near(ray(recess,X+d*.054,135.4,base+1.24,0,1,0,.2),.075,'collar')
 }
 near(ray(feed,X,135.50,base+1.34,0,0,-1,.2),.100-.047*Math.cos(Math.PI/12),'supply header')
 // No residual 30 mm slot between the pairs.
 for(const s of [137.566,137.58,137.594]){
   near(ray(recess,X,s,base+.63,0,0,-1,1),.525,'base')
   near(ray(recess,X,s,base+.63,0,0,1,1),.765,'lid')
   near(ray(recess,X,s,base+.63,side,0,0,1),.58,'side')
 }
 for(const h of [.11,.45,1.18,1.39]){
   near(ray(recess,X,135.4,base+h,0,1,0,.2),.075,'forward closure')
   near(ray(recess,X,139.8,base+h,0,-1,0,.2),.115,'after closure')
 }
}
const cx=-13.055,cs=139.06
assert(clear(cx,-cs,'i'))
const eye=new Vector3(cx,floor(cx,-cs,'i')+p.standing,cs)
for(const S of [136.85,138.19])for(const side of [-1,1]){
 const x=cx+side*.177,s=S-.23,z=floor(cx,-S,'i')
 function down(u,v,top){
   near(ray(tanks,x+u,s+v,z+.7,0,0,-1,.61),.7-top,[x,s,u,v])
 }
 down(0,0,.17)
 for(const d of [-1,1]){
   down(d*.039,0,.403)
   down(d*.06,0,.382)
   down(0,d*.06,.382)
   down(d*.05,.034,.369)
   down(d*.09,0,.306)
 }
 const low=floor(x,-S+.31,'i')
 near(ray(tanks,x,S-.31,low-.05,0,0,1,.2),.048,'branch seat')
 if(S===138.19){
   const target=new Vector3(x+.039,z+.403,s).sub(eye)
   const distance=target.length()
   target.normalize()
   near(ray(tanks,eye.x,eye.z,eye.y,target.x,target.z,target.y,distance+.1),distance,'standing view to branch rim')
 }
}
console.log(rays,'recess, header and tank probes. Added',delta,'triangles across three mesh groups.')
