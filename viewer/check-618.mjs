// 14b. Two separate doors to starboard and one door to port.
// Test the landing and both turns with the actual fitted leaves.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {views,shortcuts,nav,zone,clear,floor,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {assets} from './sections.js'
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=sys.leaves.filter(d=>d.gate618||['X344','X345'].includes(d.gate55))
const ids=['X344','X345','X1875']
assert.deepEqual(doors.map(d=>d.gate618||d.gate55),ids)
const X=9.015,S=157.85
const alley=sys.leaves.find(d=>d.stop618)
assert.equal(alley?.label,'Starboard surgery')
const access=[...doors,alley,sys.leaves.find(d=>d.gate55==='X806')]
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
for(const [i,d] of doors.entries()){
 near(d.x,[-7.68,7.68,X][i]);near(d.s,S)
 assert.equal(d.ux,[-1,1,-1][i])
 assert.equal(d.ux*d.turn,-1)
}
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(-13,-5,155),new Vector3(13,-1,161))
const name=m=>m.userData.name||m.parent?.userData.name||m.name||''
for(const f of assets){
 const raw=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const bb=new Box3().setFromObject(m)
   if(!bounds.intersectsBox(bb))return
   if(/\.(Detail\.DoorTrim\.)?(Panel55)\./.test(name(m))&&!name(m).includes('FixedJamb')){
     assert(sys.bind(moving,name(m),m.geometry,m.material))
     return
   }
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   m.material.side=DoubleSide
   fixed.push(m)
 })
}
const all=[...fixed,...moving.children]
const ray=(x,h,s,dx,dy,ds,d,objects=all)=>new Raycaster(new Vector3(x,h,s),new Vector3(dx,dy,ds).normalize(),0,d).intersectObjects(objects,false)[0]
let poses=0
for(const d of doors){
 const points=[]
 for(const batch of moving.userData.doors)for(const {leaf,start,end} of batch.ranges){
   if(leaf===d)points.push(...batch.original.subarray(start,end))
 }
 assert(points.length)
 const part=new BufferGeometry()
 part.setAttribute('position',new Float32BufferAttribute(points,3))
 for(let i=0;i<=90;i++){
   const pose=new Matrix4().makeTranslation(d.hx,0,d.hs)
     .multiply(new Matrix4().makeRotationY(d.turn*i*Math.PI/180))
     .multiply(new Matrix4().makeTranslation(-d.hx,0,-d.hs))
   for(const m of fixed){
     const hit=m.geometry.boundsTree.intersectsGeometry(part,m.matrixWorld.clone().invert().multiply(pose))
     assert(!hit,[d.label,i,name(m)])
   }
   poses++
 }
}
sys.sync(moving)
const paths=[
 [[X,150.84,'d'],[X,155.53,'C'],[X,159.18,'C'],[11.95,159.18,'C'],[11.95,162.60,'C'],[7.68,162.60,'C']],
 ...[-1,1].map(hand=>[[hand*7.68,156.18,'C'],[hand*7.68,159.18,'C'],[hand*11.95,159.18,'C']]),
 ...[-1,1].flatMap(hand=>[158.36,160.05].map(s=>[[hand*8.0,s,'C'],[hand*10.35,s,'C']]))
]
let journeys=0,probes=0,minimum=Infinity
useDoorCollision(sys.blocks)
try{
 for(const code of ['RETURN618','R9']){
   const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf(code)]
   assert(clear(x,y,k),code)
   for(const eye of [1.15,1.65]){
     if(code==='RETURN618')for(const d of doors.slice(1)){
       const v=new Vector3(d.x-x,d.z+1.07-floor(x,y,k)-eye,S+y)
       const centre=ray(x,floor(x,y,k)+eye,-y,...v,v.length()+.07)
       assert(centre&&moving.children.includes(centre.object),[d.x,eye,centre&&name(centre.object)])
       near(Math.atan2(v.x,-v.z),yaw,.18)
     }
     const hit=ray(x,floor(x,y,k)+eye,-y,Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch),8)
     assert(hit&&hit.distance>.26,[code,eye,hit&&name(hit.object)])
   }
 }
 for(const d of doors){
   assert(!clear(d.x,-S,'C'))
   for(const dir of [-1,1])for(const eye of [1.15,1.65]){
     const pos={x:d.x,y:d.z+eye,z:S-.50*dir}
     assert.equal(sys.target(pos,{x:0,z:dir},'C'),d,d.label)
     assert(ray(pos.x,pos.y,pos.z,0,0,dir,.7,moving.children))
   }
   // Check the head and both stops beside the closed panel.
   for(const edge of [-1,1])for(const h of [.18,1.15,1.65]){
     const x=d.x+edge*(d.w/2+.023)
     assert(ray(x,d.z+h,S-.24,0,0,1,.48,fixed),[d.label,edge,h])
   }
   assert(ray(d.x,d.z+2.115,S-.24,0,0,1,.48,fixed))
   sys.set(d,true)
 }
 sys.set(alley,true)
 sys.advance(1);sys.sync(moving)
 near(alley.angle,172*Math.PI/180)
 // The folded alley leaf must leave both fore-and-aft paths usable.
 for(const x of [X,7.68])for(let j=0;j<=60;j++)assert(clear(x,-155.05-j*.03,'C'),[x,j])
 for(const d of doors){
   assert(clear(d.x,-S,'C'))
   for(let j=-5;j<=5;j++)for(let i=0;i<=25;i++){
     const x=d.x+j*.049,s=i===25?S-.059:S-.39+i*.051
     const z=floor(x,-s,'C')
     const t=ray(x,z+.2,s,0,-1,0,.39,fixed)
     assert(t,[x,s,z])
     const top=ray(x,t.point.y+.010,s,0,1,0,4,all)
     assert(top,[x,s,z])
     const room=top.point.y-t.point.y
     assert(room>1.97,[x,s,room,name(top.object)])
     minimum=Math.min(room,minimum)
     probes++
   }
 }
 // Check both former partitions at skirting, chair and walking heights.
 for(const hand of [-1,1]){
   assert.equal(zone(hand*6,-159.18,'C'),'C Deck · open promenade return')
   assert(!clear(hand*5.955,-160.505,'C'))
   assert(!clear(hand*3.06,-159.18,'C'))
   // Six chords on each fitted quarter circle, including the plinth.
   for(let i=0;i<6;i++){
     const a=(i+.5)*Math.PI/12,u=hand*Math.sin(a),v=-Math.cos(a)
     const x=hand*8.55+.8*u,s=160.805+.8*v
     const z=floor(x,-s,'C')
     const wall=ray(x,z+1.15,s,-u,0,-v,.8,fixed)
     assert(wall&&name(wall.object)==='shell.chalk',[hand,i,wall&&name(wall.object)])
     near(wall.distance,.8-(.355+.005*(i+.5)/6)*Math.cos(Math.PI/24),.002)
     const trim=ray(x,z+.083,s,-u,0,-v,.8,fixed)
     assert(trim&&name(trim.object).includes('Returns.C.port')&&trim.distance<wall.distance,[hand,i,trim&&name(trim.object)])
   }
   for(const s of [158.32,159.18,160.05])for(const h of [.07,.17,1.15,1.65]){
     assert(!ray(hand*8.40,floor(hand*8.85,-s,'C')+h,s,hand,0,0,.76,fixed),[hand,s,h])
   }
 }
 for(const path of paths)for(const speed of [1,3,6])for(const hz of [20,30,60])for(const reverse of [false,true]){
   const [[x,s,level],...rest]=reverse?[...path].reverse():path
   const p={x,y:-s,level}
   // Test the forward part of the return with the doors shut.
   // An open panel projects into this strip.
   for(const d of access)sys.set(d,paths.indexOf(path)<3)
   sys.advance(1)
   for(const [u,v,k] of rest){
     const dx=u-p.x,dy=-v-p.y,sec=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(sec*hz)
     for(let i=0;i<count;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),sec/count,speed))
     near(p.x,u);near(-p.y,v);assert.equal(p.level,k)
   }
   for(const d of access)sys.set(d,false)
   sys.advance(1)
   const points=[[x,s,level],...rest.slice(0,-1)].reverse()
   let ticks=0
   while(points.length){
     const tick=stepRoute(p,points,1/hz,speed,sys)
     assert(!tick.blocked&&!tick.to&&++ticks<4000,[speed,hz,reverse,p.x,p.y,p.level])
     sys.advance(1/hz)
   }
   near(p.x,x);near(-p.y,s);assert.equal(p.level,level)
   journeys++
 }
}finally{useDoorCollision(null)}
console.log('618 · C promenade returns',{poses,journeys,probes,minimum})
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const link=id=>atlas.links.find(o=>o.id===id)
assert.deepEqual(link('X1875').spaces,['C379','C053'])
assert.equal(link('X1875').kind,'door')
for(const id of ['X346','X347'])assert.equal(link(id).width,2.50)
for(const id of ['X1153','X1154','X1190','X1191'])assert.equal(link(id).kind,'review')
const root=graph.findIndex(([x,t,k])=>x===0&&t===-113&&k==='U')
assert(root>=0)
function component(start){
 const seen=new Set([start])
 for(const i of seen)for(const j of graph[i].slice(4))seen.add(j)
 return seen
}
const main=component(root)
// Survey compression can retain only the two ends of a straight
// metre. Measure against the actual segment in the main component.
for(const [x,s,k] of paths.slice(0,3).flat()){
 const point=new Vector3(x,0,s)
 assert([...main].some(i=>{
   const [a,b,l,,...next]=graph[i]
   if(l!==k)return false
   const start=new Vector3(a/10,0,b/10)
   if(start.distanceTo(point)<.12)return true
   return next.some(j=>{
     const [u,v,m]=graph[j]
     if(m!==k)return false
     const span=new Vector3(u/10,0,v/10).sub(start)
     if(!span.lengthSq())return false
     const t=point.clone().sub(start).dot(span)/span.lengthSq()
     return t>0&&t<1&&start.clone().addScaledVector(span,t).distanceTo(point)<.12
   })
 }),[x,s,k])
}
