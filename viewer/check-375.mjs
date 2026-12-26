// Compare every triangle of the split furniture against the full regional GLB.
// Positions, normals (at delivery precision), winding, materials and instance
// counts must agree even though pack boundaries change the order.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {deckPieces,fittingReach} from './sections.js'
import {regionPeak} from './stream-budget.mjs'
import {packNormals} from './pack-normals.mjs'
const read=n=>readFileSync('dist/form/'+n)
const decks=JSON.parse(read('decks.json'))
export function verify(region){
const pieces=Object.keys(decks[region])
const packs=pieces.filter(n=>n.includes('-fit-'))
const metrics=new Map()
const model=n=>{
 const data=packNormals(read(n+'.glb'))
 const end=20+data.readUInt32LE(12)
 const json=JSON.parse(data.toString('utf8',20,end))
 const tris=json.meshes.flatMap(m=>m.primitives).reduce((s,p)=>s+json.accessors[p.indices].count/3,0)
 metrics.set(n,[data.length,0,tris])
 return {json,data,base:end+8}
}
function collect({json:g,data,base},names,rows,box){
 function bytes(id){
   const a=g.accessors[id],v=g.bufferViews[a.bufferView]
   assert(!a.sparse&&(!v.byteStride||v.byteStride===(a.componentType===5122?8:12)))
   return data.subarray(base+v.byteOffset+(a.byteOffset||0),base+v.byteOffset+v.byteLength)
 }
 for(const node of g.nodes){
   if(node.mesh==null||names&&!names.has(node.name))continue
   assert(!node.matrix&&!node.translation&&!node.rotation&&!node.scale)
   for(const p of g.meshes[node.mesh].primitives){
     const pos=g.accessors[p.attributes.POSITION]
     if(box){
       assert(pos.min[1]>=box[0]-.0001&&pos.max[1]<=box[1]+.0001,node.name)
       assert(pos.min[2]>=box[2]-.0001&&pos.max[2]<=box[3]+.0001,node.name)
     }
     const a=g.accessors[p.indices],step={5121:1,5123:2,5125:4}[a.componentType]
     const index=bytes(p.indices),xyz=bytes(p.attributes.POSITION),normal=bytes(p.attributes.NORMAL)
     const key=node.name+' / '+g.materials[p.material].name
     if(!rows.has(key))rows.set(key,[])
     const list=rows.get(key),triangle=Buffer.alloc(54)
     for(let i=0;i<a.count;i+=3){
       for(let j=0;j<3;j++){
         const k=index.readUIntLE((i+j)*step,step)
         xyz.copy(triangle,18*j,12*k,12*k+12)
         normal.copy(triangle,18*j+12,8*k,8*k+6)
       }
       list.push(triangle.toString('base64'))
     }
   }
 }
}
const subset=new Map(),original=new Map()
for(const n of pieces){
 const m=model(n)
 if(packs.includes(n))collect(m,null,subset,decks[region][n])
}
assert(packs.length>=3)
collect(model(region),new Set([...subset.keys()].map(k=>k.split(' / ')[0])),original)
let checked=0
for(const [key,list] of subset){
 const full=original.get(key)
 assert.equal(full?.length,list.length,key)
 full.sort()
 list.sort()
 assert(list.every((t,i)=>t===full[i]),key)
 checked+=list.length
}
const peak=regionPeak(decks,region,metrics)
assert(peak[2]<750000,peak)
for(const n of packs){
 const [lo,hi,a,b]=decks[region][n]
 for(const s of [a-fittingReach,b+fittingReach])
   for(const y of [lo-2,hi+2])assert(deckPieces(decks,region,y,undefined,s).includes(n),n)
 for(const s of [a-fittingReach-.01,b+fittingReach+.01])assert(!deckPieces(decks,region,lo,undefined,s).includes(n))
}
console.log(region,packs.length,'fitting packs,',checked,'matched triangles, peak',peak[2])
}
verify('after')
verify('bridge')
verify('amidships')
