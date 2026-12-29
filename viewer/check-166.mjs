import {inspectBank} from './bank116.mjs'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {readFileSync} from 'node:fs'

const ids=[223,224,225,226,236,237,238,239]
await inspectBank('i',ids,['amidships','after'])
const {stores166:items}=nav
for(const [j,n] of ids.entries()){
 const [k,a,b,l,r]=nav.lowerRooms[n-1]
 const fittings=items.filter(([level,x,s])=>k===level&&s>a&&s<b&&x>l&&x<r)
 assert.equal(fittings.length,[1,3,1,1,1,3,1,1][j])
 for(const [,x,s,w,h] of fittings){
   assert(x-w/2>l+.037&&x+w/2<r-.037&&s-h/2>a+.037&&s+h/2<b-.037)
   assert(!clear(x,-s,k))
 }
}
const bytes=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const meshes=[]
scene.traverse(o=>{
 if(o.isMesh&&o.userData.name?.startsWith('after.OilBank166.')){
   meshes.push(o)
   o.material.side=DoubleSide
 }
})
assert.equal(meshes.length,3)
for(const [j,[,x,s]] of items.filter(r=>r[5]==='Oil tank group').entries()){
 const col=1208-(s-120.0172)*634/21.0312
 assert(Math.abs(col-[924,861,776][j])<.01)
 const z=floor(x,-s,'i')
 for(const sign of [-1,1]){
   const ray=new Raycaster(new Vector3(x+sign*.187,z+1.6,s+.09),new Vector3(0,-1,0))
   const top=ray.intersectObjects(meshes,false)[0]
   assert(Math.abs(top.point.y-z-1.361)<.002)
   for(const v of [-.51,.51]){
     const X=x+sign*.3,S=s+v,H=floor(X,-S,'i')
     const foot=new Raycaster(new Vector3(X,H-.03,S),new Vector3(0,1,0)).intersectObjects(meshes,false)[0]
     assert(Math.abs(foot.point.y-H)<.003)
   }
 }
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
try{
 const bay=nav.lowerPaths.find(p=>p[0][2]==='i'&&p.at(-1)[0]===-12.45&&p.at(-1)[1]===135.31)
 const turn=nav.lowerPaths.find(p=>p[0][0]===-12.45&&p[0][1]===135.31)
 assert(bay&&turn)
 const route=[...bay,turn[1]]
 const door=doors.leaves.find(d=>d.level==='i'&&Math.abs(d.x+11.26)<.001&&Math.abs(d.s-route[1][1])<.001)
 assert(door)
 for(const speed of [1,3,6]){
   const p={level:'i',x:route[0][0],y:-route[0][1]}
   assert(!clear(door.x,-door.s,p.level))
   doors.set(door,true)
   doors.advance(1)
   for(const [x,s] of [...route.slice(1),...route.slice(0,-1).reverse()]){
     const dx=x-p.x,dy=-s-p.y
     const dt=Math.hypot(dx,dy)/travelSpeed(speed)
     const steps=Math.ceil(dt*60)
     for(let j=0;j<steps;j++)walk(p,1,0,Math.atan2(dx,dy),dt/steps,speed)
     assert(Math.hypot(p.x-x,p.y+s)<.001&&p.level==='i',JSON.stringify([p,x,s]))
   }
   doors.set(door,false)
   doors.advance(1)
 }
}finally{useDoorCollision(null)}
console.log('K–M store fixtures, paired tank covers, feet and dogleg returns passed')
