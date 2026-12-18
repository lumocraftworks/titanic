// Encode the delivery copy only. Preserve exact winding, provoking vertices,
// face numbers and position bits. No vertex reordering or additional rounding.
import {MeshoptEncoder} from 'meshoptimizer'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'

const ext='EXT_meshopt_compression'
function unpack(data){
 const end=20+data.readUInt32LE(12)
 const json=JSON.parse(data.toString('utf8',20,end))
 assert.equal(data.readUInt32LE(8),data.length)
 assert.equal(end+8+data.readUInt32LE(end),data.length)
 return [json,data.subarray(end+8)]
}
function view(bin,{byteOffset=0,byteLength}){
 const bytes=bin.subarray(byteOffset,byteOffset+byteLength)
 assert.equal(bytes.length,byteLength)
 return bytes
}
export async function packShell(source){
 await MeshoptEncoder.ready
 const [j,bin]=unpack(source)
 assert.equal(j.buffers.length,1)
 const positions=new Set(),indices=new Set()
 for(const m of j.meshes)for(const p of m.primitives){
   positions.add(j.accessors[p.attributes.POSITION].bufferView)
   indices.add(j.accessors[p.indices].bufferView)
 }
 const byView=new Map(j.accessors.map(a=>[a.bufferView,a]))
 const chunks=[]
 let size=0,decoded=0
 for(const [id,v] of j.bufferViews.entries()){
   assert.equal(v.buffer,0)
   let bytes=view(bin,v)
   if((indices.has(id)||positions.has(id))&&bytes.length>=1024){
     const {count,byteOffset=0,componentType,type}=byView.get(id)
     assert.equal(byteOffset,0)
     const mode=indices.has(id)?'INDICES':'ATTRIBUTES'
     const byteStride=bytes.length/count
     if(mode==='INDICES')assert(type==='SCALAR'&&((byteStride===4&&componentType===5125)||(byteStride===2&&componentType===5123)))
     else assert(type==='VEC3'&&componentType===5126&&byteStride===12)
     bytes=MeshoptEncoder.encodeGltfBuffer(bytes,count,byteStride,mode)
     v.extensions={...v.extensions,[ext]:{buffer:0,byteOffset:size,byteLength:bytes.length,byteStride,count,mode}}
     v.buffer=1
     v.byteOffset=decoded
     decoded+=(v.byteLength+3)&~3
   }else v.byteOffset=size
   const padding=-bytes.length&3
   chunks.push(bytes,Buffer.alloc(padding))
   size+=bytes.length+padding
 }
 j.buffers[0].byteLength=size
 j.buffers.push({byteLength:decoded,extensions:{[ext]:{fallback:true}}})
 for(const key of ['extensionsUsed','extensionsRequired'])j[key]=[...(j[key]??[]),ext]
 const str=Buffer.from(JSON.stringify(j)),length=(str.length+3)&~3
 const head=Buffer.alloc(28+length,32)
 source.copy(head,0,0,20)
 head.writeUInt32LE(head.length+size,8)
 head.writeUInt32LE(length,12)
 str.copy(head,20)
 head.writeUInt32LE(size,20+length)
 head.writeUInt32LE(0x004e4942,24+length)
 const result=Buffer.concat([head,...chunks])
 await verifyShell(source,result)
 return result
}

// Compare the actual serialized file with the validated build, including
// unchanged normals, auxiliary data and material/group assignments.
export async function verifyShell(source,result){
 await MeshoptDecoder.ready
 const [original,raw]=unpack(source),[j,bin]=unpack(result)
 assert(j.extensionsRequired.includes(ext)&&j.extensionsUsed.includes(ext))
 assert.equal(j.bufferViews.length,original.bufferViews.length)
 assert.equal(j.buffers.length,2)
 assert(j.buffers[1].extensions[ext].fallback)
 for(const k of ['nodes','meshes','accessors','materials','scenes'])assert.deepEqual(j[k],original[k])
 let decoded=0,compressed=0
 for(const [id,v] of j.bufferViews.entries()){
   const old=original.bufferViews[id],entry=v.extensions?.[ext]
   const before=view(raw,old)
   assert.equal(v.byteLength,old.byteLength)
   assert.equal(v.byteStride,old.byteStride)
   assert.equal(v.buffer,entry?1:0)
   if(!entry){assert(before.equals(view(bin,v)));continue}
   assert.equal(entry.buffer,0)
   assert.equal(v.byteOffset,decoded)
   assert.equal(entry.byteStride*entry.count,v.byteLength)
   const out=Buffer.alloc(v.byteLength)
   MeshoptDecoder.decodeGltfBuffer(out,entry.count,entry.byteStride,view(bin,entry),entry.mode)
   assert(before.equals(out),'Changed geometry in view '+id)
   decoded+=(out.length+3)&~3
   compressed++
 }
 assert(compressed>0)
 assert.equal(decoded,j.buffers[1].byteLength)
 return compressed
}
