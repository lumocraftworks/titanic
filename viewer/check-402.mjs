// Study 402 · C Deck staff dining and waiting seats.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,floor,useDoorCollision,clear,views,shortcuts,zone} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const room='Starboard Marconi and postal staff'
const staff='Starboard maids and valets saloon'
for(const [name,count] of [[room,1],[staff,2],['Port barber shop',0]]){
 const rows=nav.fit28.filter(row=>row[0]===name)
 assert.equal(rows.filter(r=>r[1]==='Dining table').length,count)
 assert.equal(rows.filter(r=>r[1]==='Sofa').length,count+1)
}
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(system.blocks)
const leaf=system.leaves.find(d=>d.label===room&&d.kind==='room')
const eye={x:7.68,y:leaf.z+1.6,z:leaf.s}
assert(system.set(leaf,true,eye))
system.advance(1,eye)
for(const aisle of [4.49,5.79]){
 const path=[[7.68,111.06,'C'],[aisle,111.06,'C'],[aisle,113.4,'C']]
 for(const speed of [1,3,6])for(const line of [path,path.toReversed()]){
  const [[x,t,level],...steps]=line,pos={x,y:-t,level}
  for(let j=0;steps.length&&j<10000;j++)
   assert(!stepRoute(pos,steps,j%2?.016:.08,speed).blocked,JSON.stringify({pos,next:steps[0],speed}))
  assert.equal(steps.length,0)
 }
}
useDoorCollision(null)
const meshes=[]
const bounds=new Box3(new Vector3(3,-5,109),new Vector3(8,-1,116))
for(const part of ['shell','amidships','fine-amidships','room-amidships-6','room-amidships-7']){
 const file=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||/RoomLeaf/.test(m.userData.name||m.name)||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
for(const [x,h] of [[3.65,.954],[4.02,.485],[4.49,0],[5.14,.771],[5.79,0],[6.26,.485],[6.62,.954]]){
 const s=112.43,z=floor(x,-s,'C')
 const hit=new Raycaster(new Vector3(x,z+1.15,s),new Vector3(0,-1,0),0,1.3).intersectObjects(meshes,false)[0]
 assert(hit&&Math.abs(hit.point.y-z-h)<.025,JSON.stringify({x,h,actual:hit?.point.y-z}))
}
console.log('C staff dining · 3 tables, 6 settees, 12 walks and 7 vertical sections passed')
