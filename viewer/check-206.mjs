import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Group,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,forwardRoom,clear,floor,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const group=new Group(),shell={}
for(const zone of ['shell','after','fine-after']){
 const b=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const label=o.userData.name
   if(label?.includes('MidLeaf'))sys.bind(group,label,o.geometry,o.material)
   if(!['shell.chalk','shell.deck'].includes(label))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   shell[label]=o
 })
}
function hit(x,s,h,dx,ds,dh,name='shell.chalk',limit=.8){
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'B')+h,s),new Vector3(dx,dh,ds),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObject(shell[name],false)[0]?.distance
}
const abs=Math.abs
const near=(x,y,e=.001)=>assert(abs(x-y)<e,[x,y,e])
const middle=8.96
let vertices=0,walks=0
useDoorCollision(sys.blocks)
try{
 for(const hand of [-1,1]){
   const x=u=>hand*u
   const label=i=>'B-'+(93+2*i+(hand<0))
   for(const [i,inside] of [8.66,middle,7.35].entries()){
     const name=label(i),s=i===2?135:129.94+2.4*i
     const bounds=nav.midRooms.find(([n])=>n===name)
     near(bounds[hand<0?4:3],x(inside))
     const d=sys.leaves.find(d=>d.label===name&&d.family==='MidLeaf')
     near(d.x,x(i===2?8.005:inside))
     near(d.s,i===2?133.8:s)
     const gate=atlas.links.find(g=>g.kind==='door'&&g.name===name)
     assert.equal(gate.id,'X'+((hand<0?1394:1397)+i))
     near(gate.points[0][1],d.s)
     near(gate.points[0][2],d.x)
     assert(!clear(d.x,-d.s,'B'))
     assert.equal(forwardRoom(x(9.32),s)?.[0],name)
     if(i===2)continue
     for(const a of [-.79,-.61,.68,1.24])for(const dir of [-1,1]){
       for(const h of [.055,.92,1.45,2.45])
         near(hit(x(inside-.21*dir),s+a,h,x(dir),0,0),.16)
       assert(!clear(x(inside),-s-a,'B'))
     }
     near(hit(x(inside-.21),s,2.2,hand,0,0),.16)
     assert.equal(hit(x(inside-.21),s,1.5,hand,0,0),undefined)
   }
   // Probe both sides of the short transverse return, including the
   // outside corner, where a through slit would defeat the step.
   for(const u of [8.64,8.72,8.80,8.90]){
     for(const h of [.055,.92,1.45,2.45]){
       near(hit(x(u),131.65,h,0,-1,0),.20)
       if(u>8.71)near(hit(x(u),131.15,h,0,1,0),.20)
     }
     assert(!clear(x(u),-131.4,'B'))
   }
   assert.equal(forwardRoom(x(8.8),130.2)?.[0],label(0))
   assert.equal(forwardRoom(x(8.8),132.6),undefined)
   assert(!clear(x(8.6),-130.95,'B'))
   for(let j=0;j<=17;j++){
     const s=131.75+j*.10
     assert(clear(x(8.6),-s,'B'))
     near(hit(x(8.6),s,.10,0,0,-1,'shell.deck'),.10,.002)
     near(hit(x(8.6),s,2.20,0,0,1),.34,.025)
   }
   for(const i of [0,1]){
     const d=sys.leaves.find(d=>d.label===label(i))
     near(d.us,-1)
     near(d.hs,d.s+.412)
     const fits=nav.midFit.filter(([n])=>n===d.label)
     assert.equal(fits.length,4)
     sys.set(d,true)
     const records=group.userData.doors.flatMap(({ranges,p})=>ranges.filter(r=>r.leaf===d).map(r=>[r,p]))
     assert(records.length>=4)
     for(let frame=0;frame<=30;frame++){
       sys.advance(frame===0?0:1/90)
       sys.sync(group)
       for(const [{start,end},p] of records)for(let j=start;j<end;j+=3){
         const u=p[j],s=p[j+2]
         for(const [name,type,X,S,w,l] of fits)
           assert(abs(u-X)>w/2+.03||abs(s-S)>l/2+.03,[name,type,frame,u,s])
         if(frame===30)assert(abs(s-d.s)>.21,[d.label,u,s])
         vertices++
       }
     }
     near(d.dx,hand)
     for(const speed of [1,3,6]){
       const pos={x:x(8.005),y:-d.s,level:'B'}
       for(const target of [10.04,8.005]){
         const dx=x(target)-pos.x,dt=abs(dx)/travelSpeed(speed),n=Math.ceil(dt*30)
         for(let i=0;i<n;i++)walk(pos,1,0,Math.sign(dx)*Math.PI/2,dt/n,speed)
         near(pos.x,x(target))
         near(pos.y,-d.s)
         assert.equal(pos.level,'B')
       }
       walks++
     }
     sys.set(d,false)
     sys.advance(1)
     assert(!clear(d.x,-d.s,'B'))
   }
 }
}finally{useDoorCollision(null)}
console.log('B-93 through B-98 on both spurs,',vertices,'moving vertex checks,',walks,'return walks')
