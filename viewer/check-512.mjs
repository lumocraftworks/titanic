// Bulkhead L at E. The machinery-level opening X166 is independent.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,DoubleSide,Float32BufferAttribute,Group,Matrix4,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,views,shortcuts,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const {links,bulkheads:{L}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const registered=readFileSync('docs/spaces/doors32.csv','utf8').trim().split('\n').map(r=>r.split(','))
const slides=new Group(),fixed=[]
const wall=141.11,near=(a,b,e=.0001)=>Math.abs(a-b)<e
assert(near(wall-L,.0616))
const bounds=new Box3(new Vector3(-10,-11,139),new Vector3(10,-7,143))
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
const pair=sys.leaves.filter(d=>d.gate512)
assert.equal(pair.length,2)
const atL=links.filter(o=>o.kind==='bulkhead'&&o.name==='L bulkhead')
assert.deepEqual(atL.map(o=>o.id),['X166','X167','X168'])
assert.deepEqual(atL[0].spaces,['Hold017','Hold018'])
assert(near(atL[0].width,.8382))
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
     assert(!m.geometry.boundsTree.intersectsGeometry(part,pose),[d.gate512,i,m.userData.name])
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
   assert(waits&&d.progress===1&&pair.find(o=>o!==d).progress===0)
   assert(near(p.y,-d.s-sign*1.85,.001))
   guided++
 }
}
useDoorCollision(sys.blocks)
try{
 for(const [code,x,width,id,key] of [['X167',-8.54,1.3716,'E013','EPORT512'],['X168',8.31,.9144,'E019','ESTBD512']]){
   const gate=atL.find(o=>o.id===code),d=pair.find(o=>o.gate512===code)
   assert.deepEqual(gate.points,[['E',L,x,'E']])
   assert.deepEqual(gate.spaces,[id])
   assert(near(d.x,x)&&near(d.s,wall-.115)&&d.ux===Math.sign(x)&&d.level==='E')
   assert(near(d.w,width)&&near(gate.width,width)&&near(d.h,1.9812)&&near(d.slide,width+.132))
   assert.deepEqual(registered.filter(r=>r[6]===code).map(r=>r.slice(1,3)),[['SaloonSlide','L bulkhead']])
   const start=views[shortcuts.indexOf(key)]
   assert(start&&near(start[1],x)&&near(start[2],-139.145)&&start[5]==='E')
   sys.sync(slides)
   stroke(d)
   assert(!clear(x,-wall,'E'))
   assert(ray(x,d.z+1.1,wall-.4,0,1,.8,slides.children))
   assert(sys.set(d,true))
   sys.advance(1)
   sys.sync(slides)
   assert(!ray(x,d.z+1.1,wall-.4,0,1,.8,slides.children))
   assert(ray(x-d.ux*d.slide,d.z+1.1,wall-.4,0,1,.8,slides.children))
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
   trips(d)
   assert(sys.set(d,false))
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log('512 · E passages at L',{poses,guided,stops,targets,probes,minimum})
