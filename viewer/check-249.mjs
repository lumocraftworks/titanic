import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {packNormals} from './pack-normals.mjs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

// Exercise conversion even in the static build, where the shell is already packed.
const raw=readFileSync('dist/form/shell.glb')
const packed=packNormals(raw)
assert.equal(packNormals(packed),packed)
function inspect(b){
 const end=20+b.readUInt32LE(12)
 const {meshes,bufferViews,accessors}=JSON.parse(b.toString('utf8',20,end))
 function view(id){
   const a=accessors[id],v=bufferViews[a.bufferView]
   const offset=end+8+(v.byteOffset??0)
   assert.equal(offset%4,0)
   return b.subarray(offset,offset+v.byteLength)
 }
 return {meshes,accessors,view}
}
const a=inspect(raw),b=inspect(packed)
assert.deepEqual(a.meshes,b.meshes)
const ids=new Set(b.meshes.flatMap(m=>m.primitives.map(p=>p.attributes.NORMAL)))
let count=0
for(const [id,acc] of b.accessors.entries()){
 const v=b.view(id)
 if(!ids.has(id)){
   assert.deepEqual(acc,a.accessors[id])
   assert(v.equals(a.view(id)))
   continue
 }
 assert(acc.normalized&&acc.componentType===5122)
 assert.equal(v.length,8*acc.count)
 const old=a.view(id)
 for(let n=0;n<acc.count;n++){
   let length=0
   for(let k=0;k<3;k++){
     const value=v.readInt16LE(8*n+2*k)/32767
     if(raw!==packed)assert(Math.abs(value-old.readFloatLE(12*n+4*k))<=4.0001/32767)
     length+=value*value
   }
   assert(Math.abs(Math.sqrt(length)-1)<.0005)
 }
 count+=acc.count
}
const {scene}=await new GLTFLoader().parseAsync(packed.buffer.slice(packed.byteOffset,packed.byteOffset+packed.length),'')
let vertices=0
scene.traverse(o=>{
 if(!o.isMesh||!o.geometry.attributes.normal)return
 const attr=o.geometry.attributes.normal
 assert(attr.normalized&&attr.array instanceof Int16Array)
 vertices+=attr.count
})
assert(vertices>=count&&count>1e6)
console.log(count,'signed 16-bit shell normals loaded, unchanged positions and indices')
