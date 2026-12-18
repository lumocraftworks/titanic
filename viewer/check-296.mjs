// Compare the two loader paths actually used by the local and published viewers.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gzipSync,brotliCompressSync,constants} from 'node:zlib'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {verifyShell} from './pack-shell.mjs'
import {measureAsset} from './stream-budget.mjs'

const source=readFileSync('dist/form/shell.glb')
const wire=readFileSync('dist/pages/explore/shell.glb')
const views=await verifyShell(source,wire)
async function load(buffer,codec){
 const loader=new GLTFLoader()
 if(codec)loader.setMeshoptDecoder(codec)
 const {scene}=await loader.parseAsync(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.length),'')
 const meshes=[]
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{if(o.isMesh)meshes.push(o)})
 return meshes
}
const original=await load(source),published=await load(wire,MeshoptDecoder)
assert.equal(original.length,published.length)
let triangles=0
for(const [i,a] of original.entries()){
 const b=published[i]
 assert.equal(a.userData.name,b.userData.name)
 assert.equal(a.material.name,b.material.name)
 assert(a.matrixWorld.equals(b.matrixWorld))
 assert.deepEqual(Object.keys(a.geometry.attributes).sort(),Object.keys(b.geometry.attributes).sort())
 for(const key of ['index',...Object.keys(a.geometry.attributes)]){
   const get=m=>key==='index'?m.geometry.index:m.geometry.attributes[key]
   const x=get(a),y=get(b)
   assert.equal(x.itemSize,y.itemSize)
   assert.equal(x.normalized,y.normalized)
   assert.equal(x.array.constructor,y.array.constructor)
   const bytes=v=>Buffer.from(v.array.buffer,v.array.byteOffset,v.array.byteLength)
   assert(bytes(x).equals(bytes(y)),a.userData.name+' '+key)
 }
 triangles+=a.geometry.index.count/3
}
const before=gzipSync(source).length,after=gzipSync(wire).length
assert(after<before&&wire.length<source.length)
const rawBr=readFileSync('dist/form/shell.glb.br').length
const packedBr=readFileSync('dist/pages/explore/shell.glb.br').length
assert(packedBr<rawBr)
const previousBr=brotliCompressSync(wire,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
assert(packedBr<previousBr)
console.log('Study 347 · shell transfer savings (bytes)',previousBr-packedBr)
const [decoded]=measureAsset('shell',source,triangles,wire)
assert.equal(decoded*1024*1024,source.length)
console.log({views,meshes:original.length,triangles,before,after,rawBr,packedBr})
