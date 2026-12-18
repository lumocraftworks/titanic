// Study 305. Validate the inner F slide, a separate swimming bath door and
// the full width of the new passage. Hold the outer F plate shut for this check.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,clear,floor,walk,useDoorCollision,zone} from './walk.js'
import {doorSystem} from './doors.js'

const {spaces,links,bulkheads:{F:lowerF}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const F=q.passage.bathUpperF
assert(Math.abs(lowerF-F-1.8288)<.0001)
useDoorCollision()
const gate=n=>links.find(o=>o.id==='X'+n)
const near=(x,y,limit=.001)=>Math.abs(x-y)<limit
const [inner,outer,front,left]=q.passage.bathPassage
const covers=(x,s)=>spaces.filter(o=>o.deck==='F'&&[o.box,o.returnBox].some(r=>
 r&&r[0]<s&&s<r[1]&&r[2]<x&&x<r[3])).map(o=>o.id)
assert.deepEqual(gate(154).points,[['F',F,inner,'Bath']])
assert.deepEqual(gate(726).points,[['F',front,outer]])
assert.equal(gate(1075).kind,'review')
assert.deepEqual(covers(inner,front-.10),['F022'])
assert.deepEqual(covers(left-.10,53.266),['F022'])
assert.deepEqual(covers(4.55,front-.10),['F023'])
assert.deepEqual(covers(6,front-.10),['F076'])
assert.deepEqual(covers(outer,front-.10),['F028'])
assert.deepEqual(covers(outer,F+.10),['F080'])
assert.equal(zone(inner,-53.266,'Bath'),'F Deck · Bath passage')
for(let i=0;i<=100;i++)assert.deepEqual(covers(left+.1+.105*i,53.266),['F023'])
// The full partition replaces the final shower divider and must clear
// the nearest forward port at 51.95 m after the study 314 refit.
assert(near(front,49.6084+2*1.3716)&&near(front-.045,gate(719).points[0][1]+gate(719).width/2))
const lip=1.14*.383*.30
assert(front-.045-(51.95+lip)>.22)
assert(clear(outer,-F,'Bath')&&!clear(5.98,-F,'Bath')&&!clear(5.48,-45.173,'Bath'))

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const d=sys.leaves.find(o=>o.gate305==='X154')
const pool=sys.leaves.find(o=>o.label==='Swimming bath')
assert(d.level==='Bath'&&d.ux===-1&&near(d.w,.9144)&&near(d.h,1.9812)&&near(d.x,inner))
assert(d.slide>d.w&&near(pool.x,outer)&&near(pool.s,front)&&!pool.slide)
const group=new Group(),sceneMeshes=[]
const bounds=new Box3(new Vector3(1.8,-21,52),new Vector3(13.2,-9,56.9))
function index(o){
 if(!bounds.intersectsBox(new Box3().setFromObject(o)))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
 sceneMeshes.push(o)
}
for(const file of ['shell','bridge','fine-bridge','bridge-deck-hold','bridge-deck-lower',
 'bridge-deck-main','room-bridge-0','room-bridge-1','room-bridge-2','room-bridge-3','room-bridge-4']){
 const bytes=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name||o.parent.userData.name||''
   if(name.includes('.SaloonSlide.'))assert(sys.bind(group,name,o.geometry,o.material))
   else index(o)
 })
}
assert(group.children.length)
group.updateMatrixWorld(true)
function cast(set,x,s,y,dy,ds,range){
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(0,dy,ds),0,range)
 ray.firstHitOnly=true
 return ray.intersectObjects(set,false)[0]
}
function plate(centre,closed){
 for(const dx of [-.39,0,.39])for(const h of [.22,.95,1.85])for(const side of [-1,1]){
  const hit=cast(group.children,centre+dx,F-side*.55,d.z+h,0,side,1.1)
  assert.equal(!!hit,closed,[centre,dx,h,side])
 }
}
// Install shared collision state only after all asynchronous mesh reads finish.
useDoorCollision(sys.blocks)
for(const leaf of [d,pool]){
 assert(!clear(leaf.x,-leaf.s,'Bath'))
 for(const side of [-1,1]){
  const eye={x:leaf.x,z:leaf.s+side*.60,y:leaf.z+1.52}
  assert.equal(sys.target(eye,{x:0,z:-side},'Bath'),leaf)
 }
}
plate(inner,true)
sys.set(d,true)
sys.advance(.08)
assert(d.shift>0&&d.shift<d.slide&&d.angle===0&&!clear(inner,-F,'Bath'))
sys.advance(1)
sys.sync(group)
assert(d.shift===d.slide&&!d.angle&&clear(inner,-F,'Bath')&&!clear(outer,-front,'Bath'))
assert(!sys.set(d,false,{x:inner,z:F,y:d.z+1.6}))
plate(inner,false)
plate(inner+d.slide,true)
sys.set(pool,true)
sys.advance(1)
assert(clear(outer,-front,'Bath')&&!clear(outer,-F,'Bath'))
let walks=0,supports=0,headroom=Infinity
for(const y of [52.98,53.266,53.56]){
 for(let i=0;i<=210;i++){
  const x=2.45+i*.049
  assert(clear(x,-y,'Bath'),[x,y])
  const h=floor(x,-y,'Bath')
  const base=cast(sceneMeshes,x,y,h+.08,-1,0,.16)
  const overhead=cast(sceneMeshes,x,y,h+.10,1,0,3)
  assert(base&&near(base.distance,.08,.02)&&overhead,[x,y,base?.distance,overhead?.distance])
  headroom=Math.min(headroom,overhead.point.y-base.point.y)
  supports++
 }
 for(const speed of [1,3,6])for(const side of [-1,1]){
  const pos={x:side===1?2.45:12.74,y:-y,level:'Bath'}
  const distance=10.29,n=Math.ceil(distance/(.022*speed))
  for(let j=0;j<n;j++)walk(pos,1,0,side*Math.PI/2,distance/(1.4*n*speed),speed)
  assert(pos.level==='Bath'&&near(pos.x,side===1?12.74:2.45))
  walks++
 }
}
assert(headroom>2.30)
let below=Infinity,lower=0
for(let i=0;i<=20;i++)for(let j=0;j<15;j++){
 const x=2.10+.095*i,s=52.41+.120*j,h=floor(x,-s,'Bath')
 const under=cast(sceneMeshes,x,s,h-.18,-1,0,12)
 assert(under&&under.distance>2.50,[x,s,under?.distance,under?.object.userData.name])
 below=Math.min(below,under.distance)
 lower++
}
sys.set(d,false)
sys.advance(1)
sys.sync(group)
plate(inner,true)
assert(!clear(inner,-F,'Bath')&&clear(outer,-front,'Bath'))
useDoorCollision()
console.log(walks,'transverse walks,',supports,'support pairs, minimum',headroom,
 lower,'lower probes, minimum from 180 mm down',below)
