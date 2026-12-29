// The dry walking surface on the Orlop caps the tank. Only G is pierced.
import {floor} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const hull=[],all=[]
const bounds=new Box3(new Vector3(-8,-26,-35),new Vector3(8,-6,-22))
for(const part of ['shell','bow','fine-bow']){
 const bytes=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   if(o.parent?.userData.name==='Hull | station loft')hull.push(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   all.push(o)
 })
}
function cast(a,s,z,dx,ds,dz,length,meshes=all){
 const r=new Raycaster(new Vector3(a,z,s),new Vector3(dx,dz,ds),0,length)
 r.firstHitOnly=true
 return r.intersectObjects(meshes,false)[0]
}
const find=id=>atlas.spaces.find(o=>o.id===id)
const link=n=>atlas.links.find(o=>o.id==='X'+n)
assert.equal(link(210).kind,'ladder')
for(const [n,upper,lower] of [[211,'Orlop','Lower'],[212,'Lower','Hold']]){
 const mark=link(n)
 assert.equal(mark.kind,'review')
 assert.deepEqual(mark.spaces,[upper+'001',lower+'001'])
 assert.deepEqual(mark.points,[[upper,-27,0],[lower,-27,0]])
}
const limits={
 Hold001:[-28.4806,-22.6292,-.4429,.4429],
 Lower001:[-31,-22.6292,-2.1232,2.1232]
}
let min=Infinity,count=0,slab=0,through=0
for(const id of ['Hold001','Lower001']){
 const {deck,strip,box}=find(id)
 assert.deepEqual(box,limits[id])
 assert.equal(strip[0][0],box[0])
 assert.equal(strip.at(-1)[0],box[1])
 assert.equal(strip.at(-1)[2],box[3])
 for(const [i,[s,l,r,y]] of strip.entries()){
   assert(y===atlas.levels[deck]&&l===-r)
   const next=strip[i+1]??strip[i]
   for(let j=0;j<10;j++)for(const hand of [-1,1]){
     const station=s+(next[0]-s)*j/10
     const u=r+(next[2]-r)*j/10
     const p=cast(0,station,y,hand,0,0,9,hull)
     assert(p&&p.distance>u+.110,[id,station,p?.distance,u])
     min=Math.min(min,p.distance-u)
     count++
   }
 }
 console.log(id,box)
}
for(let i=0;i<=36;i++)for(let j=0;j<=48;j++){
 const s=-28.12+i*.046,x=-1.2+j*.05+.001
 const y=floor(x,-s,'Peak')
 const cap=cast(x,s,y+.04,0,0,-1,.12)
 assert(cap&&Math.abs(cap.point.y-y)<.004,[s,x,y,cap?.point.y])
 slab++
 const p=cast(x,s,y-.12,0,0,-1,13)
 assert(p&&hull.includes(p.object),[s,x,p?.point.y,p?.object.userData.name])
 through++
}
assert.deepEqual([count,slab,through],[1200,1813,1813])
console.log('562 · inset, transverse, dry flat, downward to hull',min,count,slab,through)
