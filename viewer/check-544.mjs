// X176, port E at N. Preserve the independent starboard slide and the three lower gates.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,DoubleSide,Float32BufferAttribute,Group,Matrix4,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,views,shortcuts,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const {links,bulkheads:{N}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const registered=readFileSync('docs/spaces/doors32.csv','utf8').trim().split('\n').map(r=>r.split(','))
const slides=new Group(),fixed=[]
const wall=N,near=(a,b,e=.0001)=>Math.abs(a-b)<e
assert(near(wall,177.6244))
const bounds=new Box3(new Vector3(-5,-11,175),new Vector3(-1,-7,180))
for(const stem of ['shell','after','fine-after']){
 const data=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const name=m.userData.name||m.parent?.userData.name||''
   if(name.includes('.SaloonSlide.')){
     assert(sys.bind(slides,name,m.geometry,m.material))
   }else if(bounds.intersectsBox(new Box3().setFromObject(m))){
     m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
     m.raycast=acceleratedRaycast
     m.material.side=DoubleSide
     fixed.push(m)
   }
 })
}
const ray=(x,y,z,dy,dz,length,objects=fixed)=>new Raycaster(new Vector3(x,y,z),new Vector3(0,dy,dz),0,length).intersectObjects(objects,false)[0]
const [d]=sys.leaves.filter(o=>o.gate544)
assert.deepEqual(sys.leaves.filter(o=>o.gate544).map(o=>o.gate544),['X176'])
const atN=links.filter(o=>o.kind==='bulkhead'&&o.name==='N bulkhead')
assert.deepEqual(atN.map(o=>o.id),['X173','X174','X175','X176','X177'])
assert.equal(atN[4].width,.9144)
assert(registered.some(r=>r[6]==='X177'))
let guided=0,stops=0,targets=0,probes=0,poses=0,minimum=Infinity
function stroke(d){
 const xyz=[]
 for(const item of slides.userData.doors)for(const {leaf,start,end} of item.ranges)
   if(leaf===d)xyz.push(...item.original.subarray(start,end))
 const part=new BufferGeometry()
 part.setAttribute('position',new Float32BufferAttribute(xyz,3))
 part.computeBoundingBox()
 const {min,max}=part.boundingBox
 assert(near(min.x,d.x-d.w/2-.036)&&near(max.x,d.x+d.w/2+.036)&&near(min.y,d.z+.019))
 assert(near(d.slide-(max.x-min.x+d.w)/2,.096))
 // The brass drive deliberately engages the racks. Include the iron
 // spindle and guides, jambs, cheek plates and the passage lining.
 const stationary=fixed.filter(m=>!(m.userData.name||m.parent?.userData.name||'').includes('.SaloonGuide.buff'))
 for(let i=0;i<=80;i++){
   for(const m of stationary){
     const pose=m.matrixWorld.clone().invert().multiply(new Matrix4().makeTranslation(-d.ux*d.slide*i/80,0,0))
     assert(!m.geometry.boundsTree.intersectsGeometry(part,pose),[d.gate544,i,m.userData.name])
   }
   poses++
 }
}
function trips(d){
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const sign of [-1,1])for(const offset of [-.21,0,.21]){
   assert(sys.set(d,false))
   sys.advance(1)
   const p={x:d.x+offset,y:-d.s+sign*1.85,level:'E'}
   for(const h of [1.15,1.65]){
     const eye={x:p.x,y:floor(p.x,p.y,'E')+h,z:-p.y}
     assert(sys.target(eye,{x:0,z:sign},'E')===d)
     targets++
   }
   const time=2/travelSpeed(speed),frames=Math.ceil(time*hz),manual={...p}
   for(let i=0;i<frames;i++)assert(!walk(manual,1,0,sign>0?Math.PI:0,time/frames,speed))
   const gap=(manual.y+d.s)*sign
   assert(gap>.23&&gap<.28,[d.label,gap])
   stops++
   const points=[[p.x,d.s+sign*1.85,'E']]
   let waits=0,ticks=0
   while(points.length){
      const result=stepRoute(p,points,1/hz,speed,sys)
      assert(!result.blocked&&!result.to&&++ticks<500,JSON.stringify([p,points]))
      if(result.waiting)waits++
      sys.advance(1/hz)
   }
   assert(waits&&d.progress===1&&sys.leaves.every(o=>o===d||o.progress===0))
   assert(near(p.y,-d.s-sign*1.85,.001))
   guided++
 }
}
useDoorCollision(sys.blocks)
try{
   const gate=atN[3],x=-3.70,width=1.3716
   assert.deepEqual(gate.points,[['E',N,x,'E']])
   assert.deepEqual(gate.spaces,['E070'])
   assert(near(d.x,x)&&near(d.s,wall+.115)&&d.ux===Math.sign(x)&&d.level==='E')
   assert(near(d.w,width)&&near(gate.width,width)&&near(d.h,1.9812)&&near(d.slide,width+.132))
   assert.deepEqual(registered.filter(r=>r[6]==='X176').map(r=>r.slice(1,3)),[['SaloonSlide','N bulkhead']])
   const start=views[shortcuts.indexOf('EN544')]
   assert(start&&near(start[1],x)&&near(start[2],-175.89)&&start[5]==='E')
   sys.sync(slides)
   stroke(d)
   // Check the complete guide and the clipped wrench. The outboard face
   // of the plate slot is x -4.459. Neither tip can enter the lining.
   let extremity=Infinity,tool=Infinity
   const v=new Vector3()
   for(const m of fixed){
     if(!(m.userData.name||m.parent?.userData.name||'').includes('.SaloonGuide.'))continue
     const p=m.geometry.attributes.position
     for(let i=0;i<p.count;i++){
       v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
       if(!bounds.containsPoint(v)||v.y<d.z-.04||Math.abs(v.z-N)>.32)continue
       extremity=Math.min(extremity,v.x)
       if(v.z<N-.078&&v.y>d.z+1.12&&v.y<d.z+1.21)tool=Math.min(tool,v.x)
     }
   }
   assert(extremity> -4.459&&extremity< -4.44,extremity)
   assert(tool> -4.459&&tool< -4.44,tool)
   assert(!clear(x,-wall,'E'))
   assert(ray(x,d.z+1.1,wall-.4,0,1,.8,slides.children))
   assert(sys.set(d,true))
   sys.advance(1)
   sys.sync(slides)
   assert(!ray(x,d.z+1.1,wall-.4,0,1,.8,slides.children))
   assert(ray(x-d.ux*d.slide,d.z+1.1,wall-.4,0,1,.8,slides.children))
   for(const h of [1.15,1.65])for(const dx of [-.21,0,.21])for(const direction of [-1,1]){
     assert(!ray(x+dx,d.z+h,d.s-1*direction,0,direction,2,[...slides.children,...fixed]))
   }
   assert(!sys.set(d,false,{x,z:d.s,y:d.z+1.5}))
   const sill=ray(x,d.z+.08,d.s,-1,0,.16),lintel=ray(x,d.z+.10,wall,1,0,2.2)
   assert(near(sill?.point.y,d.z+.018,.001)&&near(lintel?.point.y-sill.point.y,d.h,.001))
   for(let n=0;n<=74;n++)for(const h of [-.21,0,.21]){
     const s=d.s-1.85+n*.05,u=x+h,z=floor(u,-s,'E')
     const base=ray(u,z+.08,s,-1,0,.16),top=ray(u,z+.08,s,1,0,3)
     assert(clear(u,-s,'E'),[u,s])
     assert(near(base?.point.y,z,.04)&&top?.point.y-base.point.y>=1.97,[s,u,z,base?.point.y,top?.point.y])
     minimum=Math.min(minimum,top.point.y-base.point.y)
     probes++
   }
   // Travel manually with X176 open, starting at the same coordinates
   // as the inspection link. Stop on the other side and return.
   const p={x,y:start[2],level:'E'}
   for(const sign of [1,-1]){
     const end=sign===1?179.59:175.89
     const dt=Math.abs(end+p.y)/travelSpeed(6)/24
     for(let i=0;i<24;i++)assert(!walk(p,sign,0,start[3],dt,6))
     assert(near(-p.y,end,.001)&&near(p.x,x))
   }
   trips(d)
   assert.equal(sys.leaves.find(o=>o.gate553).progress,0)
   assert(sys.set(d,false))
   sys.advance(1)
}finally{useDoorCollision(null)}
console.log('544 · E port at N',{poses,guided,stops,targets,probes,minimum})
