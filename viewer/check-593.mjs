// A single low inspection of the after starboard coal. No path across G.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {views,shortcuts,nav,clear,floor,zone,guidance,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {eye488} from './headroom488.js'
import {stepRoute} from './promenade.js'
import {assets} from './sections.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const d=sys.leaves.find(t=>t.gate593==='X1870')
const X=10.82,C=70.7328,k='ER',Z=-21.35,aisle=69.5628,inside=71.81
const near=(a,b,e=.0001)=>assert(Math.abs(a-b)<e,[a,b])
assert(d&&d.family==='CoalSlide593'&&d.level===k&&d.ux===1)
near(d.s,C-.074);near(d.x,X);near(d.w,.8382);near(d.h,1.524);near(d.lift,1.59)
const [,x,y,yaw,pitch,level]=views[shortcuts.indexOf('COAL593')]
near(x,X);near(-y,aisle);assert.equal(level,k)
assert.match(zone(X,-inside,k),/aft starboard bunker/)
assert.match(guidance({x,y,level}),/coal slide/)
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(2,-22,67),new Vector3(12,-15,74))
const name=m=>m.userData.name||m.parent?.userData.name||''
for(const f of assets){
 const raw=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   if(name(m).includes('.CoalSlide593.')){
     assert(sys.bind(moving,name(m),m.geometry,m.material))
     return
   }
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   m.material.side=DoubleSide
   fixed.push(m)
 })
}
sys.sync(moving)
const points=[]
for(const batch of moving.userData.doors)for(const {leaf,start,end} of batch.ranges){
 assert.equal(leaf,d)
 points.push(...batch.original.subarray(start,end))
}
const part=new BufferGeometry()
part.setAttribute('position',new Float32BufferAttribute(points,3))
part.computeBoundingBox()
const {min,max}=part.boundingBox
near(max.x-min.x,d.w+.054)
near(max.y-min.y,d.h)
for(let i=0;i<=64;i++){
 const pose=new Matrix4().makeTranslation(0,d.lift*i/64,0)
 const collisions=fixed.filter(m=>m.geometry.boundsTree.intersectsGeometry(part,m.matrixWorld.clone().invert().multiply(pose)))
 assert.deepEqual(collisions.map(name),[])
}
function at(x,s){return {x,y:-s,level:k}}
function ray(origin,dir,reach,objects=fixed){
 return new Raycaster(origin,dir,0,reach).intersectObjects(objects,false)[0]
}
function sight(open){
 sys.sync(moving)
 const dir=new Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
 for(const h of [1.15,1.65]){
   const start=new Vector3(x,Z+h,aisle)
   const hit=ray(start,dir,4,[...fixed,...moving.children])
   assert(hit)
   if(open){
     assert(name(hit.object).includes('CoalGuide593'))
     assert(hit.point.z>C+1.58&&hit.point.z<C+1.71)
   }else near(hit.point.z,d.s,.05)
 }
 for(const side of [-1,1])for(const dx of [-.39,0,.39])for(const h of [.06,.76,1.49]){
   const hit=ray(new Vector3(X+dx,Z+h,C-.50*side),new Vector3(0,0,side),1,[...fixed,...moving.children])
   assert.equal(!hit,open,[side,dx,h])
 }
}
// A head on the slide, floors throughout the bay, and a closed back.
near(ray(new Vector3(X,Z+.05,C),new Vector3(0,1,0),2).point.y,Z+1.524)
assert(!clear(X,-(C+1.62),k)&&!clear(X,-73.3828,k))
const back=ray(new Vector3(X,Z+1.53,inside),new Vector3(0,0,1),2)
assert(back&&name(back.object).includes('CoalGuide593')&&back.point.z<C+1.71)
let probes=0,steps=0,guided=0
function body(p){
 const s=-p.y
 near(floor(p.x,p.y,k),Z)
 near(eye488(p,1.15),1.15)
 const crown=eye488(p,1.65)+.17
 assert(crown<=1.821&&crown>=1.409)
 for(const dx of [-.21,0,.21])for(const ds of [-.21,0,.21]){
   const origin=new Vector3(p.x+dx,Z+.04,s+ds)
   near(ray(origin,new Vector3(0,-1,0),.08).point.y,Z)
   const hit=ray(origin,new Vector3(0,1,0),crown-.04,[...fixed,...moving.children])
   assert(!hit,[p.x,s,dx,ds,hit&&name(hit.object)])
   probes++
 }
}
useDoorCollision(sys.blocks)
try{
 sight(false)
 assert(!clear(X,-d.s,k))
 for(const side of [-1,1])for(const h of [1.15,1.65]){
   const eye={x:X,z:side>0?aisle:inside,y:Z+h}
   assert.equal(sys.target(eye,{x:0,z:side},k),d)
 }
 assert(sys.set(d,true))
 sys.advance(1)
 sight(true)
 const visitor={x:X,z:d.s,y:Z+1.24}
 assert(!sys.set(d,false,visitor))
 // Follow the firing aisle, cross the low slide and check the last
 // standing positions on each side of the bay beneath the coal.
 for(let i=0;i<=165;i++)body(at(2.794+(X-2.794)*i/165,aisle))
 for(let i=0;i<=90;i++)for(const r of [-.16,0,.16])body(at(X+r,aisle+(inside-aisle)*i/90))
 for(let i=0;i<=20;i++)for(let j=0;j<=25;j++)body(at(X-.44+.88*i/20,C+.32+1.02*j/25))
 near(eye488(at(X,C),1.65),1.24)
 near(eye488(at(X,inside),1.65),1.65)
 for(const hz of [20,30,60])for(const speed of [1,3,6])for(const side of [-1,1]){
   const path=[[2.794,aisle],[X,aisle],[X,inside]]
   if(side<0)path.reverse()
   const p=at(...path[0])
   for(const [u,v] of path.slice(1)){
     const dx=u-p.x,dy=-v-p.y,seconds=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(seconds*hz)
     for(let j=0;j<count;j++){
       walk(p,1,0,Math.atan2(dx,dy),seconds/count,speed)
       assert(p.level===k&&clear(p.x,p.y,k))
       steps++
     }
     near(p.x,u);near(-p.y,v)
   }
   assert(sys.set(d,false))
   sys.advance(1)
   const route=path.slice(0,-1).reverse().map(([u,v])=>[u,v,k])
   let waits=0,ticks=0
   while(route.length){
     const tick=stepRoute(p,route,1/hz,speed,sys)
     assert(!tick.blocked&&!tick.to&&++ticks<2000)
     if(tick.waiting)waits++
     sys.advance(1/hz)
   }
   assert(waits&&d.progress===1)
   near(p.x,path[0][0]);near(-p.y,path[0][1])
   guided++
 }
}finally{useDoorCollision(null)}
console.log({probes,steps,guided})
const data=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const link=data.links.find(o=>o.id==='X1870')
assert.deepEqual(link.spaces,['Hold010','Hold009'])
assert.deepEqual(link.points,[['Hold',C,d.x,k]])
assert.deepEqual(data.spaces.find(o=>o.id==='Orlop012').access,['X270','X271','X272'])
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const root=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
assert(root>=0)
const reached=new Set([root])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
assert([...reached].some(i=>graph[i][2]===k&&Math.hypot(graph[i][0]/10-X,graph[i][1]/10-inside)<.08))
