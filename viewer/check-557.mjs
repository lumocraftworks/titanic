// Closed F and G returns, No. 5 to O. Separate surface evidence from access.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,clear,nav,q} from './walk.js'
const {bulkheads:{O}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const [,k,,,,,fore,a,,r]=nav.cargo37.find(([n])=>n===5)
assert.equal(k,'AftStore')
assert.equal(fore,q.hatchStations[4])
assert(Math.abs(a-fore-12*.3048)<1e-6&&Math.abs(r-9*.3048)<1e-6)
const [edge,b,mark]=nav.returns557
assert.equal(edge,a)
assert.equal(b,O)
const readings=[[223,852,364,326],[318,1124,493,447]]
for(const [o,n,hatch,face] of readings){
 const nominal=O-(hatch-o)*16.4592/(n-o)
 const anchored=a+(O-a)*(hatch-face)/(hatch-o)
 assert(nominal<a-.4&&nominal-12*.3048<187.15)
 assert(Math.abs(anchored-mark)<.012)
}
assert(mark-a-.06-.037>.73&&b-mark-.074>2.22)
const raw=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
scene.updateMatrixWorld(true)
const shell=[],parts=[]
scene.traverse(m=>{
 if(!m.isMesh)return
 const id=m.userData.name||''
 if(id.includes('.Returns557.'))parts.push(m)
 else if(!['shell.MachineryRoom.chalk','shell.Hold5.chalk','shell.Hold5.deck','shell.deck'].includes(id))return
 m.material.side=DoubleSide
 m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
 m.raycast=acceleratedRaycast
 shell.push(m)
})
assert(parts.length>=3)
const name=o=>o.object.userData.name
const ray=(group,x,s,z,dx,ds,dz,r)=>new Raycaster(new Vector3(x,z,s),new Vector3(dx,dz,ds),0,r).intersectObjects(group,false)
const near=(a,b,e=.0006)=>assert(Math.abs(a-b)<e,[a,b])
let panels=0,joints=0,corners=0,seals=0
for(const [level,H] of [['l',2.32],['n',2.21]]){
 for(let i=0;i<58;i++)for(let j=0;j<31;j++){
  const x=-2.9+(i+.414)*.1,s=a+(j+.35)*(b-a)/31
  const h=floor(x,-s,level)
  const hits=ray(parts,x,s,h-.15,0,0,1,H+.24)
  assert.deepEqual(hits.map(name),['deck','deck','chalk','chalk'].map(m=>'shell.Returns557.'+m))
  for(const [i,v] of [-.085,0,H,H+.04].entries())near(hits[i].point.y,h+v)
  assert(!clear(x,-s,level))
  panels++
 }
 for(const hand of [-1,1])for(const t of [191.18,193.67,194.01]){
   const z=floor(hand*2.90,-t,level)
   for(const dy of [-.04,H+.02]){
     const ends=ray(parts,hand*2.81,t,z+dy,hand,0,0,.14)
     assert.equal(ends.length,t>194?1:0)
   }
 }
 for(const hand of [-1,1])for(let j=0;j<29;j++){
  const s=a+.017+j*.10,h=floor(2.90,-s,level)
  for(const x of [2.897,2.903]){
   const hits=ray(shell,hand*x,s,h+.01,0,0,-1,.13).filter(o=>name(o).endsWith('.deck'))
   assert.equal(hits.length,2)
   near(hits[0].point.y,h)
   near(hits[1].point.y,h-.085)
   joints++
  }
 }
 for(const h of [.05,.75,1.85])for(let i=0;i<14;i++){
   const offset=(i-6.5)*.047
   for(const [dx,ds] of [[1,0],[-1,0],[0,1],[0,-1]]){
     const x=-2.23+ds*offset,s=193.62+dx*offset
     const hit=ray(parts,x,s,h+floor(x,-s,level),dx,ds,0,.40)
     assert.equal(hit.length,1)
     assert.equal(name(hit[0]),'shell.Returns557.iron')
     near(hit[0].distance,.35)
     corners++
   }
 }
 for(const u of [-2.7,-1.35,.15,1.35,2.7]){
   const z=floor(u,-192,level)+1
   near(ray(parts,u,192,z,0,-1,0,2)[0].point.z,a+.06)
   near(ray(parts,u,192,z,0,1,0,3)[0].point.z,b-.037)
 }
}
for(let i=-15;i<=15;i++)for(let j=-15;j<=15;j++){
 const x=-2.23+i*.022,s=193.62+j*.022
 const layers=ray(shell,x,s,-19,0,0,1,3.3)
 const roof=layers.filter(o=>name(o)==='shell.MachineryRoom.chalk')
 assert.equal(roof.length,2)
 near(roof[0].point.y,-18.63)
 near(roof[1].point.y,-18.53)
 for(const [id,h] of [['deck',-18.45],['chalk',-15.83]]){
   const hit=layers.filter(o=>name(o)==='shell.Hold5.'+id)
   assert.equal(hit.length,1)
   near(hit[0].point.y,h)
 }
 seals++
}
console.log('No. 5 to O · closed F and G returns',{panels,joints,corners,seals})
