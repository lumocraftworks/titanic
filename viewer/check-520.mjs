// Refrigerator access above the machinery door at N. Scan room and atlas
// geometry independently of the trial clear dimensions and simulated duck.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {views,shortcuts,nav,clear,floor,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {eye488} from './headroom488.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const d=sys.leaves.find(t=>t.gate520==='X174')
const {links,bulkheads:{N}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const gate=links.find(t=>t.id==='X174')
const x=-1.2192,k='AftStore',z=-18.45
const near=(a,b,e=.0001)=>Math.abs(a-b)<e
assert.deepEqual(gate.spaces,['Orlop022','Orlop025'])
assert.deepEqual(gate.points,[['Orlop',N,x,k]])
assert.equal(links.filter(o=>o.kind==='bulkhead'&&o.points.some(([l,s])=>l==='Orlop'&&near(s,N))).length,1)
assert(near(d.x,x)&&near(d.s,N+.115)&&near(gate.width,.9144)&&near(d.z,z))
assert(d.level===k&&d.ux===-1&&near(d.w,gate.width)&&near(d.h,1.6002)&&near(d.slide,1.0464))
const rows=readFileSync('docs/spaces/doors32.csv','utf8').trim().split('\n').map(row=>row.split(','))
assert.deepEqual(rows.filter(r=>r[6]==='X174').map(r=>r.slice(0,3)),[['1624','SaloonSlide','Orlop · N bulkhead']])
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(-3,-19,176),new Vector3(1,-15,180))
const name=m=>m.userData.name||m.parent?.userData.name||''
for(const f of ['shell','after','fine-after','stern','fine-stern']){
 const raw=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   if(sys.bind(moving,name(m),m.geometry,m.material))return
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   m.material.side=DoubleSide
   fixed.push(m)
 })
}
function ray(mesh,u,h,s,y,dz,length){
 return new Raycaster(new Vector3(u,h,s),new Vector3(0,y,dz),0,length).intersectObjects(mesh,false)[0]
}
function plate(u,present){
 for(const dir of [-1,1])for(const dx of [-.38,0,.38])for(const h of [.15,.88,1.58]){
   const hit=ray(moving.children,u+dx,z+h,N-dir*.4,0,dir,.8)
   assert.equal(!!hit,present,[u,dx,h,dir])
 }
}
function stroke(){
 const points=[]
 for(const batch of moving.userData.doors)for(const {leaf,start,end} of batch.ranges){
   if(leaf===d)points.push(...batch.original.subarray(start,end))
 }
 const part=new BufferGeometry()
 part.setAttribute('position',new Float32BufferAttribute(points,3))
 part.computeBoundingBox()
 const {min,max}=part.boundingBox
 assert(near(max.x-min.x,.9864)&&near(min.x,x-.4932)&&near(min.y,z+.019))
 assert(near(min.x+d.slide-(x+d.w/2),.096))
 // The brass pinions engage the moving racks. The iron spindle, frame,
 // outer skin and the new pocket must stay clear throughout the stroke.
 const bodies=fixed.filter(m=>!name(m).includes('.SaloonGuide.buff'))
 for(let j=0;j<=53;j++){
   const pose=new Matrix4().makeTranslation(d.slide*j/53,0,0)
   const blocked=bodies.filter(m=>m.geometry.boundsTree.intersectsGeometry(part,m.matrixWorld.clone().invert().multiply(pose)))
   assert(!blocked.length,[j,...blocked.map(name)])
 }
}
const at=(u,s)=>({x:u,y:-s,level:k})
let count=0,walks=0,guided=0,head=Infinity,through=0
function travel(offset){
 const path=[[-1.42,174.78],[-1.42,176.605],[x+offset,176.605],[x+offset,178.54],[-1.8,178.54],[-1.8,186]]
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const line of [path,[...path].reverse()]){
   const [[a,b],...steps]=line
   const p=at(a,b)
   for(const [u,v] of steps){
     const dx=u-p.x,dy=-v-p.y,dt=Math.hypot(dx,dy)/travelSpeed(speed),frames=Math.ceil(dt*hz)
     for(let j=0;j<frames;j++)assert(!walk(p,1,0,Math.atan2(dx,dy),dt/frames,speed))
     assert(p.level===k&&Math.hypot(p.x-u,p.y+v)<.001,JSON.stringify({p,u,v}))
   }
   walks++
   sys.set(d,false)
   sys.advance(1)
   const back=line.slice(0,-1).reverse().map(([u,v])=>[u,v,k])
   let ticks=0,waits=0
   while(back.length){
     const tick=stepRoute(p,back,1/hz,speed,sys)
     assert(!tick.blocked&&!tick.to&&++ticks<2000,JSON.stringify([p,back]))
     if(tick.waiting)waits++
     sys.advance(1/hz)
   }
   assert(waits&&d.progress===1&&near(p.x,a)&&near(p.y,-b))
   guided++
 }
}
// Walk the complete G stair or starboard vestibule route to the brine
// panel and back. Starting each walk shut detects opening the wrong door.
function integrated(){
 const base=nav.lowerPaths.find(line=>line[0][2]==='i'&&line.at(-1)[2]===k)
 const starboard=nav.cross519.slice(2).reverse()
 const port=[...base,...nav.cross519.slice(1,3)]
 const other=sys.leaves.filter(o=>o.gate519)
 assert.equal(other.length,2)
 assert.deepEqual(port.at(-1),nav.pass520[0])
 assert.deepEqual(starboard.at(-1),nav.pass520[0])
 let trips=0
 for(const start of [port,starboard]){
   const path=[...start,...nav.pass520.slice(1),[-1.8,192.25,k],[-1.32,192.25,k],[-1.32,193.46,k]]
   for(const speed of [1,3,6])for(const hz of [20,30,60])for(const line of [path,[...path].reverse()]){
     for(const g of [d,...other])sys.set(g,false)
     sys.advance(1)
     const [[x,s,level],...remaining]=line,p={x,y:-s,level}
     let ticks=0
     while(remaining.length){
       const tick=stepRoute(p,remaining,1/hz,speed,sys)
       assert(!tick.blocked&&!tick.to&&++ticks<5500,JSON.stringify([p,remaining]))
       sys.advance(1/hz)
     }
     const [u,v,l]=line.at(-1)
     assert(p.level===l&&near(p.x,u)&&near(p.y,-v))
     assert(d.progress===1&&other.every(o=>o.open===(start===starboard)))
     trips++
   }
 }
 return trips
}
let joined=0
useDoorCollision(sys.blocks)
try{
 for(const id of ['NSTORE520','COLD321']){
   const [,u,y,yaw,,level]=views[shortcuts.indexOf(id)]
   assert(near(u,x)&&level===k&&clear(u,y,k))
   for(const h of [1.15,1.65])assert(sys.target({x:u,y:z+h,z:-y},{x:0,z:-Math.cos(yaw)},k)===d)
 }
 for(let i=-40;i<=40;i++)assert(!clear(i/10,-N,k))
 sys.sync(moving)
 stroke()
 plate(x,true)
 plate(x+d.slide,false)
 sys.set(d,true)
 sys.advance(.08)
 assert(d.shift>0&&d.shift<d.slide&&!clear(x,-N,k))
 sys.advance(1)
 sys.sync(moving)
 plate(x,false)
 plate(x+d.slide,true)
 assert(clear(x,-N,k)&&!clear(x+d.slide,-N,k))
 // Cast through the whole passage, including both lining skins and the
 // parked plate. Repeat at the sides, which must remain solid.
 for(const direction of [-1,1])for(const h of [.08,.65,1.15,1.5,1.61]){
   const origin=direction===1?177.32:178.39
   for(const offset of [-.42,-.21,0,.21,.42]){
     const hit=ray([...fixed,...moving.children],x+offset,z+h,origin,0,direction,1.07)
     assert(!hit,[offset,h,hit?.object.name,hit?.point.z])
     through++
   }
   for(const offset of [-.56,.56]){
     assert(ray(fixed,x+offset,z+h,origin,0,direction,1.07),[offset,h])
   }
 }
 assert(!sys.set(d,false,{x,y:z+1.33,z:N}))
 for(const leaf of sys.leaves.filter(t=>t.gate500||t.gate519||t.label==='Bulkhead N'))assert(!leaf.open)
 const cover=ray(fixed,x,z+.08,d.s,-1,0,.16)
 const lintel=ray(fixed,x,z+.1,N,1,0,2.2)
 assert(near(cover?.point.y,z+.018,.001)&&near(lintel?.point.y-cover.point.y,d.h,.001))
 for(const dx of [-.21,-.15,-.07,0,.07,.15,.21]){
   const u=x+dx
   for(let i=0;i<=130;i++){
     const s=176.4+i*.02,h=floor(u,-s,k)
     assert(clear(u,-s,k)&&near(h,z))
     const foot=ray(fixed,u,h+.08,s,-1,0,.15)
     assert(near(foot?.point.y,h,.04),[u,s,h,foot?.point.y])
     const pos=at(u,s),eye=eye488(pos,1.65)
     assert.equal(eye488(pos,1.15),1.15)
     assert.equal(eye488({...pos,level:'ER'},1.65),1.65)
     if(s>=177.44&&s<=178.26)assert(near(eye,1.33))
     if(s<176.84||s>178.86)assert(near(eye,1.65))
     for(let j=0;j<9;j++){
       const a=j*Math.PI/4,r=j===8?0:.21
       const above=ray(fixed,u+r*Math.cos(a),foot.point.y+.08,s+r*Math.sin(a),1,0,3)
       const gap=above?.point.y-foot.point.y
       assert(gap>=eye+.17,[u,s,j,gap,above?.object.userData.name])
       head=Math.min(head,gap)
       count++
     }
   }
   travel(dx)
 }
 sys.set(d,false)
 sys.advance(1)
 sys.sync(moving)
 plate(x,true)
 assert(!clear(x,-N,k))
 joined=integrated()
 assert.equal(joined,36)
}finally{useDoorCollision(null)}
assert.equal(walks,126)
assert.equal(guided,126)
console.log('N bulkhead · Orlop',{walks,guided,joined,count,head,through})
