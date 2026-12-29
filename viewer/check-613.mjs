// C surgery to D hospital. The after hold remains sealed.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {views,shortcuts,q,nav,clear,floor,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {assets} from './sections.js'
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=sys.leaves.filter(d=>d.gate613||d.label==='Starboard surgery'||d.label==='Isolation ward')
const stair=nav.stairs.findIndex(row=>row[0]==='Hospital')
const X=9.015,A=151.50,B=154.38
assert.deepEqual(nav.stairs[stair],['Hospital','d','C',X,A,B,1.24])
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
assert.equal(doors.length,3)
near(floor(X,-A,'d'),floor(X,-A,stair))
near(floor(X,-B,'C'),floor(X,-B,stair))
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(7,-8,149),new Vector3(13,-1,158))
const cargoBounds=new Box3(new Vector3(-1.2,-18.6,193.4),new Vector3(-.3,-16.4,194.8))
const name=m=>m.userData.name||m.parent?.userData.name||m.name||''
for(const f of assets){
 const raw=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const bb=new Box3().setFromObject(m)
   if(!bounds.intersectsBox(bb)&&!cargoBounds.intersectsBox(bb))return
   if(/\.(Detail\.DoorTrim\.)?(ServiceLeaf|RoomLeaf)\./.test(name(m))&&!name(m).includes('FixedJamb')){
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
 for(let i=0;i<=(d.stop618??90);i++){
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
 [[7.34,150.84,'d'],[X,150.84,'d'],[X,155.53,'C'],[11.38,155.53,'C']],
 [[10.31,153.145,'d'],[10.31,150.84,'d'],[X,150.84,'d'],[X,155.53,'C'],[7.68,155.53,'C']],
 [[7.68,155.53,'C'],[11.38,155.53,'C']],
 ...[-.22,.22].map(dx=>[[X+dx,151.14,'d'],[X+dx,154.74,'C']])
]
let journeys=0,probes=0,minimum=Infinity
useDoorCollision(sys.blocks)
try{
 for(const code of ['CLINIC613','STAIR613','ROOM613','ISOLATION']){
   const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf(code)]
   assert(clear(x,y,k),code)
   for(const eye of [1.15,1.65]){
     const hit=ray(x,floor(x,y,k)+eye,-y,Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch),8)
     assert(hit&&hit.distance>.26,[code,eye,hit&&name(hit.object)])
   }
 }
 for(const d of doors){
   const level=d.level||'C'
   assert(!clear(d.x,-d.s,level))
   for(const dir of [-1,1])for(const eye of [1.15,1.65]){
     const pos={x:d.x-.50*dir,y:d.z+eye,z:d.s}
     assert.equal(sys.target(pos,{x:dir,z:0},level),d,d.label)
     assert(ray(pos.x,pos.y,pos.z,dir,0,0,.7,moving.children))
   }
   sys.set(d,true)
 }
 sys.advance(1);sys.sync(moving)
 // The C-93 side stays closed. A low stair tread may run under it.
 for(let i=0;i<15;i++){
   const s=A+(B-A)*(i+.5)/15,h=floor(X,-s,stair)
   const t=ray(X,h+.25,s,0,-1,0,.4)
   assert(t&&name(t.object)==='shell.Hospital613.deck',[i,t&&name(t.object)])
   near(t.point.y-h,.09655,.003)
   if(s>152.04)assert(!clear(X,-s,'C'))
   assert(!clear(X,-s,'d'))
 }
 // C-93 retains its deck under the berth and its after wall. The
 // C opening ends before the old division and now has closed reveals.
 for(const s of [151.64,151.79,151.88,151.98]){
   const z=floor(X,-s,'C')
   const hit=ray(X,z-.06,s,0,-1,0,.090,fixed)
   assert(hit&&name(hit.object)==='shell.deck',[s,hit&&name(hit.object)])
   near(hit.point.y,z-.12,.014)
 }
 for(const dir of [-1,1]){
   const s=(A+B)/2,z=floor(X,-s,stair)
   const rail=ray(X,z+.92,s,dir,0,0,.62,fixed)
   assert(rail&&name(rail.object)==='shell.Hospital613.deck')
   const side=ray(X,z+.66,s,dir,0,0,.72,fixed)
   assert(side&&name(side.object)==='shell.chalk')
   assert(!clear(X+.40*dir,-s,stair))
 }
 for(let j=-7;j<=7;j++)for(let i=0;i<=180;i++){
   const x=X+j*.060,s=A-.35+(B-A+.70)*i/180
   const z=floor(x,-s,s<A?'d':s>B?'C':stair)
   const t=ray(x,z+.245,s,0,-1,0,.32,fixed)
   assert(t,[x,s,z])
   const top=ray(x,t.point.y+.008,s,0,1,0,6,fixed)
   assert(top,[x,s,z])
   const room=top.point.y-t.point.y
   assert(room>1.84,[x,s,room,name(top.object)])
   minimum=Math.min(room,minimum)
   probes++
 }
 for(const path of paths)for(const speed of [1,3,6])for(const hz of [20,30,60])for(const reverse of [false,true]){
   const [[x,s,level],...rest]=reverse?[...path].reverse():path
   const p={x,y:-s,level}
   for(const d of doors)sys.set(d,true)
   sys.advance(1)
   for(const [u,v,k] of rest){
     const dx=u-p.x,dy=-v-p.y,sec=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(sec*hz)
     for(let i=0;i<count;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),sec/count,speed))
     near(p.x,u);near(-p.y,v);assert.equal(p.level,k)
   }
   for(const d of doors)sys.set(d,false)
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
console.log('613 · Medical route',{poses,journeys,probes,minimum})
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const link=id=>atlas.links.find(o=>o.id===id)
for(const [id,a,b] of [['X1873','D080','C379'],['X1874','C379','C259'],['X573','C046','C379'],['X819','D080','D043']]){
 assert.deepEqual(link(id).spaces,[a,b])
}
assert.equal(link('X337').kind,'proposed')
const root=graph.findIndex(([x,t,k])=>x===0&&t===-113&&k==='U')
assert(root>=0)
function component(start){
 const seen=new Set([start])
 for(const i of seen)for(const j of graph[i].slice(4))seen.add(j)
 return seen
}
const main=component(root)
for(const [x,s,k] of paths.slice(0,3).flat()){
 assert([...main].some(i=>graph[i][2]===k&&Math.hypot(graph[i][0]/10-x,graph[i][1]/10-s)<.18),[x,s,k])
}
assert([...main].some(i=>graph[i][2]===stair))
// Test both sides of the shortest apparent gap in the earlier Orlop survey.
// Cargo is separated from No. 5 by O, even with the tunnel door open.
const hold=graph.findIndex(([x,s,k])=>k==='AftStore'&&s>1944)
assert(hold>=0&&!main.has(hold))
const rear=component(hold),front=[...main].filter(i=>graph[i][2]==='AftStore')
let best=Infinity,pair
for(const i of rear){
 const [x,s,k]=graph[i]
 assert(k==='AftStore'&&s>1940)
 for(const j of front){
   const [u,t]=graph[j],gap=Math.hypot(u-x,t-s)/10
   if(gap<best){best=gap;pair=[x/10,s/10,u/10,t/10]}
 }
}
const [x,s,u,t]=pair
assert(s>194.0836&&t<194.0836)
assert(!clear(u,-194.0836,'AftStore'))
for(let i=0;i<35;i++)for(const dir of [-1,1]){
 const h=q.levels.AftStore+.05+.05*i
 const pos=new Vector3(dir<0?x:u,h,dir<0?s:t)
 const vector=new Vector3(dir*(x-u),0,dir*(s-t)).normalize()
 const hits=new Raycaster(pos,vector,0,best).intersectObjects(fixed,false)
 for(const [id,station] of [[5,194],[6,194.17]])assert(
   hits.some(g=>name(g.object)==='shell.Hold'+id+'.chalk'&&Math.abs(g.point.z-station)<.001),[dir,h,id])
 assert(hits.some(g=>name(g.object).includes('.Brine165.chalk')))
}
console.log('Separate aft cargo inspection',{nodes:rear.size,pair,best})
