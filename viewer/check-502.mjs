// Cabin entrances against each other and the fitted C-74…80 pilot suite.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,clear,walk,travelSpeed,floor,views,shortcuts,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'
import {assets} from './sections.js'

// Include suiteRooms, as in main.js. Otherwise two doors beside C-76
// would mistakenly swing the other way and report spurious contacts.
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const families=['PressLeaf','RoomLeaf','ParlourLeaf','ForwardLeaf','MidLeaf','GlassPress392','LowerLeaf',
                'InnerLeaf326','TandemLeaf331','BathLeaf316','BathLeaf363','QuarterLeaf','HouseLeaf']
const leaves=sys.leaves.filter(d=>families.includes(d.family))
const group=new Group(),fixtures=[],beds=[],types=new Set()
assert.equal(new Set(leaves.map(d=>d.family)).size,families.length)
assert(leaves.length>=1343)
for(const pack of assets){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name??''
   if(/\.(Cabin26\w+|Field107|Suite102)\./.test(name)){
     types.add(name.split('.')[1])
     const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
     const p=(g.index?g.toNonIndexed():g).attributes.position.array
     for(const v of p)fixtures.push(v)
     if(name.includes('.Cabin26Bed.'))for(const v of p)beds.push(v)
   }
   if(families.some(f=>name.includes('.'+f+'.'))&&!name.includes('FixedJamb'))
     assert(sys.bind(group,name,o.geometry.clone().applyMatrix4(o.matrixWorld),o.material))
 })
}
for(const kind of ['Bed','Sofa','Vanity','Table','Seat','Wardrobe','Bath','WC','Threshold'])
 assert(types.has('Cabin26'+kind),kind)
assert(types.has('Field107')&&types.has('Suite102'))

function mesh(v){
 assert(v.length&&v.length%9===0)
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 g.computeBoundingBox()
 return g
}
for(const d of leaves){
 assert(!d.slide&&!d.lift&&Math.abs(d.turn)===1,d.label)
 const p=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)p.push(...original.subarray(r.start,r.end))
 d.geo=mesh(p)
 d.bounds=d.geo.boundingBox
 d.R=0
 for(let i=0;i<p.length;i+=3)d.R=Math.max(d.R,Math.hypot(p[i]-d.hx,p[i+2]-d.hs))
 assert(d.R>=d.w-.001&&d.R<d.w+.22,d.label)
}

// An independent midpoint rotation for each leaf. See study 494 for
// the chord bound. Constant elevations and hinge radii prune pairs.
let pairs=0,tested=0,total=0,deep=0
function certify(d,p,i,j,width,depth){
 total++
 deep=Math.max(deep,depth)
 const T=hinge(d,i).invert().multiply(hinge(p,j))
 const swing=2*Math.sin(width*Math.PI/720)*(d.R+p.R)
 if(beyond(d.geo,p.geo,T,.0101+swing))return
 if(depth>=12)throw Error([d.label,p.label,i,j,width])
 for(const a of [-1,1])for(const b of [-1,1])certify(d,p,i+a*width/2,j+b*width/2,width/2,depth+1)
}
for(const [i,d] of leaves.entries())for(const p of leaves.slice(i+1)){
 pairs++
 if(Math.max(d.bounds.min.y-p.bounds.max.y,p.bounds.min.y-d.bounds.max.y)>.0101)continue
 if(Math.hypot(d.hx-p.hx,d.hs-p.hs)>d.R+p.R+.0101)continue
 tested++
 certify(d,p,90,90,90,0)
}
assert(tested>=411)
console.log('502 · independent swings',{doors:leaves.length,pairs,tested,total,deep})

const furniture=mesh(fixtures),bed=mesh(beds)
let checked=0
for(const d of leaves.filter(d=>d.family==='RoomLeaf')){
 const {min,max}=furniture.boundingBox
 if(Math.max(min.x-d.hx,d.hx-max.x,min.z-d.hs,d.hs-max.z)>d.R+.0101)continue
 checked++
 function test(mid,width,depth){
   const motion=2*d.R*Math.sin(width*Math.PI/720)
   if(beyond(furniture,d.geo,hinge(d,mid),.0101+motion))return
   if(depth>=12)throw Error([d.label,mid,measure(furniture,d.geo,hinge(d,mid))])
   test(mid-width/2,width/2,depth+1)
   test(mid+width/2,width/2,depth+1)
 }
 test(90,90,0)
}
const entry=leaves.find(d=>d.label==='C-80')
assert(entry.us===1&&entry.turn===-1&&Math.abs(entry.hs-106.996)<.00001)
const open=hinge(entry,180)
const gap=measure(bed,entry.geo,open)
assert(Math.abs(gap-.011545)<.00001,gap)
const old=entry.geo.attributes.position.array.slice()
assert.equal(old.length/9,724)
// Restore the outer plane of the eight slats on each face. Heights and
// widths are unchanged. This replay isolates contact at the footpost.
const slats=[new Set(),new Set()]
for(let i=0;i<old.length;i+=3){
 const z=old[i+1]-entry.z,x=old[i]-entry.x
 if(z<.189||z>.49||Math.abs(Math.abs(x)-.037)>.00001)continue
 slats[Number(x>0)].add(Math.round((z-.19)/.04))
 old[i]=entry.x+Math.sign(x)*.049
}
assert.deepEqual(slats.map(t=>t.size),[8,8])
const earlier=mesh(old)
assert(measure(bed,earlier,open)<1e-6)
assert(measure(bed,earlier,hinge(entry,179))>0)
console.log('502 · pilot suite',{checked,gap})

const [,X,Y,,,K]=views[shortcuts.indexOf('GRILLE502')]
assert(K==='C'&&X===-7.83&&Y===-107.4)
useDoorCollision(sys.blocks)
try{
 for(const speed of [1,3,6]){
   const pos={x:X,y:Y,level:K}
   const eye=()=>({x:pos.x,y:floor(pos.x,pos.y,K)+1.55,z:-pos.y})
   function cross(target){
     const dt=Math.abs(target-pos.x)/travelSpeed(speed),n=Math.ceil(dt*60)
     const yaw=Math.sign(target-pos.x)*Math.PI/2
     for(let i=0;i<n;i++)walk(pos,1,0,yaw,dt/n,speed)
     assert(pos.level===K&&Math.hypot(pos.x-target,pos.y-Y)<.001)
   }
   assert(clear(X,Y,K)&&!clear(entry.x,Y,K))
   assert(sys.target(eye(),{x:-1,z:0},K)===entry)
   assert(sys.set(entry,true,eye()))
   sys.advance(1)
   cross(-9.45)
   assert(sys.set(entry,false,eye()))
   sys.advance(1)
   assert(!clear(entry.x,Y,K))
   assert(sys.target(eye(),{x:1,z:0},K)===entry)
   assert(sys.set(entry,true,eye()))
   sys.advance(1)
   cross(X)
   assert(sys.set(entry,false,eye()))
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log('502 · C-80 at 1×, 3× and 6× in both directions')
