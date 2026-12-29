// Does the fitted cold-store casing stop at the existing closed boundaries?
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,clear,walk,nav,travelSpeed,views,shortcuts,p as eyes} from './walk.js'
const meshes=[]
for(const part of ['shell','stern']){
 const file=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!new Box3(new Vector3(-4,-22,191),new Vector3(3,-9,195)).intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const ray=(x,s,z,dx,ds,dz,r,group=meshes)=>new Raycaster(new Vector3(x,z,s),new Vector3(dx,dz,ds),0,r).intersectObjects(group,false)
const nam=r=>r.object.userData.name||r.object.name
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const x=-2.23,s=193.62,k='AftStore',z=floor(x,-s,k)
const casing=meshes.filter(o=>o.userData.name?.includes('.Casing571.'))
assert(casing.length>=2&&!clear(x,-s,k))
const blockers=nav.obstacles.find(([t,a])=>t===k&&Math.abs(a-193.0796)<.001)
near(blockers[3],-2.7704)
near(blockers[4],-1.6896)
const group=meshes.filter(o=>o.userData.name?.includes('Returns557.'))
let faces=0,jacket=0,closed=0
for(const [dx,ds] of [[1,0],[-1,0],[0,1],[0,-1]])for(let i=0;i<25;i++){
 const u=x+ds*(i-12)*.026,t=s+dx*(i-12)*.026
 for(const h of [-.04,.005,.6,1.81,2.14,2.23,2.34,2.42,2.619,2.65,3.47]){
   const hits=ray(u,t,z+h,dx,ds,0,1,casing)
   const steel=hits.filter(o=>nam(o)==='shell.Casing571.iron')
   near(steel[0].distance,.35)
   faces++
   const boards=hits.filter(o=>nam(o)==='shell.Casing571.deck')
   if(h>0&&ds!==1&&(ds===-1||t<193.919)&&h<(t<193.54||ds===-1?2.155:2.35)){
     near(boards[0].distance,.5404)
     jacket++
   }else assert.equal(boards.length,0)
 }
 const middle=floor(u,-t,'l')-.14
 near(ray(u,t,middle,dx,ds,0,.5,casing)[0].distance,.35)
 faces++
 for(const level of ['l','n']){
   const hits=ray(u,t,floor(u,-t,level)+1,dx,ds,0,1,group)
   near(hits[0].distance,.35)
   faces++
 }
}
for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
 const u=x+i*.031,t=s+j*.031
 const hits=ray(u,t,-19,0,0,1,9.1)
 for(const [id,n] of [['shell.MachineryRoom.chalk',2],['shell.Hold5.deck',1],['shell.Hold5.chalk',1],['shell.Returns557.deck',4],['shell.Returns557.chalk',4]]){
   assert.equal(hits.filter(o=>nam(o)===id).length,n,[id,u,t])
 }
 assert(!hits.some(o=>nam(o).includes('Brine165')||nam(o).includes('HoldFrame204')))
 assert(!clear(u,-t,k))
 closed++
}
const path=nav.lowerPaths.find(p=>p[0][2]===k&&p[0][1]===192.25)
assert.deepEqual(path,[[-1.8,192.25,k],[-1.32,192.25,k],[-1.32,193.46,k],[1.8,193.46,k]])
let trips=0,positions=0,head=Infinity
for(const pace of [1,3,6])for(const hz of [20,30,60])for(const reverse of [true,false]){
 const list=reverse?[...path].reverse():path
 const p={x:list[0][0],y:-list[0][1],level:k}
 for(const [u,t] of list.slice(1)){
   const dx=u-p.x,dy=-t-p.y,dt=Math.hypot(dx,dy)/travelSpeed(pace),n=Math.ceil(dt*hz)
   for(let j=0;j<n;j++){
     walk(p,1,0,Math.atan2(dx,dy),dt/n,pace)
     assert(p.level===k&&clear(p.x,p.y,k))
     for(const X of [p.x-.21,p.x,p.x+.21])for(const S of [-p.y-.21,-p.y,-p.y+.21]){
       near(ray(X,S,z+.05,0,0,-1,.1)[0].point.y,z)
       const first=ray(X,S,z+.05,0,0,1,3)[0]
       head=Math.min(head,first.point.y-z)
       positions++
     }
   }
   near(p.x,u)
   near(-p.y,t)
 }
 trips++
}
assert(head>2.15)
// Both viewpoints must see the intended equipment at either eye height.
let sightlines=0
for(const [id,target] of [['CASING571','.Casing571.deck'],['BRINE165','.Brine165.']]){
 const [,x,y,yaw,pitch,level]=views[shortcuts.indexOf(id)]
 assert(level===k&&clear(x,y,k))
 for(const eye of [eyes.seated,eyes.standing]){
   const hit=ray(x,-y,floor(x,y,k)+eye,Math.sin(yaw)*Math.cos(pitch),
     -Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),4)[0]
   assert(hit&&nam(hit).includes(target),[id,eye,hit&&nam(hit)])
   sightlines++
 }
}
console.log({faces,jacket,closed,trips,positions,head,sightlines})
