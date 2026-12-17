// Study 210. Measure actual contacts in the exported upper assemblies.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,p,forwardRoom,clear,floor,useDoorCollision} from './walk.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'

const parts={}
let triangles=0,probes=0,trips=0
for(const key of ['shell','after']){
 const data=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   if(name?.startsWith('after.AfterPullman.')){
     const g=o.geometry
     triangles+=(g.index?.count??g.attributes.position.count)/3
     g.computeBoundingBox()
     assert(g.boundingBox.max.x<12.85&&g.boundingBox.min.x> -12.85)
     assert(g.boundingBox.min.z>135.90&&g.boundingBox.max.z<136.16)
   }else if(!['shell.chalk','shell.B.Window.pane'].includes(name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts[name]=o
 })
}
const near=(v,t,e=.001)=>assert(Math.abs(v-t)<e,[v,t,e])
const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
try{
 for(const hand of [-1,1]){
   const name=hand<0?'B-98':'B-97'
   const x=11.83*hand,s=136.04,z=floor(x,-s,'B')
   assert(clear(hand*9.93,-134.94,'B'))
   assert.equal(forwardRoom(hand*9.93,134.94)?.[0],name)
   const beds=nav.midFit.filter(([n,t])=>n===name&&t==='Bed')
   assert.equal(beds.length,2)
   const lower=beds.find(row=>Math.abs(row[3]-135.70)<.001)
   near(lower[2],x)
   assert.equal(lower[6],1)
   const d=sys.leaves.find(d=>d.label===name)
   near(d.x,8.005*hand)
   near(d.s,133.8)
   assert(!clear(d.x,-d.s,'B'))
   sys.set(d,true)
   sys.advance(1)
   for(const speed of [1,3,6]){
     const pos={x:d.x,y:-132.85,level:'B'}
     const path=[[d.x,135,'B'],[11.3*hand,135,'B'],[d.x,135,'B'],[d.x,132.85,'B']]
     for(let i=0;path.length&&i<1000;i++)
       assert(!stepRoute(pos,path,i%2?.016:.08,speed).blocked,[name,speed,pos.x,pos.y])
     assert.equal(path.length,0)
     near(pos.x,d.x)
     near(pos.y,-132.85)
     trips++
   }
   sys.set(d,false)
   sys.advance(1)
   assert(!clear(d.x,-d.s,'B'))
   if(hand<0)for(const h of [p.seated,p.standing]){
     const ray=new Raycaster(new Vector3(-11.30,floor(-11.3,-135,'B')+h,135),
                             new Vector3(-2.171,0,.90).normalize(),0,2.45)
     ray.firstHitOnly=true
     assert.deepEqual(ray.intersectObjects(Object.values(parts),false).map(r=>r.object.userData.name),['shell.B.Window.pane'])
   }
   function face(m,u,h,dir=1){
     const key=m==='wall'?'shell.chalk':'after.AfterPullman.'+m
     const ray=new Raycaster(new Vector3(x+u,z+h,s-dir*.22),new Vector3(0,0,dir),0,.44)
     ray.firstHitOnly=true
     const hit=ray.intersectObject(parts[key],false)[0]
     assert(hit,[name,m,u,h,dir])
     probes++
     return hit.point.z
   }
   near(face('deck',.32,1.54),135.99)
   near(face('chalk',.32,1.54),135.963)
   near(face('buff',.32,1.22),135.932,.002)
   for(const j of [-1,1]){
     const u=.81*j
     for(const h of [1.17,1.56,2.01]){
       const wall=face('wall',u,h)
       near(wall,136.15)
       near(face('deck',u,h,-1)-wall,.004)
     }
     // The saddle and upper clip must reach into the same
     // standard as the rear face of the stowed panel.
     near(face('deck',u,1.17),136.088)
     near(face('buff',u,1.22,-1),136.10)
     near(face('buff',u,1.988,-1),136.132)
     near(face('buff',u,1.22),135.917,.002)
     near(face('buff',u,1.833),135.902)
     near(face('buff',u,1.988),136.04-(.11+.018/2))
     near(face('deck',.93*j,1.54),135.946)
     near(face('deck',.36+.15*j,1.012,-1),136.1525)
   }
   near(face('deck',0,1.54),135.946)
   for(const h of [1.265,1.89])near(face('deck',.32,h),135.946)
   for(let i=0;i<3;i++)near(face('buff',.368,.94+i*.075),136.079-i*.032,.0015)
   for(let j=-6;j<=6;j++)near(face('buff',.36+j*.0226,1.03),136.0446,.004)
 }
}finally{useDoorCollision(null)}
assert(triangles>200&&triangles-200<3000)
console.log('B-97 and B-98:',probes,'assembly probes,',trips,'return walks,',triangles-200,'added triangles')
