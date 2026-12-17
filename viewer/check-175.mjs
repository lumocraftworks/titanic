import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'

const axis=14.235
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.label==='G Deck · Third-class room by court')
assert.equal(leaves.length,7)
let stacks=0,stands=0
for(let id=246;id<=252;id++){
 const [k,a,b,l,r,name]=nav.lowerRooms[id-1]
 assert.equal(k,'g')
 assert.equal(name,'G Deck · Third-class room by court')
 const short=id<250
 const fixtures=nav.fittings63.filter(([K,x,s])=>K===k&&x>l&&x<r&&s>a&&s<b)
 const bunks=fixtures.filter(f=>f[5]==='bunk'),wash=fixtures.filter(f=>f[5]==='wash')
 assert.equal(bunks.length,short?1:2)
 assert.equal(wash.length,short?0:1)
 stacks+=bunks.length
 stands+=wash.length
 if(!short)continue
 const [,,s,w,h]=bunks[0]
 assert(Math.abs(s-(a+b)/2)<.001&&w===.59&&h===1.95)
 assert((b-a-h)/2-.037>.05)
 const door=leaves.find(d=>d.x>l&&d.x<r&&Math.abs(d.s-(id<248?b:a))<.001)
 assert(door&&Math.abs(Math.abs(door.s-axis)-.45)<.001)
}
assert.equal(stacks,10)
assert.equal(stands,3)
// The inquiry gives aggregate places, not a key to individual cabin numbers.
assert.equal(34-2*stacks,14)

useDoorCollision(doors.blocks)
try{
 for(const speed of [1,3,6]){
   const p={x:-3.9,y:-axis,level:'g'}
   for(const target of [-9.45,-3.9]){
     const dx=target-p.x,dt=Math.abs(dx)/travelSpeed(speed),n=Math.ceil(dt*30)
     for(let i=0;i<n;i++)walk(p,1,0,Math.sign(dx)*Math.PI/2,dt/n,speed)
     assert(p.level==='g'&&Math.hypot(p.x-target,p.y+axis)<.001)
   }
 }
 for(const d of leaves.filter(d=>d.s<16)){
   assert(!clear(d.x,-d.s,'g'))
   const eye={x:d.x,y:floor(d.x,-axis,'g')+1.48,z:axis}
   assert.equal(doors.target(eye,{x:0,z:Math.sign(d.s-axis)},'g'),d)
 }
}finally{useDoorCollision(null)}
const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const panel=scene.children.find(o=>o.userData.name==='shell.chalk')
panel.material.side=DoubleSide
panel.geometry.boundsTree=new MeshBVH(panel.geometry)
panel.raycast=acceleratedRaycast
for(const x of [-4.53,-6.93,-8.56])for(const h of [.15,1.12,1.94])for(const direction of [-1,1]){
 const ray=new Raycaster(new Vector3(x,floor(x,-axis,'g')+h,axis),new Vector3(0,0,direction),0,.6)
 const sample=ray.intersectObject(panel,false)[0]
 assert(sample&&Math.abs(sample.distance-(x===-4.53?.45:.413))<.001,[x,h,direction,sample?.distance])
}
console.log('G court alley: 18 partition probes, six closed-door walks, four opposed targets. 20 of 34 places fitted.')
