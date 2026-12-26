// Study 396. Court 14b, starboard shelter-deck row between the crossing and stair.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,floor,useDoorCollision,clear,views,shortcuts,zone} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {cDeckPaths} from './cdeck44.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const station=px=>98.36+(6570-px)*(q.stewards[3]-98.36)/(6570-5838)
const cols=[6570,6503,6438,6311,6184,6057,5924]
const arcs=[6532,6464,6358,6223,6140,6041]
const fitted=[99.27,100.89,103.53,106.64,108.54,111.06]
const names=['Starboard pantry','Starboard service','C-117','C-119','C-121','Starboard Marconi and postal staff']
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const paths=cDeckPaths(nav,q)
useDoorCollision(system.blocks)
for(const [i,name] of names.entries()){
 const room=atlas.spaces.find(o=>o.id==='C'+(311+i))
 const link=atlas.links.find(g=>g.id==='X'+(649+i))
 assert.equal(room.name,name)
 assert.equal(link.name,name)
 assert.deepEqual(link.spaces,['C023',room.id])
 assert(Math.abs(room.box[0]-station(cols[i]))<=.0051,name)
 assert(Math.abs(room.box[1]-station(cols[i+1]))<=.0051,name)
 const leaf=system.leaves.find(d=>d.label===name&&d.kind==='room')
 assert(Math.abs(leaf.s-fitted[i])<.001&&Math.abs(leaf.s-station(arcs[i]))<.115,name)
 assert.equal(leaf.us,i===1||i===4?-1:1,name)
 const furniture=nav.fit28.filter(row=>row[0]===name)
 assert.equal(furniture.filter(p=>p[1]==='Press').length,1,name)
 if(name.startsWith('C-')){
  const beds=furniture.filter(p=>p[1]==='Bed')
  assert.equal(beds.length,2)
  assert(beds.every(([,,,,w,h])=>Math.max(w,h)===1.97))
  assert(nav.upper29.includes(name))
 }
 if(i===5){
  assert.equal(furniture.filter(p=>p[1]==='Sofa').length,2)
  assert(Math.abs(leaf.x-6.08)<.001)
  assert.equal(zone(6.54,-111.06,'C'),'C Deck · first-class cabin alley')
  assert.equal(zone(4.85,-114.38,'C'),'C Deck · Starboard maids and valets station')
  assert(!clear(7.03,-114.38,'C'))
 }
 const path=paths.find(p=>p[0][0]===7.68&&Math.abs(p[0][1]-leaf.s)<.001)
 assert(path,name)
 assert(!clear(leaf.x,-leaf.s,'C'))
 const eye={x:7.68,y:leaf.z+1.6,z:leaf.s}
 assert.equal(system.target(eye,{x:-1,z:0},'C'),leaf,name)
 assert(system.set(leaf,true,eye))
 for(let j=0;j<24;j++){
  system.advance(1/60,eye)
  assert(clear(eye.x,-eye.z,'C'),name)
 }
 if(i===5)assert(leaf.dx>.99&&leaf.hx+leaf.w<7.03)
 assert(clear(leaf.x,-leaf.s,'C'),name)
 for(const speed of [1,3,6])for(const line of [path,path.toReversed()]){
  const [[x,t,level],...steps]=line,pos={x,y:-t,level}
  for(let j=0;steps.length&&j<10000;j++)
   assert(!stepRoute(pos,steps,j%2?.016:.08,speed).blocked,JSON.stringify({pos,next:steps[0],speed}))
  assert.equal(steps.length,0)
 }
 const [x,s]=path.at(-1)
 assert.equal(system.target({x,y:leaf.z+1.6,z:s},{x:1,z:0},'C'),leaf,name)
 system.set(leaf,false)
 system.advance(1)
}
const [,u,v]=views[shortcuts.indexOf('CABIN106')]
assert(zone(u,v,'C').includes('C-117')&&clear(u,v,'C'))
useDoorCollision(null)
console.log('Six door positions, nine berths, 36 walks and two-sided targeting passed')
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
function ray(x,t,h,dx,ds){
 const v=new Vector3(dx,0,ds)
 return new Raycaster(new Vector3(x,floor(x,-t,'C')+h,t),v.clone().normalize(),0,v.length())
   .intersectObjects(meshes,false).map(r=>[r.object.userData.name||r.object.name,...r.point.toArray()])
}
for(const h of [.24,1.15,1.65]){
 for(const offset of [-.16,0,.16])assert.deepEqual(ray(7.45,111.06+offset,h,-1.85,0),[])
 for(const x of [4.10,4.85,5.60]){
  assert.deepEqual(ray(x,114.15,h,0,1.38),[])
  assert(ray(x,113.62,h,0,.32).length,'staff saloon boundary')
 }
 assert(ray(6.89,114.38,h,.28,0).length,'former alley doorway')
}
for(const x of [4.1,4.85,5.6])for(const s of [114.1,114.9]){
 const origin=new Vector3(x,floor(x,-s,'C')+1.60,s)
 for(const sign of [-1,1]){
  const [hit]=new Raycaster(origin,new Vector3(0,sign,0),0,1.8).intersectObjects(meshes,false)
  assert(hit&&Math.abs(hit.distance-(sign>0?.937:1.60))<.005)
 }
}
console.log('30 wall and opening rays, 12 floor and ceiling probes passed')
