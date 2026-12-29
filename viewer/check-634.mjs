// The four C landing leaves. There is no open walking surface outboard.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Box3,Group,DoubleSide,Raycaster,Vector3,Matrix4,BufferGeometry,Float32BufferAttribute} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,p,q,views,shortcuts,clear,floor,useDoorCollision,walk} from './walk.js'
import {assets} from './sections.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'
const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b])
// The 12 px photographic pitch is local. Do not propagate along the hull.
const pitch=1.37/12
near((457-408)*pitch,170.91-165.43,.12)
near((515-493)*pitch,161.32-158.75,.08)
near((532-515)*pitch,158.75-156.95,.15)
const outboard=nav.cabinLights.filter(r=>r.s>155&&r.s<158)
const vent=outboard.find(r=>r.s===156)
const port=outboard.find(r=>r.s===156.9)
assert.equal(vent.room,'Starboard surgery')
assert.equal(port.room,'C-102')
// Trial 150 mm transverse wall with existing 84 mm projecting sills.
near(vent.s+vent.w+.084+.075,156.3194)
near(port.s-port.w-.084-.075,156.5143)
const mouths=nav.roomDoors.filter(([level,s,,w])=>level==='C'&&s>156&&s<157.85)
near(Math.max(...mouths.map(([,s,,w])=>s+w/2)),157.66)
// Nominal hinge columns on the shell, distinct from the inboard doors.
const projected=[]
for(const [scale,wall,entrance,aft,fore] of [
 [778/19.2024,4229,4073,3726,3832],[778/19.2024,4225,4074,3700,3815],
 [38.85,3278,3129.5,2792,2888],[38.85,3281.5,3137,2774,2895]
]){
 for(const [s,pivot] of [[169.4,aft],[166.7,fore]]){
  const house=s-.655-(wall-pivot)/scale
  const face=s-.655-(entrance-pivot)/scale
  projected.push(house)
  assert(face-house>3.70&&face-house<3.86)
  assert(face<160.20&&face>159.39)
 }
}
near(Math.min(...projected),155.682,.001)
near(Math.max(...projected),156.330,.001)
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const doors=system.leaves.filter(d=>d.landing634)
assert.equal(doors.length,4)
if(!process.argv.includes('--geometry634')){
 const ledger=readFileSync('docs/spaces/doors32.csv','utf8').trim().split('\n')
 for(const [id,gate,room] of [[30,'X982','C053'],[31,'X983','C053'],[60,'X948','C052'],[61,'X949','C052']]){
  const row=ledger.find(r=>r.startsWith(id+',Landing,')).split(',')
  assert.deepEqual(row.slice(6,9),[gate,room,'Unresolved'])
  assert(doors.some(d=>d.s===+row[4]&&Math.abs(d.x-Number(row[3]))<.0006))
 }
}
const shell=process.argv.includes('--shell-only')
const fixed=[],moving=new Group()
const bound=new Box3(new Vector3(-16,-4.6,165),new Vector3(16,-2,171))
for(const name of shell?['shell']:assets){
 const buf=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(!o.isMesh||!bound.intersectsBox(new Box3().setFromObject(o)))return
  o.material.side=DoubleSide
  if(/^\w+\.(?:Landing|DoorStrap|DoorPin)\./.test(o.userData.name)&&system.bind(moving,o.userData.name,o.geometry,o.material))return
  o.raycast=acceleratedRaycast
  o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
  fixed.push(o)
 })
}
useDoorCollision(system.blocks)
let targets=0,rays=0,walks=0,poses=0
const id=h=>h.object.userData.name||h.object.name
function cast(x,s,z,dir,dist){
 rays++
 return new Raycaster(new Vector3(x,z,s),new Vector3(dir,0,0),0,dist).intersectObjects([...fixed,...moving.children],false)
}
function inspect(d,open){
 const h=Math.sign(d.x)
 for(const reverse of [false,true]){
  const sign=reverse?-h:h
  const X=h*(reverse?15.62:11.95)
  for(const height of [p.standing,p.seated]){
   const Y=floor(11.95*h,-d.s,'C')+height
   const eye={x:X,y:Y,z:d.s}
   assert.equal(system.target(eye,{x:sign,z:0},'C'),d)
   targets++
   const hit=cast(X,d.s,Y,sign,3.6)
   if(open)assert(!hit.length,hit.map(id))
   else{
    assert.equal(id(hit[0]),'shell.Landing.chalk')
    assert(hit[0].face.normal.x*sign<-.95,[d.s,sign,hit[0].face.normal.x])
   }
  }
  // Allow for the parked leaf beside the hinge and test all four sides of its frame.
  for(let i=-5;i<=5;i++)for(let j=-9;j<=9;j++){
   const hit=cast(X,d.s+(i<0?.104:.116)*i,d.z+.97+j*.1,sign,3.6)
   if(open)assert(!hit.length,[d.s,i,j,hit.map(id)])
   else assert(hit.length&&hit.some(t=>id(t).includes('.Landing.'))&&hit.every(t=>moving.children.includes(t.object)),[d.s,i,j,hit.map(id)])
  }
  if(open)for(const [ds,z] of [[-.628,1],[.628,1],[0,.022],[0,1.918]]){
   const hit=cast(X,d.s+ds,d.z+z,sign,3.6)
   assert(hit.length&&hit.some(t=>id(t).includes('LandingRim634')),[d.s,ds,z,hit.map(id)])
  }
 }
 for(const speed of [1,3,6]){
  const pos={x:11.95*h,y:-d.s,level:'C'}
  assert(clear(pos.x,pos.y,pos.level))
  for(let j=0;j<60;j++)walk(pos,1,0,h*Math.PI/2,.04,speed)
  assert(pos.level==='C'&&Math.abs(pos.x)>12.3&&Math.abs(pos.x)<Math.abs(d.x)-.21,pos.x)
  assert(!clear(d.x,-d.s,'C'))
  walks++
 }
}
for(const [start,h,s] of [['GATE634P',-1,166.7],['GATE634S',1,169.4]]){
 const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf(start)]
 assert.equal(k,'C')
 near(x,h*11.95)
 near(y,-s)
 near(yaw,h*Math.PI/2)
 assert(clear(x,y,k))
 const d=doors.find(t=>t.s===s&&h*t.x>0)
 for(const eye of [p.standing,p.seated]){
  const z=floor(x,y,k)+eye+Math.abs(x-d.x)*Math.tan(pitch)
  assert(z>d.z+.05&&z<d.z+d.h-.05)
 }
}
for(const d of doors){
 const h=Math.sign(d.x)
 assert.equal(d.kind,'shell')
 assert.equal(d.family,'Landing')
 assert([166.7,169.4].includes(d.s))
 near(d.hs,d.s-.655)
 near(d.hx,d.x+h*.096,.004)
 near(d.z-floor(d.x,-d.s,'C'),.317,.002)
 assert(evidence(d.label,d).items.some(([k])=>k==='Hinge'))
 inspect(d,false)
 // The yellow band follows the shell at each end of a shut panel.
 for(const s of [d.s-.59,d.s+.59]){
  const depth=q.paint56.edgeDepth
  const j=depth.findIndex(([t])=>t>s)
  const [a,u]=depth[j-1],[b,v]=depth[j]
  const edge=floor(d.x,-s,'B')-u-(s-a)*(v-u)/(b-a)
  for(const [delta,mat] of [[.001,'chalk'],[-.001,'yellow'],[-q.paint56.stripe+.001,'yellow'],[-q.paint56.stripe-.001,'hull']]){
   const hit=cast(h*15.62,s,edge+delta,-h,2)
   assert.equal(id(hit[0]),'shell.Landing.'+mat)
   assert(hit[0].face.normal.x*h>.95,[d.s,h,mat])
  }
 }
 // Test the entire moving face and fittings against fixed export triangles.
 const vertices=[]
 for(const {original,ranges} of moving.userData.doors){
  for(const r of ranges)if(r.leaf===d)vertices.push(...original.slice(r.start,r.end))
 }
 assert(vertices.length>0)
 const panel=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(vertices,3))
 panel.computeBoundingBox()
 const rotation=new Matrix4(),end=new Matrix4().makeTranslation(-d.hx,0,-d.hs)
 for(let j=0;j<=180;j++){
  rotation.makeRotationY(h*j*Math.PI/360).setPosition(d.hx,0,d.hs).multiply(end)
  for(const o of fixed){
   const local=o.matrixWorld.clone().invert().multiply(rotation)
   assert(!o.geometry.boundsTree.intersectsGeometry(panel,local),[d.s,h,j,o.userData.name])
  }
  poses++
 }
 system.set(d,true)
 system.advance(1)
 system.sync(moving)
 near(d.dx,h)
 near(d.ds,0)
 inspect(d,true)
 for(const o of doors)if(o!==d)assert(!o.open)
 system.set(d,false)
 system.advance(1)
 system.sync(moving)
 inspect(d,false)
}
for(const d of doors)system.set(d,true)
system.advance(1)
system.sync(moving)
for(const d of doors)inspect(d,true)
for(const d of system.leaves.filter(d=>d.kind==='shell'&&!d.landing634)){
 const h=Math.sign(d.x)
 const eye={x:d.x-1.20*h,z:d.s,y:d.z+d.h/2}
 assert.notEqual(system.target(eye,{x:h,z:0},'C'),d)
}
useDoorCollision(null)
console.log('634 · landing ports', {shell,targets,rays,walks,poses})
