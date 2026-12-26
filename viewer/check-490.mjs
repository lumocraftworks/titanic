// Check the actual grips on D-40…50, including the old 90° contact in D-42.
// Compare numbered D and E cabins and selected B and Boat Deck groups.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'
import {assets} from './sections.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group()
const counts={InnerLeaf326:244,TandemLeaf331:244,LowerLeaf:668,QuarterLeaf:668,ForwardLeaf:668,MidLeaf:668,ParlourLeaf:748}
const list=[]
for(const d of sys.leaves){
 const bank=d.level==='d'&&/^D-\d+$/.test(d.label)?'D':
   d.level==='E'&&/^E Deck · E-\d+$/.test(d.label)?'E':
   d.family==='QuarterLeaf'?'Boat':['ForwardLeaf','MidLeaf','ParlourLeaf'].includes(d.family)?'B':null
 if(bank)list.push({bank,d,v:[]})
}
const fitting=/\.(D3\d\d\w+|E4(?:41|42|44|46)\w+|Berth4(?:16|36|37)|Accommodation\.[^.]+\.[BT]|Bed382|Cabinet38[67]|Rack386|Dresser392|Wardrobe392|GlassPress392|BasinMirror|Settee386|Bead388|Cabin26\w+|Wardrobe43|Wardrobe285|Parlour\.\w+|Suite102|OfficersFit\.[^.]+)\./
const names=new Set()
for(const pack of assets){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name??''
   const family=name.split('.').slice(1,-1).join('.').replace(/^Detail\.DoorTrim\./,'')
   if(Object.hasOwn(counts,family)){
     assert(sys.bind(group,name,o.geometry.clone().applyMatrix4(o.matrixWorld),o.material))
     group.userData.doors.at(-1).brass=name.endsWith('.buff')
     return
   }
   if(!fitting.test(name))return
   names.add(name.split('.')[1])
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   g.computeBoundingBox()
   const {min,max}=g.boundingBox
   const near=list.filter(({d})=>min.x<d.hx+1.4&&max.x>d.hx-1.4&&min.z<d.hs+1.4&&max.z>d.hs-1.4&&max.y>d.z-.3&&min.y<d.z+2.25)
   if(!near.length)return
   const p=(g.index?g.toNonIndexed():g).attributes.position.array
   for(let i=0;i<p.length;i+=9){
     const x0=Math.min(p[i],p[i+3],p[i+6]),x1=Math.max(p[i],p[i+3],p[i+6])
     const s0=Math.min(p[i+2],p[i+5],p[i+8]),s1=Math.max(p[i+2],p[i+5],p[i+8])
     const y0=Math.min(p[i+1],p[i+4],p[i+7]),y1=Math.max(p[i+1],p[i+4],p[i+7])
     for(const {d,v} of near){
       if(x0>d.hx+1.4||x1<d.hx-1.4||s0>d.hs+1.4||s1<d.hs-1.4||y0>d.z+2.25||y1<d.z-.3)continue
       v.push(...p.subarray(i,i+9))
     }
   }
 })
}
for(const n of ['D326Wardrobe','D353Berth','D346Settee','D361Berths','D332Wardrobe','Berth416','E441Dressing','E442Wardrobe','E444Washstand','OfficersFit','Parlour','Cabin26Bed','GlassPress392'])assert(names.has(n),n)
function mesh(v){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}
function sweep(d,panel,furniture,limit){
 let minimum=limit,first=null
 for(let j=0;j<=180;j++){
   const T=hinge(d,j)
   if(beyond(furniture,panel,T,minimum))continue
   minimum=Math.min(minimum,measure(furniture,panel,T))
   if(minimum<1e-6&&first===null)first=j/2
 }
 return {minimum,first}
}
const stats={}
let revised=0
for(const {d,bank,v} of list){
 const record=stats[bank]??={doors:0,distant:0,poses:0}
 record.doors++
 const p=[],old=[],faces=[]
 const inner=d.family==='InnerLeaf326'
 for(const {ranges,original,brass} of group.userData.doors)for(const r of ranges){
   if(r.leaf!==d)continue
   for(let i=r.start;i<r.end;i+=3){
     const x=original[i],y=original[i+1],s=original[i+2]
     assert(Math.hypot(x-d.hx,s-d.hs)<1.3&&y>d.z-.2&&y<d.z+2.15,d.label)
     p.push(x,y,s)
     if(inner){
       const a=x-d.x
       if(brass)faces.push(a)
       // Spindle collars sit at 19 mm, the nearest lever point at 55.
       const prior=brass?Math.sign(a)*(Math.abs(a)<.04?.004:.012):0
       old.push(x+prior,y,s)
     }
   }
 }
 assert.equal(p.length/9,counts[d.family],d.label)
 if(!v.length){assert(!inner);record.distant++;continue}
 const furniture=mesh(v)
 const {minimum}=sweep(d,mesh(p),furniture,inner?.05:.010)
 record.poses+=181
 assert(minimum>=.010,[d.label,minimum])
 if(!inner)continue
 revised++
 assert.equal(faces.length,112*3)
 for(const sign of [-1,1]){
   const face=faces.map(u=>u*sign).filter(u=>u>0)
   assert(Math.abs(Math.min(...face)-.019)<.00001)
   assert(Math.abs(Math.max(...face)-.085)<.00001)
 }
 if(['D-42','D-43'].includes(d.label)){
   const previous=sweep(d,mesh(old),furniture,.05)
   const port=d.label==='D-42'
   assert.equal(previous.first,port?90:null)
   assert(Math.abs(previous.minimum-(port?0:.01))<.00001)
   assert(Math.abs(minimum-(port?.012:.022))<.00001)
   console.log(d.label,{minimum,previous})
 }
}
assert.equal(revised,11)
assert.deepEqual([stats.D.doors,stats.E.doors,stats.B.doors,stats.Boat.doors],[49,20,186,24])
assert.deepEqual([stats.D.distant,stats.E.distant,stats.B.distant,stats.Boat.distant],[0,0,18,0])
const [,x,y,yaw,,level]=views[shortcuts.indexOf('DGRIP490')]
assert(level==='d'&&clear(x,y,level)&&yaw===Math.PI/2)
const door=sys.leaves.find(d=>d.label==='D-42')
useDoorCollision(sys.blocks)
try{
 for(const speed of [1,3,6]){
   const p={x,y,level}
   for(const target of [-4.35,x]){
     const sign=Math.sign(target-p.x)
     assert(!clear(door.x,-door.s,level))
     const aim={x:p.x,y:floor(p.x,p.y,level)+1.55,z:-p.y}
     assert.equal(sys.target(aim,{x:sign,z:0},level),door)
     sys.set(door,true);sys.advance(1)
     const dt=Math.abs(target-p.x)/travelSpeed(speed),n=Math.ceil(dt*60)
     for(let i=0;i<n;i++)walk(p,1,0,yaw*sign,dt/n,speed)
     assert(p.level===level&&Math.hypot(p.x-target,p.y-y)<.001)
     assert(sys.set(door,false));sys.advance(1)
   }
 }
}finally{useDoorCollision(null)}
console.log('490 · Cabin and officer door sweeps',stats)
