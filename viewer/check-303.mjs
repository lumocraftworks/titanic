// Study 327 fits the outer trial. Check the plate closed while the inner remains open.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,clear,floor,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const {links,spaces,bulkheads}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const link=id=>links.find(l=>l.id==='X'+id)
const box=id=>spaces.find(o=>o.id==='F'+id).box
const F=q.passage.bathUpperF,[station,foot]=q.bathStair
const [[,a,b]]=link(154).points,[[,s,p]]=link(726).points,[[,t,c]]=link(727).points
const near=(u,v,tol=.001)=>Math.abs(u-v)<tol
assert(near(a,F)&&s<F&&near(s,52.3516)&&near(b,2.8702)&&near(p,9.4869))
assert.deepEqual(link(154).spaces,['F023','F033'])
assert.deepEqual(link(726).spaces,['F028','F023'])
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const leaf=doors.leaves.find(d=>d.gate305==='X154')
const pool=doors.leaves.find(d=>d.label==='Swimming bath')
assert(near(leaf.x,b)&&near(pool.x,p)&&near(pool.s,s))
useDoorCollision(doors.blocks)
assert(!clear(p,-s,'Bath')&&!clear(b,-a,'Bath'))
doors.set(leaf,true)
doors.advance(1)
assert(!clear(p,-s,'Bath')&&clear(b,-a,'Bath'))
doors.set(pool,true)
doors.advance(1)
assert(clear(p,-s,'Bath')&&clear(b,-a,'Bath'))
assert(!clear(5.98,-F,'Bath'))

// The lateral door study gives offsets to centres, then height and width.
// Use both as trial dimensions only, retaining the reported low outer door.
const inches=n=>n*.0254
const inner={x:inches(113),h:inches(78),w:inches(36)}
const outer={x:inches(373.5),h:inches(72),w:inches(30)}
const lobby=box('033'),casing=box('022'),passage322=box('080')
for(const [door,row] of [[inner,507],[outer,696]]){
 const {x,w,h}=door
 const fit=(row-425)*14.02/396
 assert(near(fit,x,.11))
 if(door===inner)assert(near(leaf.w,w)&&near(leaf.h,h))
 else assert(near(x,p)&&!clear(x,-F,'Bath'))
 assert(h>1.82&&w>.42)
 console.log('Projected door',door,'metres, Fig 4',fit,'nominal margin',h-1.82)
}
assert(inner.x-inner.w/2>lobby[2]&&inner.x+inner.w/2<casing[3])
assert(outer.x-outer.w/2>passage322[2]&&outer.x+outer.w/2<passage322[3])
// The revised outer axis now reaches clear floor on E. No control is implied.
assert(!clear(inner.x,-F,'e')&&clear(outer.x,-F,'E'))
assert(clear(inner.x,-q.passage.liftApproach,'e'))
assert(clear(outer.x,-q.passage.liftApproach,'E'))
// F plan printed lines at the transverse stair compared with E lobby gates.
for(const [f,g,u] of [[649,85,546.5],[884,231,772]]){
 const delta=(f-u)*(bulkheads.G-F)/(f-g)
 const projected=station-delta
 assert(projected>q.liftFront&&projected<q.liftFront+.65)
 assert(!clear(inner.x,-projected,'e'))
 console.log('Local stair station',F+delta,'F from current stair',projected)
}

// The starboard cross passage in Halpern fig. 5 continues towards E-25.
// The present E044 reservation has one entrance here. Test its real door
// without identifying it as a historical control or a particular cabin.
const sidePass=q.liftFront+(704-745)*(62.8-q.liftFront)/(704-250)
const gate=q.passage.liftApproach
const cabin=doors.leaves.find(d=>d.level==='E'&&near(d.x,7.52)&&near(d.s,gate,.1))
assert(cabin&&!clear(cabin.x,-gate,'E'))
assert(near(sidePass,52.55,.01)&&sidePass>cabin.s+cabin.w/2)
assert(!clear(cabin.x,-sidePass,'E'))
doors.set(cabin,true)
doors.advance(1)
assert(clear(cabin.x,-gate,'E'))

const meshes=[]
const bounds=new Box3(new Vector3(1,-14,49),new Vector3(13,-7,65))
function index(o){
 if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
 meshes.push(o)
}
for(const name of ['shell','bridge','fine-bridge','bridge-deck-lower','bridge-deck-main',
                   'room-bridge-0','room-bridge-1','room-bridge-2','room-bridge-3','room-bridge-4']){
 const bytes=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 const group=new Group()
 scene.traverse(o=>{
   if(!o.isMesh)return
   if(/[.](LeisureLeaf|LowerLeaf|SaloonSlide)[.]/.test(o.userData.name)&&doors.bind(group,o.userData.name,o.geometry,o.material))return
   index(o)
 })
 doors.sync(group)
 for(const o of group.children)index(o)
}
function cast(x,y,s,dx,dy,ds,d){
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,ds),0,d)
 ray.firstHitOnly=true
 return ray.intersectObjects(meshes,false)[0]
}
// The outer plate is closed. The superseded 5.98 m opening remains solid.
// The new inboard passage crosses the former return at x 4.07 m.
for(const [x,w,h] of [[outer.x,outer.w,outer.h],[5.98,.88,2.04]])for(const dx of [-w*.4,0,w*.4]){
 for(const z of [.12,.95,h-.05]){
  const hit=cast(x+dx,floor(x+dx,-F,'Bath')+z,F-.30,0,0,1,.60)
  if(x===outer.x){
    assert(hit&&hit.object.name.includes('SaloonSlide'),[x,dx,z,hit?.point.z])
  }else assert(hit&&near(hit.point.z,F-.046,.006),[x,dx,z,hit?.point.z])
 }
}
const line=(F+s)/2
const passage=F-(703-649)*.9144/((1132-649)/18)
assert(near(passage,s,.02)&&near(s,52.3516)&&s<line&&line<F)
assert(!nav.obstacles.some(([k,start,end,l,r])=>
 k==='Bath'&&start<line&&line<end&&l<4.07&&r>4.07))
const slabs=nav.leisureFit.filter(([k,label])=>k==='Bath'&&label==='Shampoo slab')
assert.equal(slabs.length,2)
assert(slabs.every(([, ,x,,w])=>x-w/2>q.turkish.lane[1]))
for(const dx of [-.21,0,.21]){
 const x=inner.x+dx,y=floor(x,-line,'Bath')
 assert(near(cast(x,y+.15,line,0,-1,0,.3).distance,.15,.03))
 assert(near(cast(x,y+.10,line,0,1,0,3).distance+.1,2.47,.02))
 for(const z of [.30,.93,1.8])assert(!cast(x,y+z,line,1,0,0,outer.x-x))
}
for(const [,,x,s] of slabs){
 const seated=cast(x,floor(x,-s,'Bath')+.10,s,0,1,0,2)
 assert(seated?.object.userData.name.includes('Shampoo slab')&&near(seated.distance+.10,.409,.006))
}
// Just outside the candidate aperture the existing 35 mm threshold profile
// would consume the outer nominal margin if carried below a fixed lintel.
const sill=cast(p,floor(p,-s,'Bath')+.08,s,0,-1,0,.1)
const sillHeight=sill.point.y-floor(p,-s,'Bath')
assert(near(sillHeight,.035,.002)&&outer.h-sillHeight<1.82)
let peak=0
for(const dx of [-.10,0,.10])for(const ds of [-.255,.255]){
 peak=Math.max(peak,floor(outer.x+dx,-F-ds,'Bath')-floor(outer.x,-F,'Bath'))
}
assert(peak>0&&outer.h-peak>1.82)
console.log('Trial passage starts',passage,'m, current sill',sillHeight,'m, flat-head margin',outer.h-peak-1.82)

let samples=0,runs=0
const minimum={pool:Infinity,cooling:Infinity}
function probe(x,s,key){
 const want=floor(x,-s,'Bath')
 const hit=cast(x,want+.08,s,0,-1,0,.16)
 assert(hit&&near(hit.point.y,want,.045),[x,s,hit?.point.y,want])
 for(let i=0;i<9;i++){
  const r=i===8?0:.21,angle=i*Math.PI/4
  const top=cast(x+r*Math.cos(angle),hit.point.y+.1,s+r*Math.sin(angle),0,1,0,3)
  assert(top&&top.distance+.1>=1.82,[x,s,i,top?.object.userData.name,top?.distance])
  minimum[key]=Math.min(minimum[key],top.distance+.1)
 }
 samples++
}
for(const off of [-.10,0,.10]){
 const y=station+off
 for(const [key,route] of Object.entries({
  pool:[[foot+.8,y],[b+off,y],[b+off,line+off],[p+off,line+off],[p+off,51.08],[7.45+off,51.08],[7.45+off,50.65]],
  cooling:[[foot+.8,y],[7.36+off,y],[7.36+off,61.47],[7.84+off,61.47],[7.84+off,63.2]]
 })){
  for(let i=1;i<route.length;i++){
   const [x,u]=route[i-1],[l,v]=route[i],n=Math.ceil(Math.hypot(l-x,v-u)/.05)
   for(let k=i===1?0:1;k<=n;k++)probe(x+(l-x)*k/n,u+(v-u)*k/n,key)
  }
  for(const path of [route,route.toReversed()])for(const speed of [1,3,6]){
    const pos={x:path[0][0],y:-path[0][1],level:'Bath'}
    assert(clear(pos.x,pos.y,pos.level))
    for(const [x,u] of path.slice(1)){
      const dx=x-pos.x,ds=u+pos.y,d=Math.hypot(dx,ds),n=Math.ceil(d/(.022*speed))
      for(let j=0;j<n;j++)walk(pos,1,0,Math.atan2(dx,-ds),d/(1.4*n*speed),speed)
      assert(pos.level==='Bath'&&Math.hypot(pos.x-x,pos.y+u)<.01,JSON.stringify({pos,x,u,speed}))
    }
    runs++
  }
 }
}
// Walk the corresponding E-level test strip. This is an access sensitivity
// test through a current first-class room, not an inferred through passage.
let eMinimum=Infinity,eSamples=0,eRuns=0
for(const off of [-.10,0,.10]){
 const y=gate+off
 for(let i=0;i<=134;i++){
   const x=inner.x+(outer.x-inner.x)*i/134
   const expected=floor(x,-y,x<6.18?'e':'E')
   const support=cast(x,expected+.08,y,0,-1,0,.16)
   assert(support&&near(support.point.y,expected,.045),[x,y,support?.point.y,expected])
   for(let j=0;j<9;j++){
    const r=j===8?0:.21,angle=j*Math.PI/4
    const upper=cast(x+r*Math.sin(angle),support.point.y+.10,y+r*Math.cos(angle),0,1,0,3)
    assert(upper&&upper.distance+.10>1.82,[x,y,j,upper?.distance,upper?.object.userData.name])
    eMinimum=Math.min(eMinimum,upper.distance+.10)
   }
   eSamples++
 }
 for(const speed of [1,3,6])for(const dir of [-1,1]){
   const pos={x:dir>0?inner.x:outer.x,y:-y,level:dir>0?'e':'E'}
   const d=outer.x-inner.x,n=Math.ceil(d/(.022*speed))
   for(let j=0;j<n;j++)walk(pos,1,0,dir*Math.PI/2,d/(1.4*n*speed),speed)
   assert(pos.level===(dir>0?'E':'e')&&near(pos.x,dir>0?outer.x:inner.x,.01))
   eRuns++
 }
}
assert.equal(eRuns,18)
// Study 314. Test the vertical projection on E. Even with clear floor
// there, the route crosses the inferred E044 threshold, not a known
// passage. This test is no evidence for the location of a control.
const projection=spaces.filter(o=>o.deck==='E'&&o.box[0]<F&&F<o.box[1]&&o.box[2]<outer.x&&outer.x<o.box[3])
assert.deepEqual(projection.map(o=>o.id),['E044'])
let pairs314=0,low314=Infinity
for(const dx of [-.429,0,.429])for(let i=0;i<=100;i++){
 const x=outer.x+dx,y=gate+(F-gate)*i/100
 assert(clear(x,-y,'E'))
 for(const offset of [-.21,0,.21]){
   const z=floor(x+offset,-y,'E')
   const support=cast(x+offset,z+.1,y,0,-1,0,.15)
   const top=cast(x+offset,z+.1,y,0,1,0,4)
   assert(support&&near(support.distance,.10,.045)&&top&&top.distance+.10>1.82)
   low314=Math.min(low314,top.distance+.10)
   pairs314++
 }
}
console.log('E044 outer axis trial',pairs314,'pairs, minimum',low314)
console.log(eRuns,'E approach walks,',eSamples,'supports,',eSamples*9,'overhead rays, minimum',eMinimum)

useDoorCollision()
assert.equal(runs,36)
console.log(runs,'directional walks,',samples,'supports,',samples*9,'overhead rays, minimum',minimum)
