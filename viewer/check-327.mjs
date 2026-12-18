// Study 327. Preserve the survey IDs, test the new sill against actual
// support, and operate both steel leaves independently of the pool door.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q,nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'
const {links,bulkheads}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const [inner,x,front]=q.passage.bathPassage,F=q.passage.bathUpperF
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const d=sys.leaves.find(o=>o.gate327==='X153')
const other=sys.leaves.find(o=>o.gate305==='X154')
const pool=sys.leaves.find(o=>o.label==='Swimming bath')
const gate=links.find(o=>o.id==='X153')
assert.deepEqual(gate.spaces,['F023','F080'])
assert.deepEqual(gate.points,[['F',F,x,'Bath']])
assert(d&&other&&pool&&d.slide>d.w&&d.level==='Bath'&&d.ux===-1)
const near=(a,b,limit=.0001)=>Math.abs(a-b)<limit
assert(near(d.x,x)&&near(d.s,F-.115)&&near(x,373.5*.0254))
assert(near(d.w,.762)&&near(d.h,1.8288)&&near(d.w,gate.width))
assert(!sys.leaves.some(o=>o.level==='f'&&near(o.s,bulkheads.F)))
assert(evidence('F Deck · Bath passage',d).items.some(([,text])=>text.includes('shut from E Deck')))
const group=new Group(),fixed=[]
const bounds=new Box3(new Vector3(-7.5,-14,52.5),new Vector3(12,-9,57))
function index(o){
 if(!o.isMesh)return
 const name=o.userData.name||o.parent?.userData.name||''
 if(name.includes('.SaloonSlide.')){
   assert(sys.bind(group,name,o.geometry,o.material))
   return
 }
 if(!bounds.intersectsBox(new Box3().setFromObject(o)))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
 fixed.push(o)
}
for(const file of ['shell','bridge','fine-bridge','bridge-deck-lower','bridge-deck-main',
                   'room-bridge-0','room-bridge-1','room-bridge-2','room-bridge-3','room-bridge-4']){
 const bytes=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(index)
}
function ray(set,x,y,s,dy,ds,range){
 return new Raycaster(new Vector3(x,y,s),new Vector3(0,dy,ds),0,range).intersectObjects(set,false)[0]
}
let minimum=Infinity,checks=0,walks=0
function panel(centre,present){
 for(const side of [-1,1])for(const dx of [-.31,0,.31])for(const h of [.15,.96,1.79]){
   const hit=ray(group.children,centre+dx,d.z+h,F-side*.40,0,side,.80)
   assert(!!hit===present,[centre,dx,h,side])
 }
}
function landing(u,s){
 const h=floor(u,-s,'Bath')
 const foot=ray(fixed,u,h+.07,s,-1,0,.13)
 assert(foot&&Math.abs(foot.point.y-h)<.035,[u,s,foot?.point.y,h])
 for(let j=0;j<=8;j++){
   const a=j*Math.PI/4,r=j===8?0:.21
   const top=ray(fixed,u+r*Math.cos(a),foot.point.y+.10,s+r*Math.sin(a),1,0,3)
   const height=top?.point.y-foot.point.y
   assert(height>=1.82,[u,s,j,height,top?.object.userData.name])
   minimum=Math.min(minimum,height)
   checks++
 }
}
useDoorCollision(sys.blocks)
try{
 for(const dx of [-.19,0,.19])for(const h of [.10,.96,1.82]){
   const old=-5.23+dx
   assert(!clear(old,-bulkheads.F,'f'))
   const hit=ray(fixed,old,floor(old,-bulkheads.F,'f')+h,bulkheads.F-.32,0,1,.64)
   assert(hit&&near(hit.point.z,bulkheads.F-.037,.003))
 }
 // Locate the lower operating spindle independently of the slide. No
 // claim that this vertical projection is the deck plate location on E.
 for(const h of [.45,1.65,2.22]){
   const rod=ray(fixed,x+d.w/2+.048,d.z+h,F-.40,0,1,.24)
   assert(rod&&near(rod.point.z,F-.244-.017,.002),[h,rod?.point.z])
 }
 for(const dir of [-1,1]){
   const eye={x,z:d.s+dir*.56,y:d.z+1.5}
   assert.equal(sys.target(eye,{x:0,z:-dir},'Bath'),d)
 }
 sys.sync(group)
 panel(x,true)
 assert(!clear(x,-F,'Bath'))
 sys.set(d,true)
 sys.advance(.08)
 assert(d.shift>0&&d.shift<d.slide&&!clear(x,-F,'Bath'))
 sys.advance(1)
 sys.sync(group)
 panel(x,false)
 panel(x+d.slide,true)
 assert(clear(x,-F,'Bath')&&!clear(inner,-F,'Bath')&&!clear(x,-front,'Bath'))
 assert(!sys.set(d,false,{x,z:F,y:d.z+1.6}))
 for(const dx of [-.12,-.06,0,.06,.12]){
   const u=x+dx
   for(let j=-32;j<=32;j++)landing(u,F+j*.02)
   for(const dir of [-1,1])for(const speed of [1,3,6]){
     const pos={x:u,y:-F+dir*.64,level:'Bath'}
     const n=Math.ceil(1.28/(.022*speed))
     for(let step=0;step<n;step++)walk(pos,1,0,dir===1?Math.PI:0,1.28/(travelSpeed(speed)*n),speed)
     assert(pos.level==='Bath'&&near(pos.x,u)&&near(pos.y,-F-dir*.64))
     walks++
   }
 }
 const cover=ray(fixed,x,d.z+.08,d.s,-1,0,.16)
 const lintel=ray(fixed,x,d.z+.1,F,1,0,2)
 assert(near(cover.point.y-d.z,.018,.001)&&near(lintel.point.y-cover.point.y,d.h,.001))
 sys.set(d,false)
 sys.advance(1)
 sys.sync(group)
 assert(!clear(x,-F,'Bath'))
 panel(x,true)
}finally{useDoorCollision()}
console.log('Outer F slide',walks,'directed walks',checks,'probes, minimum',minimum)
