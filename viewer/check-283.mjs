// Compare the deployed saloon furniture to its walk reservations. All side
// chairs use a single swivel-chair instance mesh, including the two ends.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Matrix4,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,move,clear,floor} from './walk.js'
import {doorSystem} from './doors.js'
const near=(a,b,t=.001)=>Math.abs(a-b)<t
const J=nav.obstacles.filter(([k])=>k==='j')
const tables=J.filter(([,a,b])=>near(b-a,1.86))
const ends=J.filter(([,a,b,l,r])=>near(b-a,.48)&&near(r-l,.556))
assert.equal(tables.length,16)
assert.equal(ends.length,2)
const system=doorSystem(nav.leaves.filter(d=>d.level==='j'),[],J)
assert.equal(system.leaves.length,40)
assert.equal(system.leaves.filter(d=>d.study===364||d.study===365).length,34)
for(const d of system.leaves)system.set(d,true)
for(let i=0;i<20;i++){
 system.advance(1/60)
 for(const d of system.leaves)for(let j=1;j<=24;j++){
   const x=d.hx+d.dx*d.w*j/24,s=d.hs+d.ds*d.w*j/24
   assert(!J.some(([,a,b,l,r])=>s>a-.018&&s<b+.018&&x>l-.018&&x<r+.018),d.label)
 }
}
const paths=[]
for(const side of [-1,1]){
 paths.push([[2.3,163.1],[4.15,163.1],[4.15,155.45]].map(([x,s])=>[side*x,s]))
 paths.push([[4.15,163.1],[6,163.1],[6,166.095],[0,166.095]].map(([x,s])=>[side*x,s]))
 for(const s of [158.18,160.54])paths.push([[4.15*side,s],[11.95*side,s]])
}
paths.push([[-4.15,155.45],[4.15,155.45]],[[-1.8,153.90],[-1.8,155.45]],[[0,163.1],[0,176.7]])
const route=[]
for(const path of paths)for(const way of [path,[...path].reverse()]){
 const p={x:way[0][0],y:-way[0][1],level:'j'}
 for(const [u,v] of way.slice(1)){
   const x=p.x,s=-p.y,N=Math.ceil(Math.hypot(x-u,s-v)/.025)
   for(let i=1;i<=N;i++){
     move(p,(u-x)/N,(s-v)/N)
     assert(p.level==='j'&&Math.hypot(p.x-x-(u-x)*i/N,p.y+s+(v-s)*i/N)<.0001,[x,s,u,v,p.x,-p.y])
     assert(!system.blocks(p.x,-p.y,'j'),[p.x,-p.y])
     if(way===path&&i%4===0)route.push([p.x,-p.y])
   }
 }
}
console.log(paths.length,'two-way paths and six saloon and 34 accommodation leaves, including both side entrances')

const chairs=[],fittings=[]
for(const zone of ['shell','after','fine-after']){
 const b=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const name=m.userData.name||m.parent.userData.name||m.name
   const box=new Box3().setFromObject(m,true)
   const {min,max}=box
   if(max.y<-7.95||min.y> -3.70||max.z<154||min.z>176.5)return
   if(!m.geometry.boundsTree)m.geometry.boundsTree=new MeshBVH(m.geometry)
   m.material.side=DoubleSide
   m.raycast=acceleratedRaycast
   const rec={name,box,mesh:m,geom:m.geometry,matrix:m.matrixWorld,inverse:m.matrixWorld.clone().invert()}
   if(name.startsWith('SwivelChair'))chairs.push(rec)
   else fittings.push(rec)
 })
}
assert.equal(chairs.length,394)
assert.equal(new Set(chairs.map(c=>c.geom)).size,1)
const frame=fittings.find(o=>o.name==='after.Second.DiningLight.chalk')
const wall=fittings.find(o=>o.name==='shell.chalk')
const glass=fittings.find(o=>o.name==='shell.Second.DiningLight.glass')
const posts=fittings.find(o=>o.name==='after.Second.SaloonPost.deck')
assert(frame&&wall&&glass&&posts)
const ray=new Raycaster()
ray.firstHitOnly=true
ray.far=1.2
for(const [m,n] of [['chalk',44],['glass',28]]){
 const obj=fittings.find(o=>o.name==='after.Second.LongTable.'+m)
 assert.equal(obj.geom.index.count/3,n*394)
 for(const sign of [-1,1]){
   const x=sign*(12.06-(m==='chalk'?.148:.345)),s=164.92-(m==='chalk'?0:sign*.095)
   ray.set(new Vector3(x,floor(x,-s,'j')+1.2,s),new Vector3(0,-1,0))
   assert(ray.intersectObject(obj.mesh,false).length)
 }
}
let pairs=0,formerContacts=0
for(const [i,c] of chairs.entries()){
 const {min,max}=c.box,{x,z:s}=c.mesh.position
 const group=[...tables,...ends].find(([,a,b,l,r])=>min.x>l&&max.x<r&&min.z>a&&max.z<b)
 assert(group&&!clear(x,-s,'j'),c.name)
 for(const o of [...chairs.slice(0,i),...fittings]){
   if(o.name==='shell.deck'||!c.box.intersectsBox(o.box))continue
   const xf=new Matrix4().multiplyMatrices(c.inverse,o.matrix)
   assert(!c.geom.boundsTree.intersectsGeometry(o.geom,xf),[c.name,o.name])
   pairs++
 }
 // Replay the old coordinates against unchanged obstacles. No source GLBs
 // from the older build are required to verify what went wrong.
 const end=ends.includes(group)
 if(end||s<157){
   const xf=c.matrix.clone()
   if(end)xf.setPosition(Math.sign(x)*12.64,floor(Math.sign(x)*12.64,-s,'j'),s)
   else xf.setPosition(x,floor(x,-156.312,'j'),156.312)
   xf.invert()
   for(const o of end?[frame,wall,glass]:[posts]){
     const collision=c.geom.boundsTree.intersectsGeometry(o.geom,new Matrix4().multiplyMatrices(xf,o.matrix))
     if(end)assert(collision,c.name)
     if(collision)formerContacts++
   }
 }
}
assert.equal(formerContacts,8)
console.log('394 seats, plates and glasses. Reproduced',formerContacts,'old contacts and excluded',pairs,'current candidate intersections.')
const check=fittings.filter(o=>o.name!=='shell.deck'&&!o.name.includes('Panel55')).map(o=>o.mesh)
for(const [x,s] of route){
 const z=floor(x,-s,'j')
 ray.far=1.43
 for(let i=0;i<8;i++){
   const t=i*Math.PI/4
   ray.set(new Vector3(x+.21*Math.cos(t),z+1.78,s+.21*Math.sin(t)),new Vector3(0,-1,0))
   const hits=ray.intersectObjects(check,false)
   assert(!hits.length,[x,s,hits.map(t=>t.object.userData.name)])
 }
}
console.log(route.length*8,'body samples between the lobby doors, forward banks and central aisle')
