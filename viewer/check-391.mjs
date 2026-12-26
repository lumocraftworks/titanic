// Study 391. Compare cabin boundaries to the C plan and test the two port exits.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,floor,useDoorCollision,clear,serviceCode,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {cDeckPaths} from './cdeck44.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const stair=q.stewards[3]
const station=px=>stair+(5838-px)*(px>=5838?(stair-98.36)/735:(129-stair)/539)
const cols=[6573,6442,6310,6177,6048,5921,5791,5752,5619,5489,5299]
const slots=[6536,6341,6278,6085,6020,5821,null,5657,5583,null]
const names=[126,128,130,132,134,136,'Port pantry passage',138,140,'Port barber shop']
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
for(const [i,n] of names.entries()){
 const name=typeof n==='number'?'C-'+n:n
 const room=atlas.spaces.find(o=>o.id==='C'+(276+i))
 const link=atlas.links.find(g=>g.id==='X'+(602+i))
 assert.equal(room.name,name)
 assert.equal(link.name,name)
 assert(room.access.includes(link.id))
 assert(Math.abs(room.box[0]-station(cols[i]))<=.0051,name)
 assert(Math.abs(room.box[1]-station(cols[i+1]))<=.0051,name)
 const leaf=system.leaves.find(d=>d.label===name&&d.kind==='room')
 assert(leaf,name)
 if(!slots[i]){
  assert(shortcuts.includes(serviceCode(name)))
  assert(link.spaces.includes(i===6?'C038':'C044'))
  continue
 }
 assert(Math.abs(leaf.s-station(slots[i]))<=.0051,name)
 assert.equal(leaf.us,[126,130,134,140].includes(n)?-1:1)
 const beds=nav.fit28.filter(([room,t])=>room===name&&t==='Bed')
 assert.equal(beds.length,2)
 assert(beds.every(([,,,,w,h])=>Math.max(w,h)===1.97))
 assert(nav.upper29.includes(name))
}
const mouth=atlas.links.find(g=>g.id==='X1743')
assert.deepEqual(mouth.spaces,['C022','C282'])
assert.equal(mouth.kind,'open edge')
assert(!nav.fit28.some(([name])=>name===names[6]))
useDoorCollision(system.blocks)
const paths=cDeckPaths(nav,q)
const branch=paths.find(line=>line[0][1]===117.46&&line.at(-1)[0]===-1.92)
const barber=paths.find(line=>line.at(-1)[0]===-4.26&&line.at(-1)[1]===128.52)
for(const label of [names[6],names[9]]){
 const d=system.leaves.find(d=>d.label===label&&d.kind==='room')
 assert(!clear(d.x,-d.s,'C'))
 system.set(d,true)
}
assert(clear(-7.03,-117.46,'C'))
system.advance(1)
const lines=[barber,[...branch,[1.92,stair,'B']],
 [...branch.slice(0,-1),[-1.92,stair+1,'C'],[1.92,stair+1,'C'],[1.92,stair,'C'],[-1.92,stair,'d']]]
for(const line of lines)for(const speed of [1,3,6])for(const path of [line,line.toReversed()]){
 const [x,t,level]=path[0],pos={x,y:-t,level},steps=path.slice(1)
 for(let i=0;steps.length&&i<12000;i++){
  const result=stepRoute(pos,steps,i%2?.016:.08,speed)
  assert(!result.blocked,JSON.stringify({pos,next:steps[0],speed}))
 }
 assert.equal(steps.length,0)
 assert.equal(pos.level,path.at(-1)[2])
}
useDoorCollision(null)
console.log('8 registered cabin fronts, 24 berths, 18 walks between the alley, B and D landings or barber shop')
const meshes=[]
const bounds=new Box3(new Vector3(-8,-5,115),new Vector3(-1,-1,130))
for(const part of ['shell','amidships','fine-amidships','room-amidships-7']){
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
 for(const offset of [-.18,0,.18]){
  assert.deepEqual(ray(-7.45,117.46+offset,h,5.50,0),[])
  assert.deepEqual(ray(-4.26+offset,128.44,h,0,1.2),[])
 }
 // The old C282 door centre is now inside the C-136 opening.
 assert.deepEqual(ray(-7.18,116.17,h,.30,0),[])
 for(const old of [114.38,125.74])assert(ray(-7.18,old,h,.30,0).length,'former alley door at '+old)
}
console.log('21 clear probes and 6 closed wall probes in the export')
