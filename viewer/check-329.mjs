// Match the printed schedule, inspect both ends of the port service
// group, and confirm that the forward cabins remain on the same route.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,useDoorCollision} from './walk.js'

const read=name=>readFileSync('docs/spaces/'+name,'utf8')
const {links,spaces,bulkheads:b}=JSON.parse(read('manifest.json'))
const doors=read('doors32.csv').trim().split('\n').slice(1).map(row=>row.split(','))
const gate=n=>links.find(o=>o.id==='X'+n)
assert(!doors.some(([id])=>id==='1034'))
for(const [id,link] of [[1033,'X149'],[1035,'X153']]){
 const row=doors.find(r=>Number(r[0])===id)
 assert.equal(row[6],link)
}
assert.deepEqual(gate(149).spaces,['F007','F011'])
assert.equal(spaces.find(o=>o.id==='F007').box[1],b.D)
assert.equal(spaces.find(o=>o.id==='F011').box[0],b.D)
assert.deepEqual(links.filter(o=>o.kind==='closed boundary').map(o=>o.id),['X151','X156'])
for(const n of [151,156]){
 const o=gate(n)
 assert.equal(o.width,null)
 assert(!doors.some(r=>r[6]===o.id))
 assert(!nav.leaves.some(d=>d.level==='f'&&Math.abs(d.s-o.points[0][1])<.01))
}
// Compare the three groups with the common E stair-head component.
// Include the forward side of the old X151 as well as both staff blocks.
const g=JSON.parse(read('paths37.json'))
const start=g.findIndex(([x,s,k])=>k==='E'&&Math.abs(x+54)<3&&Math.abs(s-391)<5)
assert(start>=0)
const todo=[start],seen=new Set(todo)
for(const i of todo)for(const j of g[i].slice(4))if(!seen.has(j)){seen.add(j);todo.push(j)}
const counts=[]
for(const [a,c] of [[b.D,b.E],[b.E,b.F],[b.F,b.G]]){
 let n=0
 for(const [i,[x,s,k]] of g.entries()){
   if(k!=='f'||x>=-40||s/10<=a||s/10>=c)continue
   assert(seen.has(i),[x,s,k])
   n++
 }
 assert(n>0)
 counts.push(n)
}
const meshes=[]
const bounds=new Box3(new Vector3(-7,-15,38),new Vector3(-4,-9,74))
function index(o){
 if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
 meshes.push(o)
}
for(const file of ['shell','bridge','amidships','bridge-deck-lower','amidships-deck-lower']){
 const bytes=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(index)
}
useDoorCollision()
let probes=0
for(const [id,s] of [[151,b.E],[156,73.21]]){
 const x=gate(id).points[0][2]
 for(const dx of [-.30,-.15,0,.15,.30]){
   const u=x+dx
   assert(!clear(u,-s,'f'))
   for(const h of [.16,.92,1.84])for(const side of [-1,1]){
     const ray=new Raycaster(new Vector3(u,floor(u,-s,'f')+h,s-side*.095),new Vector3(0,0,side),0,.19)
     ray.firstHitOnly=true
     const hit=ray.intersectObjects(meshes,false)[0]
     assert(hit&&Math.abs(hit.point.z-s+side*.037)<.002,[id,u,h,side,hit?.point.z])
     probes++
   }
 }
}
console.log('F Deck port groups',counts,'reachable survey vertices and',probes,'solid-wall probes')
