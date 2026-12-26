// Study 395. Factor only ranges recorded during generation. The inspection
// meshes and all performance accounting use the original, expanded geometry.
import assert from 'node:assert/strict'
import {packNormals} from './pack-normals.mjs'

export function packFixtures(source,ranges){
 if(!ranges.length)return source
 const end=20+source.readUInt32LE(12)
 const doc=JSON.parse(source.toString('utf8',20,end))
 const bin=source.subarray(end+8)
 assert.equal(doc.buffers.length,1)
 assert.equal(bin.length,doc.buffers[0].byteLength)
 assert.equal(doc.scenes.length,1)
 assert(!doc.animations&&!doc.skins&&!doc.images)
 // Required B packs already have normalized, padded short normals.
 // Compare in the same local axes as C and repack after template averaging.
 const packed=!!doc.extensionsRequired
 if(packed){
   assert.deepEqual(doc.extensionsRequired,['KHR_mesh_quantization'])
   assert.deepEqual(doc.extensionsUsed,doc.extensionsRequired)
   delete doc.extensionsRequired
   delete doc.extensionsUsed
 }
 const data=doc.accessors.map(a=>{
   const v=doc.bufferViews[a.bufferView]
   if(a.componentType===5122){
     assert(packed&&!a.byteOffset&&!a.sparse&&a.normalized&&v.byteStride===8&&a.type==='VEC3'&&v.buffer===0)
     const shorts=new Int16Array(bin.buffer,bin.byteOffset+(v.byteOffset||0),a.count*4)
     a.componentType=5126
     delete a.normalized
     const floats=new Float32Array(a.count*3)
     for(let i=0;i<a.count;i++)for(let j=0;j<3;j++)floats[i*3+j]=shorts[i*4+j]/32767
     return Buffer.from(floats.buffer)
   }
   assert(!a.byteOffset&&!a.sparse&&!v.byteStride&&v.buffer===0)
   return bin.subarray(v.byteOffset??0,(v.byteOffset??0)+v.byteLength)
 })
 function read(i){
   const {componentType,type,count}=doc.accessors[i]
   const Type={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[componentType]
   const bytes=data[i]
   assert.equal(bytes.length,count*(type==='VEC3'?3:1)*Type.BYTES_PER_ELEMENT)
   return new Type(bytes.buffer,bytes.byteOffset,bytes.length/Type.BYTES_PER_ELEMENT)
 }
 function add(values,bounds=false){
   const vec=values instanceof Float32Array
   const a={type:vec?'VEC3':'SCALAR',componentType:vec?5126:values.BYTES_PER_ELEMENT===2?5123:5125,
            count:values.length/(vec?3:1)}
   if(bounds){
     a.min=[Infinity,Infinity,Infinity]
     a.max=[-Infinity,-Infinity,-Infinity]
     for(let i=0;i<values.length;i++){
       a.min[i%3]=Math.min(a.min[i%3],values[i])
       a.max[i%3]=Math.max(a.max[i%3],values[i])
     }
   }
   data.push(Buffer.from(values.buffer,values.byteOffset,values.byteLength))
   return doc.accessors.push(a)-1
 }
 const key=r=>r.variant??'basin'
 const groups=Object.groupBy(ranges,key)
 // Require every material in the original assembly, even when a
 // placement is unique and will remain in the residual mesh.
 function profile(variant){
   if(variant==='basin')return {chalk:276,buff:460}
   if(/^tub-\d+x\d+$/.test(variant))return {chalk:620,buff:468}
   if(/^frame-\d+x\d+$/.test(variant))return {deck:726}
   if(/^case-(24|26)$/.test(variant))return {deck:156,buff:340}
   if(/^glass-(24|26)-[01]$/.test(variant))return {deck:60,buff:52,iron:12}
   throw Error('Unknown fixture '+variant)
 }
 const repeated=r=>groups[key(r)].length>Object.keys(profile(key(r))).length
 const pairs=Object.groupBy(ranges,r=>[r.owner.slice(0,r.owner.lastIndexOf('.')),key(r),...r.origin,...r.axis].join('|'))
 for(const pair of Object.values(pairs)){
   const materials=Object.keys(profile(key(pair[0]))).sort()
   assert.deepEqual(pair.map(r=>r.owner.split('.').at(-1)).sort(),materials,'incomplete fixture')
 }
 const templates=new Map()
 for(const [name,rows] of Object.entries(Object.groupBy(ranges,r=>r.owner))){
   const node=doc.nodes.find(o=>o.name===name)
   assert(node&&doc.nodes.filter(o=>o.mesh===node.mesh).length===1,name)
   assert(!node.matrix&&!node.translation&&!node.rotation&&!node.scale&&!node.children)
   const mesh=doc.meshes[node.mesh]
   assert.equal(mesh.primitives.length,1)
   const q=mesh.primitives[0]
   assert.deepEqual(Object.keys(q.attributes).sort(),['NORMAL','POSITION'])
   const mat=name.split('.').at(-1)
   assert.equal(doc.materials[q.material].name,'Study.'+mat)
   const P=read(q.attributes.POSITION),N=read(q.attributes.NORMAL),I=read(q.indices)
   assert(P instanceof Float32Array&&N instanceof Float32Array&&P.length===N.length)
   const cut=new Uint8Array(I.length/3)
   // A dedicated fixture batch may have no residual triangles. Use its
   // first instance as a prototype on the original node to avoid an empty mesh.
   const whole=rows.every(repeated)
     &&rows.reduce((s,r)=>s+r.count,0)===cut.length
   let removed=0
   for(const r of rows.toSorted((a,b)=>a.first-b.first)){
     const {first,count,axis:[u,v],origin:[x,y,z]}=r
     const variant=key(r)
     const expected=profile(variant)
     assert.equal(count,expected[mat],name)
     assert(Number.isInteger(first)&&first>=0&&first+count<=cut.length,name)
     assert([x,y,z].every(Number.isFinite)&&Number.isInteger(u)&&Number.isInteger(v)&&u*u+v*v===1)
     if(!repeated(r))continue // Unique size in this pack.
     for(let i=first;i<first+count;i++){
       assert(!cut[i],'overlapping fixture ranges in '+name)
       cut[i]=1
     }
     const src=I.subarray(3*first,3*(first+count))
     const ids=[...new Set(src)]
     const lookup=new Map(ids.map((id,i)=>[id,i]))
     const indices=Uint16Array.from(src,id=>lookup.get(id))
     removed+=ids.length
     // +X follows the fitting and +Z points away from the user.
     const local=(values,translate)=>Float32Array.from(ids.flatMap(id=>{
       const dx=values[3*id]-(translate?x:0),dz=values[3*id+2]-(translate?z:0)
       return [dx*u+dz*v,values[3*id+1]-(translate?y:0),dz*u-dx*v]
     }))
     const pos=local(P,true),norm=local(N,false),tag=variant+'.'+mat
     if(!templates.has(tag)){
       const primitive={attributes:{POSITION:add(pos,true),NORMAL:add(norm)},indices:add(indices),material:q.material}
       const index=whole&&first===0?node.mesh:doc.meshes.push({name:'Reuse395.'+tag,primitives:[primitive]})-1
       if(whole&&first===0)mesh.primitives=[primitive]
       templates.set(tag,{index,indices,material:q.material,pos,norm,samples:[]})
     }
     const model=templates.get(tag)
     assert.equal(q.material,model.material)
     assert.deepEqual(indices,model.indices,name+' topology')
     for(let j=0;j<pos.length;j++)assert(Math.abs(pos[j]-model.pos[j])<.000025,name+' fixture positions')
     model.samples.push({name,values:norm.slice()})
     const angle=Math.atan2(-v,u)
     if(whole&&first===0){
       assert.equal(model.index,node.mesh)
       node.translation=r.origin
       node.rotation=[0,Math.sin(angle/2),0,Math.cos(angle/2)]
       node.extras={...node.extras,whole395:true,first395:0}
       continue
     }
     const id=doc.nodes.push({name:name+'.reuse.'+first,mesh:model.index,
       translation:r.origin,rotation:[0,Math.sin(angle/2),0,Math.cos(angle/2)],
       extras:{owner395:name,first395:first}})-1
     doc.scenes[doc.scene].nodes.push(id)
   }
   if(!removed)continue
   const a=doc.accessors[q.attributes.POSITION]
   node.extras={...node.extras,gate395:[...a.min,...a.max],size395:[a.count,I.length]}
   if(whole){assert(cut.every(Boolean)&&removed===a.count); continue}
   // Compact only the residual mesh. Leave shared source accessors alone.
   const used=new Uint8Array(a.count),ids=[],map=new Uint32Array(a.count)
   const keep=I.filter((id,j)=>!cut[Math.floor(j/3)])
   for(const id of keep)used[id]=1
   for(let j=0;j<used.length;j++)if(used[j]){map[j]=ids.length;ids.push(j)}
   assert(ids.length&&used.length-ids.length===removed,name+' shared vertices')
   const compact=values=>values.filter((v,i)=>used[Math.floor(i/3)])
   q.attributes={POSITION:add(compact(P),true),NORMAL:add(compact(N))}
   q.indices=add(keep.map(i=>map[i]))
 }
 // Roundoff on the small brass taps grows with station. Avoid biasing
 // all copies towards the first tap's world-space normal. The buffer in
 // add() shares this array. Verify the final unit vector against every copy.
 for(const {norm,samples} of templates.values()){
   for(let i=0;i<norm.length;i+=3){
     let x=0,y=0,z=0
     for(const {values:v} of samples){x+=v[i];y+=v[i+1];z+=v[i+2]}
     const length=Math.hypot(x,y,z)
     norm[i]=x/length
     norm[i+1]=y/length
     norm[i+2]=z/length
     for(const {name,values:v} of samples)
       assert(Math.hypot(x/length-v[i],y/length-v[i+1],z/length-v[i+2])<.004,name+' fixture normals')
   }
 }
 if(!templates.size)return source
 const result=encode(doc,data,source)
 return packed?packNormals(result):result
}

// Blender may share an index accessor between opposite sides. Rebuild
// references after extraction so that only unreachable views disappear.
function encode(doc,data,source){
 const old=doc.accessors,remap=new Map(),pieces=[]
 doc.accessors=[]
 doc.bufferViews=[]
 let size=0
 function include(i){
   if(remap.has(i))return remap.get(i)
   const bytes=data[i],a=old[i]
   const bufferView=doc.bufferViews.push({buffer:0,byteLength:bytes.length,byteOffset:size,
     target:a.type==='SCALAR'?34963:34962})-1
   const index=doc.accessors.push({...a,bufferView})-1
   remap.set(i,index)
   pieces.push(bytes,Buffer.alloc(-bytes.length&3))
   size+=bytes.length+(-bytes.length&3)
   return index
 }
 for(const m of doc.meshes)for(const p of m.primitives){
   assert(!p.targets&&p.indices!==undefined)
   for(const key of Object.keys(p.attributes))p.attributes[key]=include(p.attributes[key])
   p.indices=include(p.indices)
 }
 doc.buffers[0].byteLength=size
 const text=Buffer.from(JSON.stringify(doc)),len=text.length+(-text.length&3)
 const prefix=Buffer.alloc(len+28,32)
 source.copy(prefix,0,0,20)
 prefix.writeUInt32LE(prefix.length+size,8)
 prefix.writeUInt32LE(len,12)
 text.copy(prefix,20)
 prefix.writeUInt32LE(size,len+20)
 prefix.writeUInt32LE(0x004e4942,len+24)
 return Buffer.concat([prefix,...pieces])
}

// Study 511. Price the final compressed file, including the fixture metadata.
export const shareFixtures=name=>name!=='room-bridge-392-5'
export function deliveryFixtures(name,data,rows){
 return !rows||!shareFixtures(name)?data:packFixtures(data,rows)
}
