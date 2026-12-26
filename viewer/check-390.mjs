// Study 390. Rehearse the working route with only the three required leaves open.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {cDeckPaths} from './cdeck44.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const s=q.stewards[3]
for(const [id,a,b] of [
 ['X390','D025','D026'],['X089','D026','C038'],['X655','C038','C317'],['X1742','C317','C318']
])assert.deepEqual(atlas.links.find(g=>g.id===id).spaces,[a,b])
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(system.blocks)
const gate=system.leaves.find(d=>d.label==='Starboard maids and valets station')
assert(system.blocks(2.8,s,'C'))
for(const label of [gate.label,'Starboard maids and valets saloon','Stewards’ return to pantry'])
 system.set(system.leaves.find(d=>d.label===label),true)
system.advance(1)
assert(gate.hs<s&&gate.dx<-.9&&!system.blocks(2.8,s,'C'))
const line=cDeckPaths(nav,q).find(p=>p[0][1]===129.7&&p.at(-1)[0]===1.92)
line.push([-1.92,s,'d'],[-1.92,s+.99,'d'],[-4.48,s+.99,'d'])
for(const speed of [1,3,6])for(const path of [line,line.toReversed()]){
 const [x,t,level]=path[0],pos={x,y:-t,level},steps=path.slice(1)
 for(let i=0;steps.length&&i<12000;i++){
  const result=stepRoute(pos,steps,i%2?.016:.08,speed)
  assert(!result.blocked,JSON.stringify({pos,next:steps[0],speed}))
 }
 assert.equal(steps.length,0)
 assert.equal(pos.level,path.at(-1)[2])
}
useDoorCollision(null)
console.log('X390 → X089 → X655 → X1742 → X656 passed both ways at 1, 3 and 6×')
const meshes=[]
const bounds=new Box3(new Vector3(1,-5,115),new Vector3(8,-1,130))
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
 for(const ds of [-.20,0,.20])assert.deepEqual(ray(2.1,s+ds,h,1.30,0),[])
 for(const x of [4.5,4.85,5.25])assert.deepEqual(ray(x,117,h,0,.75),[])
 assert(ray(6.95,116.17,h,.22,0).length,'former X655 should be solid')
}
console.log('18 clear sightlines and 3 sealed-alley checks passed')
// Study 394. Probe both former overlapping walls at the new aft threshold.
for(const h of [.24,1.15,1.65,1.92]){
 for(const x of [3.36,3.60,3.84])assert.deepEqual(ray(x,128.60,h,0,.80),[])
 for(const x of [3.02,4.16])assert(ray(x,128.93,h,0,.14).length)
 assert(ray(6.95,123,h,.22,0).length)
}
console.log('12 clear X656 rays, 8 solid jamb returns and 4 sealed alley rays')
