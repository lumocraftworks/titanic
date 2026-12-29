import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Raycaster,PerspectiveCamera,DoubleSide} from 'three'
import {computeBoundsTree,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,walk,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const system=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(system.blocks)
const gates=system.leaves.filter(d=>d.family==='GrandEntry')
assert.equal(gates.length,4)
for(const hand of [-1,1]){
 const pair=gates.filter(d=>d.x*hand>0)
 assert(!clear(hand*7.65,-58.23,'T'))
 for(const d of pair)for(const dir of [-1,1]){
   const eye={x:d.x-.55*dir,z:d.s,y:d.z+1.55}
   assert.equal(system.target(eye,{x:dir,z:0},'T'),d)
 }
 system.set(pair[0],true)
 system.advance(1)
 assert(pair.every(d=>d.open&&d.dx*hand<-.99))
 for(const dir of [-1,1])for(const speed of [1,3,6]){
   const pos={level:'T',x:7.65*hand-dir,y:-58.23}
   for(let i=0;i<100;i++)walk(pos,1,0,dir*Math.PI/2,.02/(1.4*speed),speed)
   assert(Math.abs(pos.x-7.65*hand-dir)<.01)
 }
 assert.equal(system.set(pair[1],false,{x:7.65*hand,z:58.23}),false)
 system.set(pair[1],false)
 system.advance(1)
 assert(!clear(hand*7.65,-58.23,'T'))
}
const after=system.leaves.filter(d=>d.family==='AfterAccess'&&!d.gate608)
assert.equal(after.length,2)
for(const d of after){
 assert(!clear(d.x,-d.s,'V'))
 for(const dir of [-1,1]){
   const eye={x:d.x,z:d.s-dir*.56,y:d.z+1.55}
   assert.equal(system.target(eye,{x:0,z:dir},'V'),d)
 }
 system.set(d,true)
 system.advance(1)
 for(const dir of [-1,1])for(const speed of [1,3,6]){
   const pos={level:'V',x:d.x,y:-d.s+dir}
   for(let i=0;i<100;i++)walk(pos,1,0,dir>0?Math.PI:0,.02/(1.4*speed),speed)
   assert(Math.abs(pos.y+d.s+dir)<.01)
 }
 system.set(d,false)
 system.advance(1)
}
const meshes=new Map()
for(const key of ['shell','after','fine-bridge']){
 const b=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   meshes.set(o.userData.name,o)
 })
}
// Trace the clinker boat from above. End frames can fit at the vertices
// and still emerge through a diagonal of the triangulated bilge.
const ribs=meshes.get('LifeboatFrames.03'),boat=meshes.get('shell.Boat.03.chalk')
const ray=new Raycaster(),ids=ribs.geometry.index,a=ribs.geometry.attributes.position
const world=i=>new Vector3().fromBufferAttribute(a,i).applyMatrix4(ribs.matrixWorld)
let count=0
function test(p){
 if(p.y-ribs.matrixWorld.elements[13]>1.1)return // external rubbing strake
 ray.set(p.clone().add(new Vector3(0,2,0)),new Vector3(0,-1,0))
 assert(ray.intersectObject(boat)[0]?.distance>2.0001,JSON.stringify(p))
 count++
}
for(let i=0;i<a.count;i++)test(world(i))
for(let i=0;i<ids.count;i+=3){
 const v=[0,1,2].map(j=>world(ids.getX(i+j)))
 test(v[0].clone().add(v[1]).add(v[2]).divideScalar(3))
 for(let k=0;k<3;k++)test(v[k].clone().lerp(v[(k+1)%3],.5))
}
console.log(count,'internal timber probes, 12 entrance walks and 12 D compartment walks passed')
// Require both materials in frame and reject coincident hits across each pair.
for(const [x,y,s,yaw,pitch,left,right] of [
 [-1.02,2.924,-31.13,.141,-.553,'B.Forecastle','shell.Recess.iron'],
 [-11.006,.049,177.924,1.258,-.328,'shell.Hatch4.iron','after.Hatch4.port']
]){
 const objects=[left,right].map(name=>meshes.get(name))
 for(const o of objects){
   computeBoundsTree.call(o.geometry)
   o.raycast=acceleratedRaycast
 }
 const c=new PerspectiveCamera(61,1.7,.035,3500)
 const seen=new Set()
 for(let t=-1;t<=1;t++){
   c.position.set(x+.18*t,y,s)
   c.rotation.set(pitch,-yaw+.03*t,0,'YXZ')
   c.updateMatrixWorld()
   for(let j=-25;j<25;j++)for(let i=-40;i<40;i++){
     ray.setFromCamera({x:i/40,y:j/25},c)
     const hits=ray.intersectObjects(objects,false)
     if(!hits.length)continue
     seen.add(hits[0].object)
     const other=hits.find(h=>h.object!==hits[0].object)
     if(other)assert(other.distance-hits[0].distance>.0001,left+' coincident surface')
   }
 }
 assert.equal(seen.size,2)
 console.log(left,'and',right,'passed 12,000 rays')
}
