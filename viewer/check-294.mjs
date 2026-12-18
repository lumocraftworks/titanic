// Independent pixel traces. Study 298 implements the screened passage and two runs.
import assert from 'node:assert/strict'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,clear,floor,move} from './walk.js'
const meshes=[]
const bounds=new Box3(new Vector3(-6,-13,44),new Vector3(8,-5,64))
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
const n=t=>t.object.userData.name||t.object.parent.userData.name
const raw=readFileSync('docs/spaces/return294.csv','utf8').trim().split('\n').slice(1)
const near=(a,b,tol=.001)=>Math.abs(a-b)<tol
const traces=[0,4].map(col=>Object.fromEntries(raw.map(line=>{
 const [id,...values]=line.split(',')
 const [l,r,t,b]=values.slice(col,col+4).map(Number)
 assert(l<r&&t<b,id)
 return [id,{l,r,t,b,y:(t+b)/2,x:(l+r)/2}]
})))
const bank=nav.obstacles.find(([k,a])=>k==='e'&&a===q.liftFront)
const hall=nav.areas.find(([k])=>k==='e')
const along=nav.stairs.find(([label,k])=>label==='Grand forward'&&k==='e')
const cross=q.passage.doors.find(([k])=>k==='e')[1]
const [s,foot,head,width]=q.bathStair
const [,,w]=q.grand.forward
const fits=traces.map((r,i)=>{
 const B=r.lifts,U=r['up-run'],P=r['port-run'],E=r.entry
 const x=v=>(v-B.y)*(bank[4]-bank[3])/(B.b-B.t)
 const station=u=>bank[1]+(B.r-u)*(hall[2]-bank[1])/(B.r-E.l)
 assert(near(P.b,U.t)&&near(P.t,B.t))
 // Even allowing three pixels of reading error on each axis, the centre of
 // the forked UP run is closer to the lift midline than to the dividing mark.
 assert(Math.abs(U.y-B.y)+6<Math.abs(U.y-U.t)-6)
 assert(Math.abs(x(U.y))<.12&&x(U.t)<-.97)
 assert(near(x(P.y),-2.03,.09))
 assert(near(station(B.l),bank[2],.14))
 assert(near(station(U.r),along[5],.24))
 assert(r['E-27'].r===r['E-26'].l&&r['E-26'].r===r['gate-crossing'].l)
 assert(r['gate-crossing'].r===r.ladies.l&&r.ladies.l===r['aft-bath'].l)
 assert(r['E-26'].b===r.alley.t&&r['E-27'].b===r.alley.t)
 assert(station(E.r)<cross-.61&&cross+.61<station(E.l))
 const out={foot:station(U.l),up:x(U.y),down:x(P.y),span:x(U.b)-x(U.t),
  divider:station(r['E-26'].l),alley:x(r.alley.t),front:station(r['gate-crossing'].x),
  forwardBath:station(r['forward-bath'].r),link:station(r['bath-link'].x)}
 console.log(i?'E plate':'White Star',out)
 return out
})
const [L,A]=fits
assert(near(L.foot,A.foot,.18)&&near(L.divider,A.divider,.25)&&near(L.front,A.front,.27))
assert(L.forwardBath<48&&A.forwardBath<48)
assert.equal(along[3],0)
assert(!nav.divided.includes(nav.stairs.indexOf(along)))
assert.equal(nav.stairs.filter(([label,k])=>label==='Grand return'&&k===along[2]).length,2)
assert.deepEqual(nav.stairs.find(([label])=>label==='Baths'),['Baths','Bath','8',s,foot,head,width,'x'])
const position=u=>bank[1]+(traces[0].lifts.r-u)*(hall[2]-bank[1])/(traces[0].lifts.r-traces[0].entry.l)
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const marker=atlas.links.find(l=>l.id==='X1137')
assert.equal(marker.kind,'open edge')
assert.equal(marker.width,1.22)
assert.deepEqual(marker.spaces,['E016','E054'])
const [[,projected,wall]]=marker.points
assert(near(projected,L.front,.04)&&near(projected,A.front,.18)&&wall===6.18)
// An opening on this axis fits between both drawings' gate and lavatory limits.
// Test the new bridge between the previous supports under the D slab.
for(const [r,fit] of [[traces[0],L],[traces[1],A]]){
 const stem=r['gate-crossing']
 const half=(stem.r-stem.l)/2*(hall[2]-bank[1])/(r.lifts.r-r.entry.l)
 assert(Math.abs(fit.front-projected)+.61<half)
}
for(const delta of [-.50,0,.50]){
 const t=projected+delta
 for(const x of [4.56,4.92,5.2]){
  const support=cast(x,t,.5,0,-1,0,.75)[0]
  assert(support&&n(support)==='shell.deck'&&near(support.distance,.5,.004))
  const above=cast(x,t,.5,0,1,0,3)[0]
  assert(above&&near(above.distance+.5,2.623,.004))
 }
}
const doors=[position(2126.5),position(1982.5)]
assert(doors[0]>q.liftFront&&doors[0]<L.divider&&doors[1]>L.divider&&doors[1]<L.foot)
// The E-26 and E-27 openings still await room geometry.
let probes=0
for(const centre of doors)for(const offset of [-.2,0,.2]){
 const t=centre+offset
 assert(clear(3.68,-t,'e')&&clear(6.85,-t,'E'))
 assert(!clear(5.2,-t,'e')&&!clear(5.2,-t,'E'))
 const hits=cast(6.85,t,1.45,-1,0,0,3.2)
 for(const wall of [6.221,6.139,4.366,4.274]){
  assert(hits.some(h=>n(h)==='shell.chalk'&&near(h.point.x,wall)),[t,wall])
 }
 const below=cast(5.62,t,.5,0,-1,0,1)[0]
 assert(below&&n(below)==='shell.deck'&&near(below.distance,.62,.004))
 probes++
}
assert(!cast(6.85,cross,1.45,-1,0,0,3.2).length)
const p={x:6.85,y:-cross,level:'E'}
move(p,3.68-p.x,0)
assert(near(p.x,3.68)&&p.level==='e')
move(p,0,-L.front-p.y)
assert(near(-p.y,L.front)&&p.level==='e')
console.log(doors,'projected entries,',probes,'blocked approaches. Existing approach from aft',p)
// Study 298. The previously obstructed samples should now clear the new flight.
const rise=(q.levels.e-q.levels.Bath)/16,side=head-width/2,tail=along[4]
assert.deepEqual(nav.stairs.find(([name])=>name==='Baths upper'),['Baths upper','8','e',side,s+width/2,tail,width])
for(const fit of fits){
 assert(near(side,fit.down,.06)&&near(tail,fit.foot,.03)&&near(along[6],fit.span,.02))
 assert(near(fit.up,along[3],.12))
}
assert(rise<q.maxRiser&&near(q.levels['8'],q.levels.e-rise*9))
const [start,end,left,right]=atlas.spaces.find(r=>r.id==='F032').box
assert(s-width/2>start&&tail<end&&side-width/2>left&&foot===right)
assert(head< -Math.max(L.span,A.span)/2-.25)
assert(w>0&&q.grandCurves.lower.flare===0&&q.grandCurves.lower.bow===0)
let count=0,min=Infinity
for(const off of [-.4,0,.4]){
 for(let i=0;i<9;i++){
   const x=side+off,t=tail-(tail-s-width/2)*(i+.5)/9
   const bottom=-rise*i
   const tread=cast(x,t,bottom+.16,0,-1,0,.20)[0]
   assert(tread&&near(tread.distance,.16,.015),[x,t,tread?.distance])
   assert(!cast(x,t,bottom+.025,0,1,0,1.975).length)
   count++
 }
 for(let i=0;i<7;i++){
   const x=head+(foot-head)*(i+.5)/7
   const upper=cast(x,s+off,0,0,1,0,4)[0]
   assert(upper&&n(upper)==='shell.deck')
   min=Math.min(min,upper.distance+(i+9)*rise)
   count++
 }
}
assert(min>2.95&&count===48)
console.log(count,'stair samples without a collision. Transverse minimum overhead',min)
