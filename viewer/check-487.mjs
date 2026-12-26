// Compare each rendered node with its unsplit inspection counterpart.
// GLB table indices can change. Attribute bytes and triangle order cannot.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {brotliCompressSync,constants} from 'node:zlib'
import {detail487} from './codec418.mjs'
import {detailGroup,detailRegion,fine} from './sections.js'
import {clear,zone,views,shortcuts} from './walk.js'
import {packShell} from './pack-shell.mjs'

function model(name){
 const bytes=readFileSync('dist/form/'+name+'.glb')
 const end=20+bytes.readUInt32LE(12)
 const doc=JSON.parse(bytes.toString('utf8',20,end))
 const nodes=new Map()
 function accessor(i){
   const {bufferView,...meta}=doc.accessors[i]
   const {buffer,byteOffset=0,byteLength,...layout}=doc.bufferViews[bufferView]
   assert.equal(buffer,0)
   const start=end+8+byteOffset
   return {meta,layout,data:bytes.subarray(start,start+byteLength)}
 }
 for(const {mesh,name,...transform} of doc.nodes){
   assert(!nodes.has(name))
   const parts=doc.meshes[mesh].primitives.map(({material,attributes,indices,...other})=>({
     ...other,material:doc.materials[material],indices:accessor(indices),
     attributes:Object.fromEntries(Object.entries(attributes).map(([k,v])=>[k,accessor(v)]))
   }))
   nodes.set(name,{transform,parts})
 }
 return {bytes,nodes}
}
const br=data=>brotliCompressSync(data,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
const read=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const rows=read('blocks487')
assert.deepEqual(rows.map(r=>r[0]).sort(),[...detail487].sort())
for(const region of ['bridge','after']){
 const base='fine-'+region
 assert(!(base in fine))
 const {nodes,bytes}=model(base)
 let triangles=0,wire=0,raw=0
 const boxes=[]
 for(const key of detail487.filter(n=>detailRegion(n)===region)){
   assert.equal(detailGroup(key),base)
   const group=model(key)
   const [,before,after,saved]=rows.find(r=>r[0]===key)
   assert.equal(+before,br(group.bytes))
   assert.deepEqual(read('codec418').find(r=>r[0]===key),[key,before,after,saved])
   assert.equal(read('fine479').find(r=>r[0]===key)[6],after)
   assert.equal(group.nodes.size,fine[key].length)
   boxes.push(...fine[key])
   const remaining=fine[key].map(b=>b.flat())
   for(const [name,node] of group.nodes){
     assert.deepEqual(node,nodes.get(name),name)
     assert(nodes.delete(name))
     assert(!node.transform.rotation&&!node.transform.scale)
     const origin=node.transform.translation||[0,0,0]
     const extent=['min','max'].flatMap(side=>origin.map((offset,i)=>
       offset+Math[side](...node.parts.map(p=>p.attributes.POSITION.meta[side][i]))))
     const mid=extent[1]+extent[4]
     assert.equal(key.endsWith('-low'),mid<0,name)
     const index=remaining.findIndex(box=>box.every((v,i)=>Math.abs(v-extent[i])<.00055))
     assert(index>=0,[name,extent])
     remaining.splice(index,1)
     for(const p of node.parts)triangles+=p.indices.meta.count/3
   }
   raw+=+before
   wire+=+after
 }
 assert.equal(nodes.size,0)
 const baseline=br(bytes)
 assert(wire<baseline)
 console.log(region,boxes.length,'nodes',triangles,'triangles, original',baseline,'encoded whole',br(await packShell(bytes)),'split',raw,'encoded split',wire)
}
for(const key of ['GCAB484','EPORT485','LINEN486','C38']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level),key)
 assert(zone(x,y,level).startsWith(level.toUpperCase()+' Deck'),key)
}
