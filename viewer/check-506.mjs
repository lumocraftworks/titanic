// Chart locker and its operating space. Include shell, regional and streamed parts.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,p,floor,clear,views,shortcuts,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,measure,beyond} from './fixture-audit.mjs'
import {assets} from './sections.js'

const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const group=new Group(),parts=new Map()
const leaves=sys.leaves.filter(d=>d.family==='ChartLocker').sort((a,b)=>a.x-b.x)
assert.equal(leaves.length,2)
const [outer,inner]=leaves
for(const pack of assets.filter(n=>['shell','bridge'].includes(n)||n.startsWith('fine-bridge'))){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name??''
   if(name!=='shell.chalk'&&!/ChartLocker|ChartTable|ChartCase|FanLight/.test(name))return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,g,o.material))return
   const v=(g.index?g.toNonIndexed():g).attributes.position.array
   if(name==='shell.chalk'){
     // Recover the two triangles of the port lining behind the outer lever.
     const wall=[]
     for(let i=0;i<v.length;i+=9){
       if([0,3,6].every(j=>v[i+j]===-3&&Math.abs(v[i+j+2]-29.38)<1.061&&Math.abs(v[i+j+1]-6.2)<1.5))
         wall.push(...v.subarray(i,i+9))
     }
     assert.equal(wall.length,18)
     parts.set(name,wall)
   }else parts.set(name,v)
 })
}
function mesh(v){
 assert(v.length>0)
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}
const table=mesh(parts.get('bridge.ChartTable.deck'))
const fixed=mesh([...parts.values()].flatMap(v=>Array.from(v)))
for(const name of ['bridge.ChartCase.deck','bridge.FixedJamb.ChartLocker.chalk','bridge.FixedJamb.ChartLocker.iron','bridge.ChartTable.buff','shell.chalk'])
 assert(parts.has(name),name)
let midpoints=0
for(const d of leaves){
 const v=[]
 assert(Math.abs(d.s-d.hs-.105)<1e-6)
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)v.push(...original.subarray(r.start,r.end))
 assert.equal(v.length/9,500)
 d.geo=mesh(v)
 d.R=0
 // Locate the two hexagonal rings of each hinge barrel independently.
 const pins=Array.from({length:6},()=>new Set())
 for(let i=0;i<v.length;i+=3){
   const x=v[i]-d.hx,s=v[i+2]-d.hs,z=v[i+1]-d.z,r=Math.hypot(x,s)
   d.R=Math.max(d.R,r)
   if(Math.abs(r-.017)>.00001)continue
   const j=[.28,.385,1.04,1.145,1.835,1.94].findIndex(h=>Math.abs(h-z)<.00001)
   if(j>=0)pins[j].add(Math.round(Math.atan2(s,x)*3/Math.PI)%6)
 }
 for(const ring of pins)assert.equal(ring.size,6)
 // The midpoint gap must cover every vertex's remaining arc chord.
 function sweep(i,w,depth){
   midpoints++
   const limit=.0101+2*d.R*Math.sin(w*Math.PI/720)
   const T=hinge(d,i).invert()
   if(beyond(d.geo,fixed,T,limit))return
   if(depth>=13)throw Error([d.x,i/2,measure(d.geo,fixed,T)])
   sweep(i-w/2,w/2,depth+1)
   sweep(i+w/2,w/2,depth+1)
 }
 const stop=d===outer?80:90
 sweep(stop,stop,0)
}
assert(inner.hx-outer.hx>inner.R+outer.R+.01)
const wall=mesh(parts.get('shell.chalk'))
const previous={...inner,hs:inner.s}
function strike(d,against){
 for(let j=0;j<=180;j++)if(!beyond(d.geo,against,hinge(d,j).invert(),.000001))return j/2
}
assert.equal(strike(previous,table),50.5)
assert.equal(strike(outer,wall),84)
const tableGap=Math.min(...Array.from({length:181},(_,i)=>measure(inner.geo,table,hinge(inner,i).invert())))
assert(Math.abs(tableGap-.064)<.00001)
console.log('506 · locker to fixed geometry',{midpoints,tableGap})

const [,X,Y,yaw,,K]=views[shortcuts.indexOf('LOCKER506')]
assert(X===-2.42&&Y===-28.85&&K==='T')
let trips=0
useDoorCollision(sys.blocks)
try{
 for(const height of [p.standing,p.seated])for(const speed of [1,3,6]){
   const pos={x:-2.19,y:-28.70,level:K}
   function go(x,y){
     const a=x-pos.x,b=y-pos.y,dt=Math.hypot(a,b)/travelSpeed(speed),n=Math.ceil(dt*60)
     for(let i=0;i<n;i++)walk(pos,1,0,Math.atan2(a,b),dt/n,speed)
     assert(Math.hypot(pos.x-x,pos.y-y)<.001&&pos.level===K&&clear(pos.x,pos.y,K))
   }
   go(X,Y)
   const eye={x:X,y:floor(X,Y,K)+height,z:-Y}
   assert(sys.target(eye,{x:Math.sin(yaw),z:-Math.cos(yaw)},K)===inner)
   for(const d of leaves)assert(Math.hypot(X-d.hx,-Y-d.hs)>d.R+.21)
   for(const d of [inner,outer,inner,outer]){
     const r=Math.hypot(d.x-X,d.s+Y)
     assert(sys.target(eye,{x:(d.x-X)/r,z:(d.s+Y)/r},K)===d)
     const other=d===inner?outer:inner,before=other.angle
     assert(sys.set(d,!d.open,eye))
     for(let i=0;i<21;i++){
       sys.advance(1/60,eye)
       sys.sync(group)
       assert.equal(other.angle,before)
       for(const {p:v,original,ranges} of group.userData.doors)for(const range of ranges){
         if(range.leaf!==d)continue
         const c=Math.cos(d.angle),s=Math.sin(d.angle)
         for(let j=range.start;j<range.end;j+=3){
           const u=original[j]-d.hx,w=original[j+2]-d.hs
           assert(Math.abs(v[j]-d.hx-u*c-w*s)<.00001)
           assert(Math.abs(v[j+2]-d.hs-w*c+u*s)<.00001)
           assert(v[j]>-2.99)
         }
       }
     }
     assert(Math.abs(d.angle*180/Math.PI-(d.open?(d===outer?80:-90):0))<.00001)
   }
   go(-2.19,-28.70)
   trips++
 }
}finally{useDoorCollision(null)}
console.log('506 · independent fronts, seated and standing',{trips})
