import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,zone} from './walk.js'
const meshes=[]
for(const region of ['bridge','amidships']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.includes('80.'))return
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++){
     const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
     meshes.push([o.userData.name,p.x,p.z,p.y-q.levels.ER])
   }
 })
}
assert.equal(nav.crossings80.length,32)
for(const [s,x] of nav.crossings80){
 for(const hand of [-1,1]){
  assert(meshes.some(([name,u,v,h])=>name.includes('80.buff')&&Math.abs(u-x)<.4&&Math.abs(v-s-hand*.161)<.003&&Math.abs(h-4.32)<.4),'sleeve '+[s,x,hand])
 }
}
assert.equal(nav.drops80.length,12)
for(const [n,x,s,worldH] of nav.drops80){
 assert(meshes.some(([name,u,v,h])=>name.includes('Trunk80.iron')&&Math.abs(u-x)<.4&&Math.abs(v-s)<.2&&Math.abs(h+q.levels.ER-worldH)<.005),'drop '+[n,x,s])
}
for(const hand of [-1,1]){
 assert(clear(hand*4.23,-77.12,'m'))
 assert(!clear(hand*4.23,-76.38,'m'))
}
for(const part of ['FanPlate80','Drop80','MainStop80','StopCross80'])assert(meshes.some(([name])=>name.includes(part)),part)
console.log(nav.crossings80.length,'paired sleeve faces, 12 air drops, two fan service approaches and engine stop group passed')

for(const x of [-4.23,4.23]){
 assert.equal(zone(x,-77.66,'m'),'F Deck · Fan service gangway')
 assert.equal(zone(x,-79.88,'m'),'F Deck · forward dining')
}
