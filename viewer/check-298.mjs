// Study 298. Test the square E stair, its returns and the new passenger approach.
import assert from 'node:assert/strict'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,clear,floor,walk,views,shortcuts} from './walk.js'
const meshes=[]
const bounds=new Box3(new Vector3(-6,-13,44),new Vector3(8,-2,64))
for(const file of ['shell','bridge','fine-bridge','well','fine-well','bridge-deck-lower','bridge-deck-main',
 'room-bridge-0','room-bridge-1','room-bridge-2','room-bridge-3','room-bridge-4']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
  o.material.side=DoubleSide
  o.geometry.boundsTree=new MeshBVH(o.geometry)
  o.raycast=acceleratedRaycast
  meshes.push(o)
 })
}
function cast(x,s,H,X,Y,S,range){
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'e')+H,s),new Vector3(X,Y,S),0,range)
 return ray.intersectObjects(meshes,false)
}
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const edge=id=>links.find(l=>l.id==='X'+id)
const lift=q.passage.liftApproach,cross=q.passage.doors[0][1]
const [axis,foot,head,span]=q.bathStair,port=head-span/2
const central=nav.stairs.find(r=>r[1]==='e')
const returns=nav.stairs.filter(r=>r[1]==='1')
const turn=returns[0][3],tail=central[4]
const near=(a,b,t=.001)=>Math.abs(a-b)<t
assert(near(central[6],2)&&near(tail,60.30)&&central[3]===0)
assert(returns.length===2&&returns.every(r=>near(Math.abs(r[4]),1)&&near(Math.abs(r[5]),3.05)))
assert.deepEqual(edge(1137).points,[['E',lift,6.18,'E']])
assert.equal(edge(1137).kind,'open edge')
for(const id of [1117,1136])assert.equal(edge(id).kind,'review')
assert.equal(nav.portals.filter(([k,x,u,v])=>k==='e'&&x>0&&u<lift&&lift<v).length,1)
assert(!nav.portals.some(([k,x,u,v])=>k==='e'&&x<0&&u<lift&&lift<v))
const bathView=views[shortcuts.indexOf('BATH277')]
assert(near(bathView[1],port)&&near(-bathView[2],cross)&&clear(port,-cross,'e'))
for(const x of [-1,1])assert(!clear(x,-tail-.1,'e')&&!clear(x,-central[5]+.1,'1'))
// Run each direction without resetting at the turn or the stair exits.
let traversals=0
function trace(points){
 for(const path of [points,[...points].reverse()])for(const speed of [1,3,6]){
   const [x,t,level]=path[0],p={x,y:-t,level}
   assert(clear(x,-t,level))
   for(const [u,s,k] of path.slice(1)){
     const dx=u-p.x,ds=s+p.y,d=Math.hypot(dx,ds),n=Math.ceil(d/(.022*speed))
     for(let i=0;i<n;i++)walk(p,1,0,Math.atan2(dx,-ds),d/(1.4*n*speed),speed)
     assert(near(p.x,u,.01)&&near(-p.y,s,.01)&&p.level===k,JSON.stringify({p,u,s,k,speed}))
   }
   traversals++
 }
}
for(const off of [-.25,0,.25]){
 for(const gate of [-1.84,0,1.84])trace([[6.85,lift+off,'E'],[gate,lift+off,'e'],[gate,q.liftFront-.74,'e']])
 for(const hand of [-1,1])trace([[6.85,cross,'E'],[off,cross,'e'],[off,turn+off,'1'],[hand*3.82,turn+off,'d']])
 trace([[6.85,lift+off,'E'],[3.68,lift+off,'e'],[3.68,cross,'e'],[port+off,cross,'e'],
        [port+off,axis+off,'8'],[2.35,axis+off,'Bath']])
}
assert.equal(traversals,108)
let opening=0,floors=0,closed=0
for(const offset of [-.45,-.25,0,.25,.45]){
 const t=lift+offset
 for(const h of [.12,.94,1.65,1.95]){
   const block=cast(6.85,t,h,-1,0,0,3.2)
   assert(!block.length,[offset,h,block[0]?.object.userData.name])
   opening++
 }
 for(let i=0;i<33;i++){
   const x=3.65+.1*i
   const support=cast(x,t,.08,0,-1,0,.11)[0]
   assert(support&&near(support.distance,.08,.032),[t,x,support?.distance])
   assert(!cast(x,t,.10,0,1,0,1.90).length,[t,x])
   floors++
 }
}
// Preserve the side piers and the solid boundary to the working passage.
for(const [x,t] of [[-4.32,lift],[4.32,lift-.79],[4.32,lift+.79],[6.18,lift-.79],[6.18,lift+.79]]){
 for(const h of [.25,1.45,1.91]){
   assert(cast(x-.2,t,h,1,0,0,.4).some(o=>o.object.userData.name==='shell.chalk'))
   closed++
 }
}
let treads=0,minimum=Infinity
for(const row of [central,...returns]){
 const [,lo,hi,c,a,b,,transverse]=row
 const rise=q.levels[hi]-q.levels[lo],n=Math.ceil(rise/q.maxRiser)
 const idx=nav.stairs.indexOf(row)
 for(let i=0;i<n;i++)for(const off of [-.45,0,.45]){
   const t=a+(b-a)*(i+.5)/n,x=transverse?t:off,s=transverse?c+off:t
   assert(clear(x,-s,idx),[idx,x,s])
   const expected=q.levels[lo]-q.levels.e+rise*(i+1)/n
   const top=cast(x,s,expected+.10,0,-1,0,.15)[0]
   assert(top&&near(top.distance,.10,.018),[idx,i,off,expected,top?.distance])
   const overhead=cast(x,s,expected+.05,0,1,0,6)[0]
   if(overhead)minimum=Math.min(minimum,overhead.distance+.05)
   treads++
 }
}
assert.equal(treads,60)
assert(minimum>2)
console.log(traversals,'two-way route runs,',opening,'crossing rays,',floors,'floor and overhead pairs,',
 closed,'retained wall samples,',treads,'Grand tread samples')
