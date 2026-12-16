// Scan the two sides of the submerged and lower passenger decks in the GLB.
// Only test interior chalk and deck faces against the station loft, leaving
// actual exterior frames, plating, machinery and glass out of the comparison.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'

const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const panels=scene.children.filter(o=>['shell.chalk','shell.deck'].includes(o.userData.name))
const loft=scene.children.find(o=>o.userData.name==='Hull | station loft')
assert.equal(panels.length,2)
assert(loft.children.length)
for(const mesh of [...panels,...loft.children]){
 mesh.material.side=DoubleSide
 mesh.geometry.boundsTree=new MeshBVH(mesh.geometry)
 mesh.raycast=acceleratedRaycast
}
let checked=0
for(const sign of [-1,1]){
 const ray=new Raycaster(new Vector3(),new Vector3(-sign,0,0),0,20)
 ray.firstHitOnly=true
 for(let s=-36;s<223;s+=.125)for(let h=-16;h<-5;h+=.125){
  ray.ray.origin.set(sign*20,h,s)
  const steel=ray.intersectObject(loft)[0]
  if(!steel)continue
  const face=ray.intersectObjects(panels)[0]
  if(face&&face.distance<steel.distance-.001)
   assert.fail(`${face.object.userData.name} outside hull at ${sign}, ${s}, ${h}`)
  checked++
 }
}
assert(checked>300000)
console.log(checked,'lower shell samples free of interior panels')
