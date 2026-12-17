// Study 249. Blender writes one standalone float view per normal accessor.
// KHR_mesh_quantization uses signed normalized shorts, padded to a 4-byte
// boundary per vertex. Positions, indices and all other views are copied.
export function packNormals(glb){
 const end=20+glb.readUInt32LE(12)
 const json=JSON.parse(glb.toString('utf8',20,end))
 const {meshes,accessors,bufferViews,buffers}=json
 const ids=new Set(meshes.flatMap(m=>m.primitives.map(p=>p.attributes.NORMAL)))
 ids.delete(undefined)
 const extension='KHR_mesh_quantization'
 if(json.extensionsRequired?.includes(extension)&&[...ids].every(i=>
    accessors[i].normalized&&accessors[i].componentType===5122))return glb
 if(buffers.length!==1||buffers[0].uri||end+8+glb.readUInt32LE(end)!==glb.length)
   throw Error('Expected one embedded GLB buffer')
 const normals=new Map()
 for(const id of ids){
   const a=accessors[id],v=bufferViews[a.bufferView]
   if(a.type!=='VEC3'||a.componentType!==5126||a.sparse||v.buffer!==0||
      (v.byteStride&&v.byteStride!==12)||v.byteLength!==a.count*12||
      a.byteOffset||a.min||a.max||normals.has(a.bufferView))throw Error('Unexpected normal layout')
   normals.set(a.bufferView,a)
 }
 if(accessors.some((a,i)=>!ids.has(i)&&normals.has(a.bufferView)))
   throw Error('Shared normal buffer')
 const chunks=[]
 let size=0
 for(const [i,v] of bufferViews.entries()){
   const base=end+8+(v.byteOffset??0)
   let data=glb.subarray(base,base+v.byteLength)
   const a=normals.get(i)
   if(a){
     // Keep three low bits clear for compression. Preserve exact axis normals.
     const src=new Float32Array(data.buffer,data.byteOffset,a.count*3)
     data=Buffer.alloc(a.count*8)
     for(let n=0;n<a.count;n++)for(let k=0;k<3;k++)
       data.writeInt16LE(Math.max(-32767,Math.min(32767,Math.round(src[3*n+k]*32767/8)*8)),8*n+k*2)
     v.byteStride=8
     a.componentType=5122
     a.normalized=true
   }
   v.byteOffset=size
   v.byteLength=data.length
   const pad=-data.length&3
   chunks.push(data,Buffer.alloc(pad))
   size+=data.length+pad
 }
 for(const key of ['extensionsUsed','extensionsRequired'])
   json[key]=[...new Set([...(json[key]??[]),extension])]
 buffers[0].byteLength=size
 const str=Buffer.from(JSON.stringify(json))
 const j=(str.length+3)&~3
 const head=Buffer.alloc(j+28,32)
 glb.copy(head,0,0,20)
 head.writeUInt32LE(head.length+size,8)
 head.writeUInt32LE(j,12)
 str.copy(head,20)
 head.writeUInt32LE(size,j+20)
 head.writeUInt32LE(0x004e4942,j+24)
 return Buffer.concat([head,...chunks])
}
