import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group,Raycaster,Vector3,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,walk,travelSpeed,floor,views,shortcuts,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'
import {assets} from './sections.js'
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles),group=new Group()
let lining
const leaves=sys.leaves.filter(d=>d.family==='RoomLeaf'||d.family==='PressLeaf')
for(const pack of assets){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name??''
   if(name==='shell.chalk'){
     lining=o
     o.material.side=DoubleSide
     o.geometry.boundsTree=new MeshBVH(o.geometry)
     o.raycast=acceleratedRaycast
   }
   if(!/\.(PressLeaf|RoomLeaf)\./.test(name))return
   assert(sys.bind(group,name,o.geometry.clone().applyMatrix4(o.matrixWorld),o.material))
 })
}
function mesh(v){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}
for(const d of leaves){
 const p=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)if(r.leaf===d)p.push(...original.subarray(r.start,r.end))
 assert.equal(p.length/9,d.family==='RoomLeaf'?724:64)
 d.geo=mesh(p);d.R=0
 for(let i=0;i<p.length;i+=3)d.R=Math.max(d.R,Math.hypot(p[i]-d.hx,p[i+2]-d.hs))
}
const rooms=leaves.filter(d=>d.family==='RoomLeaf'),presses=leaves.filter(d=>d.family==='PressLeaf')
assert.equal(rooms.length,282)
assert.equal(presses.length,302)
// In a box of possible angle pairs each mesh can move at most the
// chord of its largest radius through the half width. The evaluator
// hinge(d,i) takes half-degree units, including fractional ones.
let keys=0,total=0,deep=0
function certify(d,p,i,j,width,depth){
 total++
 deep=Math.max(deep,depth)
 const T=hinge(d,i).invert().multiply(hinge(p,j))
 const swing=2*Math.sin(width*Math.PI/720)*(d.R+p.R)
 if(beyond(d.geo,p.geo,T,.0101+swing))return
 if(depth>=12)throw Error([d.label,p.label,i,j,width])
 for(const a of [-1,1])for(const b of [-1,1])certify(d,p,i+a*width/2,j+b*width/2,width/2,depth+1)
}
for(const d of rooms)for(const p of presses){
 if(Math.hypot(d.hx-p.hx,d.hs-p.hs)>d.R+p.R+.0101)continue
 keys++
 certify(d,p,90,90,90,0)
}
console.log({keys,total,deep})

// Restore the former hinge hand and cupboard axis in memory. The old
// paired contacts are checked on a 5° grid, independent of the new proof.
function previous(d){
 const v=d.geo.attributes.position.array.slice()
 const old={...d}
 if(d.family==='PressLeaf'){
   const delta=Math.sign(d.x)*.055
   old.hx+=delta
   for(let i=0;i<v.length;i+=3)v[i]+=delta
 }else if(d.x>0){
   old.hx=d.x-d.w/2
   old.turn=-d.turn
   for(let i=0;i<v.length;i+=3){
     v[i]=2*d.x-v[i]
     v[i+2]=2*d.s-v[i+2]
   }
 }
 old.geo=mesh(v)
 return old
}
function touched(d,p){
 for(let i=0;i<=180;i+=10){
   const H=hinge(d,i).invert()
   for(let j=0;j<=180;j+=10){
     const T=H.clone().multiply(hinge(p,j))
     if(!beyond(d.geo,p.geo,T,.00001)&&measure(d.geo,p.geo,T)<.00001)return true
   }
 }
 return false
}
const ward=rooms.filter(d=>/wardrobe [0-9]+ (fore|aft)$/.test(d.label))
assert.equal(ward.length,14)
const [ ,X,Y,,,K]=views[shortcuts.indexOf('PRESS494')]
assert(K==='C'&&X===9.36&&clear(X,Y,K))
let former=0,affected=0,trips=0
useDoorCollision(sys.blocks)
try{
 for(const d of ward){
   const pair=presses.filter(p=>p.label===d.label+' wardrobe')
   assert.equal(pair.length,2)
   const hand=Math.sign(d.x)
   assert.equal(d.ux,-hand)
   const [,kind,x,t,w,h]=nav.fit28.find(r=>r[0]===d.label)
   assert.deepEqual([kind,x,w,h],['Press',hand*8.545,.30,.68])
   // Nine rays from the nominal back of the case to the actual wall.
   for(const delta of [-.30,0,.30])for(const h of [.12,.80,1.90]){
     const origin=new Vector3(x-hand*w/2,floor(x,-t,'C')+h,t+delta)
     const ray=new Raycaster(origin,new Vector3(-hand,0,0),0,.10)
     const hit=ray.intersectObject(lining,false)[0]
     assert(hit&&Math.abs(hit.distance-.015)<.00001,d.label)
   }
   for(const p of pair)assert(Math.abs(p.x-hand*8.624)<.00001)
   const old=previous(d)
   const count=pair.filter(p=>touched(old,previous(p))).length
   former+=count
   if(count)affected++
   const [,u,s]=nav.serviceStarts.find(row=>row[0]===d.label)
   const sign=Math.sign(s-d.s),start=d.s-sign*.48
   for(const speed of [1,3,6]){
     const p={x:u,y:-start,level:'C'}
     const eye=()=>({x:p.x,y:floor(p.x,p.y,'C')+1.55,z:-p.y})
     const go=target=>{
       const dy=-target-p.y,dt=Math.abs(dy)/travelSpeed(speed),n=Math.ceil(dt*60)
       for(let k=0;k<n;k++)walk(p,1,0,dy>0?0:Math.PI,dt/n,speed)
       assert(p.level==='C'&&Math.hypot(p.x-u,p.y+target)<.001,[d.label,speed,p.x,p.y])
     }
     assert(clear(u,-start,'C')&&!clear(u,-d.s,'C'))
     const entry=sys.target(eye(),{x:0,z:sign},'C')
     assert.equal(entry,d)
     sys.set(entry,true);sys.advance(1)
     go(s)
     const distance=Math.hypot(x-u,t-s)
     const aim={x:(x-u)/distance,z:(t-s)/distance}
     const cabinet=sys.target(eye(),aim,'C')
     assert(pair.includes(cabinet),[d.label,cabinet?.label])
     sys.set(cabinet,true);sys.advance(1)
     assert(pair.every(q=>q.progress===1)&&clear(p.x,p.y,'C'))
     go(start)
     sys.set(entry,false);sys.advance(1)
     assert(pair.every(q=>q.progress===1)&&!clear(u,-d.s,'C'))
     sys.set(cabinet,false);sys.advance(1)
     assert(pair.every(q=>q.progress===0))
     trips++
   }
 }
}finally{useDoorCollision(null)}
assert.deepEqual([former,affected,trips],[15,9,42])
console.log('494 · entrance and wardrobe pairs',{former,affected,trips})
