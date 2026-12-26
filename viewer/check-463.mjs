// Verify every complete object against the unsplit Blender export. Preserve
// the original triangle order used for picking and all node transforms.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {packNormals} from './pack-normals.mjs'
import {stern463} from './codec418.mjs'
import {regionPeak} from './stream-budget.mjs'
import {deckPieces} from './sections.js'
const read=f=>readFileSync('dist/form/'+f)
const decks=JSON.parse(read('decks.json')),parts=decks.stern
assert.deepEqual(Object.keys(parts),stern463)
const sizes=new Map()
function scan(name,owners){
 const data=packNormals(read(name+'.glb'))
 const end=20+data.readUInt32LE(12)
 const g=JSON.parse(data.toString('utf8',20,end))
 function block(id){
   const a=g.accessors[id],view=g.bufferViews[a.bufferView]
   const start=end+8+(view.byteOffset||0)
   assert(!a.sparse&&!a.byteOffset)
   return [a.type,a.componentType,a.count,view.byteStride,data.subarray(start,start+view.byteLength)]
 }
 let count=0
 for(const node of g.nodes){
   if(node.mesh==null)continue
   assert(!owners.has(node.name),node.name)
   const primitives=g.meshes[node.mesh].primitives.map(p=>{
     count+=g.accessors[p.indices].count/3
     assert.deepEqual(Object.keys(p.attributes).sort(),['NORMAL','POSITION'])
     return [g.materials[p.material].name,block(p.indices),block(p.attributes.POSITION),block(p.attributes.NORMAL)]
   })
   owners.set(node.name,[node.matrix,node.translation,node.rotation,node.scale,primitives])
   if(name==='stern'||name.endsWith('-main'))continue
   assert(!/Leaf|Panel55|Port244|Scuttles|Halyard|Steering|Gudgeon|Seams|AfterWarp|Winch|Hatch/.test(node.name),node.name)
 }
 sizes.set(name,[data.length,0,count])
}
const original=new Map(),delivered=new Map()
scan('stern',original)
for(const name of stern463)scan(name,delivered)
assert.equal(delivered.size,original.size)
for(const [key,row] of original)assert.deepEqual(delivered.get(key),row,key)
const peak=regionPeak(decks,'stern',sizes)[2]
assert(peak<750000&&peak<sizes.get('stern')[2])
assert.deepEqual(deckPieces(decks,'stern',null),stern463)
for(const [name,[lo,hi]] of Object.entries(parts)){
 for(const y of [lo,hi])assert(deckPieces(decks,'stern',y).includes(name))
}
console.log('Stern',original.size,'objects',Object.fromEntries([...sizes].map(([k,v])=>[k,v[2]])),'peak',peak)
