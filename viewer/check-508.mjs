// Verify each J door against the exported shell and registered service returns.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,DoubleSide,Float32BufferAttribute,Group,Matrix4,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {guidance,nav,views,shortcuts,floor,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const {links,bulkheads:{J}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const read=name=>readFileSync('docs/spaces/'+name,'utf8').trim().split('\n').map(r=>r.split(','))
const doors=read('doors32.csv'),slides=new Group(),fixed=[]
const wall=109.74,near=(a,b,e=.0001)=>Math.abs(a-b)<e
assert(near(wall-J,.6956))
const bounds=new Box3(new Vector3(-10,-15,108),new Vector3(10,-10,111))
for(const stem of ['shell','amidships','fine-amidships']){
 const data=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const name=m.userData.name||m.parent?.userData.name||''
   if(name.includes('.SaloonSlide.')){
     assert(sys.bind(slides,name,m.geometry,m.material))
   }else if(bounds.intersectsBox(new Box3().setFromObject(m))){
     m.geometry.boundsTree=new MeshBVH(m.geometry)
     m.raycast=acceleratedRaycast
     m.material.side=DoubleSide
     fixed.push(m)
   }
 })
}
const ray=(x,y,z,dy,dz,length,objects=fixed)=>new Raycaster(new Vector3(x,y,z),new Vector3(0,dy,dz),0,length).intersectObjects(objects,false)[0]
const pair=sys.leaves.filter(d=>d.gate508)
assert.equal(pair.length,2)
assert.deepEqual(links.filter(o=>o.kind==='bulkhead'&&o.name==='J bulkhead'&&o.points[0][0]==='F').map(o=>o.id),['X161','X162'])
assert.deepEqual(doors.filter(r=>['X1853','X1854'].includes(r[6])).map(r=>[r[0],r[3],r[4]]),[['929','5.240','110.920'],['1371','5.240','114.020']])
let walked=0,probes=0,minimum=Infinity
function stroke(d,j){
 const xyz=[]
 for(const item of slides.userData.doors)for(const {leaf,start,end} of item.ranges)
   if(leaf===d)xyz.push(...item.original.subarray(start,end))
 const part=new BufferGeometry()
 part.setAttribute('position',new Float32BufferAttribute(xyz,3))
 part.computeBoundingBox()
 const {min,max}=part.boundingBox
 assert(near(min.x,d.x-.4932)&&near(max.x,d.x+.4932)&&near(min.y,d.z+.019))
 assert(near((j>0?min.x:-max.x)+d.slide-6.91-d.w/2,.096))
 const stationary=fixed.filter(m=>!(m.userData.name||m.parent?.userData.name||'').includes('.SaloonGuide.buff'))
 for(let i=0;i<=53;i++)for(const m of stationary){
   const pose=m.matrixWorld.clone().invert().multiply(new Matrix4().makeTranslation(j*d.slide*i/53,0,0))
   assert(!m.geometry.boundsTree.intersectsGeometry(part,pose),[d.gate508,i,m.userData.name])
 }
}
function walk(d,j,offset){
 const path=[[6.91,97.095],[6.91,109.12],[6.91+offset,109.12],[6.91+offset,110.11],[4.32,110.11],[4.32,119.30]]
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const rev of [true,false]){
   assert(sys.set(d,false))
   sys.advance(1)
   const points=(rev?path.slice().reverse():path).map(([u,s])=>[u*j,s,'m'])
   const [x,s]=points.shift(),p={x,y:-s,level:'m'}
   let waits=0,ticks=0
   while(points.length){
      const result=stepRoute(p,points,1/hz,speed,sys)
      assert(!result.blocked&&!result.to&&++ticks<3000,JSON.stringify([p,points]))
      if(result.waiting)waits++
      sys.advance(1/hz)
   }
   assert(waits>0&&d.progress===1&&pair.find(o=>o!==d).progress===0)
   walked++
 }
}
useDoorCollision(sys.blocks)
try{
 for(const [i,d] of pair.entries()){
   const j=i?1:-1,code=i?'X162':'X161',x=j*6.91,gate=links.find(o=>o.id===code)
   assert.deepEqual(gate.points,[['F',wall,x,'m']])
   assert.deepEqual(gate.spaces,i?['F046','F051']:['F045','F049'])
   assert(near(d.x,x)&&near(d.s,wall-.115)&&d.ux===-j&&d.gate508===code&&d.level==='m')
   assert(near(d.w,.9144)&&near(d.h,1.9812)&&near(d.slide,1.0464))
   assert.deepEqual(doors.filter(r=>r[6]===code).map(r=>r.slice(0,3)),[[String(1618+i),'SaloonSlide','J bulkhead']])
   const start=views[shortcuts.indexOf(i?'FGALLEY':'FPORT508')]
   assert.match(guidance({x:start[1],y:start[2],level:start[5]}),i?/galley/:/pantry/)
   assert(start&&near(start[1],x)&&near(start[2],-107.80)&&start[5]==='m')
   for(const u of [4.32,5.78,8.5344,10])for(const h of [.1,1.15,1.65]){
      assert(!clear(u*j,-wall,'m'))
      const hit=ray(u*j,floor(u*j,-wall,'m')+h,wall+.3,0,-1,.6)
      assert(near(hit?.point.z,wall+.048,.001),[u,h,hit?.point.z])
   }
   for(const sign of [-1,1])for(const h of [1.15,1.65])
      assert(sys.target({x,z:d.s+sign*.42,y:d.z+h},{x:0,z:-sign},'m')===d)
   sys.sync(slides)
   stroke(d,j)
   assert(!clear(x,-wall,'m'))
   assert(ray(x,d.z+1.1,wall-.4,0,1,.8,slides.children))
   assert(sys.set(d,true))
   sys.advance(1)
   sys.sync(slides)
   assert(!ray(x,d.z+1.1,wall-.4,0,1,.8,slides.children))
   assert(ray(x+j*d.slide,d.z+1.1,wall-.4,0,1,.8,slides.children))
   assert(!sys.set(d,false,{x,z:d.s,y:d.z+1.5}))
   const sill=ray(x,d.z+.08,d.s,-1,0,.16),lintel=ray(x,d.z+.10,wall,1,0,2.2)
   assert(near(sill?.point.y,d.z+.018,.001)&&near(lintel?.point.y-sill.point.y,d.h,.001))
   for(let n=0;n<=60;n++)for(const h of [-.21,0,.21]){
     const s=n<30?109.12+.99*n/30:110.11+h
     const u=j*(n<30?6.91+h:6.91-2.59*(n-30)/30)
     const z=floor(u,-s,'m'),base=ray(u,z+.08,s,-1,0,.16),top=ray(u,z+.08,s,1,0,3)
     assert(clear(u,n<30?-s:-110.11,'m'),[u,s])
     assert(near(base?.point.y,z,.04)&&top?.point.y-base.point.y>=1.82,[s,u,z,base?.point.y,top?.point.y])
     minimum=Math.min(minimum,top.point.y-base.point.y)
     probes++
   }
   for(const h of [-.21,-.14,-.07,0,.07,.14,.21])walk(d,j,h)
   assert(sys.set(d,false))
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log('J service doors',walked,'directed walks',probes,'head probes',minimum,'minimum clearance')
