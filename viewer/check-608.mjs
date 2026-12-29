// D surgery and the closed No. 6 cargo trunk. The stair serves the rooms.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {views,shortcuts,q,nav,clear,floor,zone,useDoorCollision,walk,travelSpeed,escapeAt,ladder} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {assets} from './sections.js'
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=sys.leaves.filter(d=>d.family==='AfterAccess')
const [port,star,centre]=doors
const [rear,,axis]=q.lower.aftRooms
const [,hold,a,b,,,u,v,,r]=q.cargo37[5],mid=(u+v)/2
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
assert.equal(doors.length,3)
near(port.x,-axis);near(star.x,axis);near(port.s,rear);near(star.s,rear)
assert.equal(centre.gate608,'X1872')
near(centre.x,0);near(centre.s,200.52)
assert.equal(nav.medical608.length,5)
for(const [label,x,s] of nav.medical608)assert(!clear(x,-s,'V'),label)
// Centre door relative to aft partition on Plate IV and the Titanic detail.
for(const [aft,fore,jamb,latch] of [[909,1008,930,958],[160,459,211,279]]){
 const offset=(.5*(jamb+latch)-aft)/(fore-aft)*(rear-v)
 near(rear-centre.s,offset,.12)
}
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(-4,-11,195),new Vector3(4,-3,203))
const name=m=>m.userData.name||m.parent?.userData.name||m.name||''
for(const f of assets){
 const raw=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   if(/\.(Detail\.DoorTrim\.)?AfterAccess\./.test(name(m))&&!name(m).includes('FixedJamb')){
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
let sides=0,columns=0,steps=0,journeys=0,bodies=0
// The D enclosure has to meet the weather cover without opening any
// passenger floor. The provisional E cover remains over F.
for(let i=-26;i<=26;i++)for(let j=-14;j<=14;j++){
 const x=i/10,t=mid+j/10,e=floor(2.90,-t,'N')
 const bottom=ray(x,e+.30,t,0,-1,0,.12)
 assert(bottom)
 near(bottom.point.y,e+.2032,.005)
 const top=ray(x,e+.30,t,0,1,0,6)
 assert.equal(name(top.object),'shell.Hatch6.iron',[x,t])
 assert(!clear(x,-t,'j')&&!clear(x,-t,'E')&&!clear(x,-t,'N'))
 columns++
}
for(const hand of [-1,1]){
 for(const station of [u+.17,mid,v-.17]){
   for(let i=0;i<=101;i++){
     const h=floor(0,-station,'j')-.30+.030*i
     near(ray(0,h,station,hand,0,0,3).point.x,hand*r)
     sides++
   }
 }
 for(let i=0;i<=101;i++){
   const h=floor(0,-mid,'j')-.26+.029*i
   near(ray(.42,h,mid,0,0,hand,2).point.z,hand<0?u+.012:v-.058)
   sides++
 }
 const pt={x:hand*(r-.32),y:-mid,level:hold}
 assert(!ladder(pt)&&!escapeAt(pt))
}
// Swing every exported part of each door around the production
// hinge. This includes knobs, raised rails, pins and reverse fittings.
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
// Include the liner returns just above and below D's alley walls.
for(const y of [-.22,.04,1.17,2.69]){
 const h=floor(0,-mid,'j')+y
 for(let i=0;i<360;i++){
   const angle=i*Math.PI/180
   const rim=ray(0,h,mid,Math.cos(angle),0,Math.sin(angle),4)
   assert.equal(name(rim.object),'shell.Trunk608.chalk')
 }
}
sys.sync(moving)
function view(code,match){
 const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf(code)]
 assert(clear(x,y,k))
 for(const eye of [1.15,1.65]){
   const hit=ray(x,floor(x,y,k)+eye,-y,Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch),7)
   assert(hit&&match.test(name(hit.object)),[code,eye,hit&&name(hit.object),hit?.point.toArray()])
 }
}
view('HATCH608',/Hatch6\.iron/)
view('WAIT608',/Medical608\.deck/)
view('SURGERY608',/Medical608\.(deck|port)/)
view('AFTERD',/AfterAccess\./)
assert.match(zone(-axis,-centre.s,'V'),/waiting room/)
assert.match(zone(axis,-centre.s,'V'),/surgery/)
function body(x,s){
 const z=floor(x,-s,'V')
 assert(clear(x,-s,'V'),[x,s])
 for(const X of [x-.21,x,x+.21])for(const t of [s-.21,s,s+.21]){
   const below=ray(X,z+.09,t,0,-1,0,.135)
   assert(below,[x,s,X,t])
   near(below.point.y,z,.051)
   const hit=ray(X,z+.09,t,0,1,0,1.77)
   assert(!hit,[x,s,X,t,hit&&name(hit.object)])
   bodies++
 }
}
const path=[[-axis,202.60],[-axis,centre.s],[axis,centre.s],[axis,202.60]]
useDoorCollision(sys.blocks)
try{
 for(const d of doors){
   assert(!clear(d.x,-d.s,'V'))
   for(const dir of [-1,1])for(const h of [1.15,1.65]){
     const dx=d.us*dir,ds=d.ux*dir
     const eye={x:d.x-.56*dx,y:d.z+h,z:d.s-.56*ds}
     assert.equal(sys.target(eye,{x:dx,z:ds},'V'),d)
     assert(ray(eye.x,eye.y,eye.z,dx,0,ds,.7,moving.children))
   }
   sys.set(d,true)
 }
 sys.advance(1)
 sys.sync(moving)
 assert(port.ds>.99&&star.ds>.99&&centre.dx>.99)
 for(const d of doors)assert(!sys.set(d,false,{x:d.x,z:d.s}))
 for(let i=1;i<path.length;i++){
   const [x,s]=path[i-1],[X,S]=path[i]
   for(let j=0;j<=100;j++)body(x+(X-x)*j/100,s+(S-s)*j/100)
 }
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const reverse of [false,true]){
   const [[x,s],...rest]=reverse?[...path].reverse():path
   const p={x,y:-s,level:'V'}
   for(const [X,S] of rest){
     const dx=X-p.x,dy=-S-p.y,sec=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(sec*hz)
     for(let i=0;i<count;i++){
       walk(p,1,0,Math.atan2(dx,dy),sec/count,speed)
       assert.equal(p.level,'V')
       steps++
     }
     near(p.x,X);near(-p.y,S)
   }
   for(const d of doors)assert(sys.set(d,false))
   sys.advance(1)
   const points=[[x,s],...rest.slice(0,-1)].reverse().map(([u,v])=>[u,v,'V'])
   let ticks=0
   while(points.length){
     const tick=stepRoute(p,points,1/hz,speed,sys)
     assert(!tick.blocked&&!tick.to&&++ticks<2000,[speed,hz,reverse,p.x,p.y])
     sys.advance(1/hz)
   }
   near(p.x,x);near(-p.y,s)
   assert(doors.every(d=>d.progress===1))
   journeys++
 }
}finally{useDoorCollision(null)}
console.log('608 · No. 6 and third-class medical circuit',{columns,sides,bodies,poses,journeys,steps})
const read=f=>JSON.parse(readFileSync('docs/spaces/'+f+'.json'))
const atlas=read('manifest'),link=id=>atlas.links.find(o=>o.id===id)
assert.equal(link('X337').kind,'proposed')
assert.deepEqual(link('X1872').spaces,['D067','D069'])
for(const [id,room,d] of [['X1250','D067',port],['X1252','D069',star]]){
 assert.deepEqual(link(id).spaces,['D057',room])
 near(link(id).points[0][2],d.x)
 const obj=atlas.spaces.find(o=>o.id===room)
 assert(obj.access.includes('X1872'))
 assert.equal(obj.name,d.label)
}
const graph=read('paths37')
const root=graph.findIndex(([x,t,k])=>x===0&&t===-113&&k==='U')
assert(root>=0)
const reached=new Set([root])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
assert([...reached].some(i=>graph[i][2]==='V'&&Math.hypot(graph[i][0]/10,graph[i][1]/10-centre.s)<.55))
const cargo=graph.filter(([x,t,k])=>k===hold&&a<t/10&&t/10<b)
assert(cargo.length&&cargo.every(row=>row.slice(4).every(i=>graph[i][2]===hold)))
