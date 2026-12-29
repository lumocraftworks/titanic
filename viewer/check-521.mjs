// Two ordinary reserve doors in the forward wall, separate from either slide.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {clear,nav,shortcuts,views,walk,travelSpeed,useDoorCollision} from './walk.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles),z=-21.35,D=22.1764
const pair=sys.leaves.filter(d=>d.gate521),slides=sys.leaves.filter(d=>d.family==='PipeGate')
assert.deepEqual(pair.map(d=>d.gate521),['X1858','X1859'])
const from=sys.leaves.findIndex(d=>d.gate520==='X174')
assert(from>=0)
assert.deepEqual(sys.leaves.slice(from+1,from+3),pair)
assert.equal(slides.length,2)
const near=(a,b)=>Math.abs(a-b)<.001
const box=s=>({x:0,y:-s,level:'Pipe'})
const aim=(p,d,h=1.65)=>{
 const eye={x:p.x,y:z+h,z:-p.y},dx=d.x-p.x,dz=d.s+p.y,L=Math.hypot(dx,dz)
 assert(sys.target(eye,{x:dx/L,z:dz/L},p.level)===d,JSON.stringify([p,d.label]))
 return eye
}
let trips=0,sweeps=0,guided=0
useDoorCollision(sys.blocks)
try{
 for(const slide of slides){
   assert(near(slide.s,slide.label==='Bulkhead D'?D:24.9196))
   assert(!clear(0,-slide.s,'Pipe'))
   for(const side of [-1,1])aim(box(slide.s+side*.65),slide)
 }
 for(const [i,door] of pair.entries()){
   const j=i?1:-1
   const [,x,y,yaw,,level]=views[shortcuts.indexOf(i?'COAL521':'PORT521')]
   assert(level==='Pipe'&&near(x,door.x)&&near(door.s,D)&&yaw===0)
   assert(near(door.hx,j*2.21)&&door.turn===j&&door.across==='Cargo')
   for(const h of [1.15,1.65])aim({x,y,level},door,h)
   assert(!clear(door.x,-D,'Pipe'))
   const side=sys.leaves.find(d=>d.label==='Bunker 6 '+(i?'starboard':'port'))
   assert(near(side.x,2.48*j))
   aim(box(23.548),slides[0]) // Looking forward still selects the centre slide.
   for(const hz of [20,30,60])for(const speed of [1,3,6])for(const offset of [-.12,0,.12]){
     const p=box(25.92),u=j*(1.74+offset)
     function stokehold(station){
       const slide=slides.find(d=>d.label==='No. 6 stokehold')
       assert(sys.set(slide,true,aim(p,slide)))
       sys.advance(1)
       go(0,station,'Pipe')
       assert(sys.set(slide,false,aim(p,slide)))
       sys.advance(1)
       assert(!clear(0,-D,'Pipe')&&!clear(0,-24.9196,'Pipe'))
     }
     function swing(open){
       const e=aim(p,door)
       assert(sys.set(door,open,e))
       for(let k=0;k<40;k++){
         sys.advance(1/90,e)
         assert(clear(p.x,p.y,p.level))
         assert(!clear(0,-D,'Pipe')&&!clear(0,-24.9196,'Pipe'))
         sweeps++
       }
       assert.equal(door.progress,+open)
     }
     function go(x,s,level){
       const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(t*hz)
       for(let k=0;k<n;k++)assert(!walk(p,1,0,Math.atan2(dx,dy),t/n,speed))
       assert(p.level===level&&near(p.x,x)&&near(-p.y,s)&&clear(p.x,p.y,p.level),JSON.stringify({x,s,level,p}))
     }
     stokehold(23.548)
     go(u,23.548,'Pipe');swing(true);go(u,21.30,'Cargo');swing(false)
     go(j*1.63,20.91,'Cargo');go(j*1.63,9.14,'Cargo');go(j*1.63,20.91,'Cargo')
     go(u,21.30,'Cargo');swing(true);go(u,23.548,'Pipe');swing(false);go(0,23.548,'Pipe')
     stokehold(25.92)
     trips++
   }
   // Guided walks must open the same leaf from Cargo as from the box.
   const path=nav.reserve521[i]
   for(const hz of [20,30,60])for(const speed of [1,3,6])for(const direction of [path,[...path].reverse()]){
     const [[x,s,level],...tail]=direction,p={x,y:-s,level}
     let ticks=0,waits=0
     while(tail.length){
       const r=stepRoute(p,tail,1/hz,speed,sys)
       assert(!r.blocked&&!r.to&&++ticks<3000,JSON.stringify([p,tail[0],r]))
       if(r.waiting)waits++
       sys.advance(1/hz)
     }
     assert(waits&&door.progress===1)
     sys.set(door,false);sys.advance(1)
     guided++
   }
 }
 for(const s of [0,5,8,14,20,21.87]){
   assert(clear(0,-s,'Pipe'))
   for(const j of [-1,1])assert(!clear(j*.74,-s,'Pipe')&&!clear(j*.74,-s,'Cargo'))
 }
}finally{useDoorCollision(null)}
assert.deepEqual([trips,sweeps,guided],[54,8640,36])
console.log('Reserve coal movements',{trips,sweeps,guided})

// Geometry from the exported GLBs. Leave both crew slides and both side
// doors in the same collision set throughout the reserve door swing.
const bounds=new Box3(new Vector3(-6.2,z-.15,19),new Vector3(6.2,z+4.5,26))
const moving=new Group(),fixed=[]
for(const stem of ['shell','well','fine-well','bridge','fine-bridge']){
 const buf=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   const label=o.userData.name||o.parent?.userData.name||''
   if(sys.bind(moving,label,o.geometry,o.material))return
   o.raycast=acceleratedRaycast
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   fixed.push(o)
 })
}
const reserve=moving.children.filter(m=>m.name.includes('.Reserve521.'))
assert(reserve.length>=3)
const others=moving.children.filter(m=>!reserve.includes(m))
for(const family of ['PipeGate','BunkerLeaf'])assert(others.some(m=>m.name.includes('.'+family+'.')))
const ray=(x,h,s,dx,dy,ds,length,meshes)=>new Raycaster(new Vector3(x,z+h,s),new Vector3(dx,dy,ds),0,length).intersectObjects(meshes,false)[0]
const through=d=>ray(d.x,1.16,d.s-.40,0,0,1,.8,moving.children)
const sides=sys.leaves.filter(d=>d.label.startsWith('Bunker 6 '))
assert.equal(sides.length,2)
const [,coalX,coalY]=views[shortcuts.indexOf('COAL')]
aim({x:coalX,y:coalY,level:'Pipe'},sides.find(d=>d.x>0))
let minimum=Infinity,count=0,frames=0
for(const openOthers of [false,true]){
 for(const d of [...slides,...sides])sys.set(d,openOthers)
 for(const d of pair)sys.set(d,false)
 sys.advance(1);sys.sync(moving)
 for(const d of pair)assert(through(d))
 for(const d of pair)sys.set(d,true)
 const obstacles=[...fixed,...others]
 for(const o of others)o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
 for(let i=0;i<=30;i++){
   if(i)sys.advance(1/90)
   sys.sync(moving)
   for(const a of reserve){
     a.geometry.computeBoundingBox()
     for(const b of obstacles){
       const transform=b.matrixWorld.clone().invert().multiply(a.matrixWorld)
       assert(!b.geometry.boundsTree.intersectsGeometry(a.geometry,transform),[i,a.name,b.name||b.userData.name,openOthers])
     }
   }
   frames++
 }
 for(const d of pair)assert(!through(d))
}
const sample=(x,s)=>{
 const base=ray(x,.10,s,0,-1,0,.16,fixed)
 const top=ray(x,.10,s,0,1,0,5.2,fixed)
 assert(base&&near(base.point.y,z)&&top&&top.point.y-z>=1.85,JSON.stringify([x,s,base?.point.y,top?.point.y]))
 const obstruction=ray(x,.04,s,0,1,0,1.81,moving.children)
 assert(!obstruction,[x,s,obstruction?.object.name])
 minimum=Math.min(minimum,top.point.y-z)
 count++
}
for(const j of [-1,1]){
 for(let m=-5;m<=5;m++)for(let i=0;i<=90;i++)sample(j*1.74+m*.066,21.30+2.248*i/90)
 for(let i=0;i<=90;i++)sample(j*4.69*i/90,23.548)
}
for(let i=0;i<=90;i++)sample(0,21.30+(25.92-21.30)*i/90)
// Probe both rebates at the level of the handle and the head of each doorway.
for(const {x} of pair){
 const s=D-.078
 for(const dx of [-1,1]){
   const jamb=ray(x,1.15,s,dx,0,0,.55,fixed)
   assert(jamb&&near(jamb.distance,.445),[x,dx,jamb?.distance])
 }
 const head=ray(x,.10,s,0,1,0,2,fixed)
 assert(head&&near(head.point.y-z,1.935))
}
for(const d of slides){
 const cap=ray(0,4.01,d.s,0,1,0,.2,fixed)
 assert(cap&&near(cap.point.y-z,4.09),[d.label,cap?.point.y])
}
assert.equal(frames,62)
console.log('Reserve coal clearance',{frames,count,minimum})
if(!process.argv.includes('--geometry521')){
 const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
 const root=graph.findIndex(([x,s,l])=>l==='U'&&s===-113&&x===0)
 assert(root>=0)
 const reached=new Set([root])
 for(const id of reached)for(const next of graph[id].slice(4))reached.add(next)
 const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
 for(const d of pair){
   const link=atlas.links.find(g=>g.id===d.gate521)
   assert(link?.kind==='door'&&link.spaces.includes('Hold004')&&link.spaces.includes('Hold005'))
   assert(near(link.points[0][1],D)&&near(link.points[0][2],d.x))
   assert([...reached].some(i=>{
     const [x,s,k]=graph[i]
     return x*d.x>0&&s>90&&s<100&&k==='Cargo'
   }))
 }
 for(const [i,[x,s,k,,...adjacent]] of graph.entries()){
   if(k!=='Cargo')continue
   if(s>67&&s<220)assert(reached.has(i),[i,x,s])
   for(const j of adjacent)if(graph[j][2]==='Pipe'){
     assert(s>=215&&s<=219&&Math.abs(Math.abs(x)-17)<=2,[x,s,j])
   }
 }
 const row=JSON.parse(readFileSync('docs/spaces/lower-access.json')).find(r=>r.id==='Hold004')
 assert.equal(row.survey,'Main route group')
 assert.equal(row.pending,false)
}
