// Compare each split object to the same Blender export before segmentation.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {floor,nav,views,shortcuts} from './walk.js'
import {deckPieces,plantRegion,preloadHeight} from './sections.js'
import {packNormals} from './pack-normals.mjs'
import {coded418} from './codec418.mjs'

const engine='after-deck-engine',hold='after-deck-hold'
const families=new Set(['Feeder64','Protection140','Dynamo','Allen123','Field132','HallDuplex'])
const decks=JSON.parse(readFileSync('dist/form/decks.json'))
const required=(h,s)=>deckPieces(decks,'after',h,undefined,s)
// A static build packs normals on the split files only. Derive the matching
// reference from the unsplit export without altering either file under test.
function meshes(name,packed=false){
 const raw=readFileSync('dist/form/'+name+'.glb')
 const data=packed?packNormals(raw):raw
 const end=20+data.readUInt32LE(12)
 const g=JSON.parse(data.toString('utf8',20,end)),parts=new Map()
 function read(i){
   const a=g.accessors[i],v=g.bufferViews[a.bufferView],start=end+8+(v.byteOffset||0)
   assert(!a.sparse&&!a.byteOffset&&!v.buffer)
   return [a.componentType,a.type,a.count,data.subarray(start,start+v.byteLength)]
 }
 for(const n of g.nodes){
   if(n.mesh==null||name==='after'&&!n.name.startsWith('after.'))continue
   assert(!parts.has(n.name)&&!n.rotation&&!n.matrix&&!n.scale&&!n.translation,JSON.stringify(n))
   const primitives=g.meshes[n.mesh].primitives.map(p=>{
     const a=g.accessors[p.attributes.POSITION]
     if(name===engine)assert(a.min[1]>=-30&&a.max[1]<=-15.5)
     const normal=g.accessors[p.attributes.NORMAL]
     if(normal.componentType===5122)assert(normal.normalized&&g.extensionsRequired.includes('KHR_mesh_quantization'))
     return [g.materials[p.material].name,read(p.indices),read(p.attributes.POSITION),read(p.attributes.NORMAL)]
   })
   parts.set(n.name,primitives)
 }
 return parts
}
const lower=meshes(hold),parts=meshes(engine)
const packed=parts.values().next().value[0][3][0]===5122
const combined=meshes('after',packed)
assert(coded418.has(engine)&&coded418.has(hold))
assert.deepEqual(new Set([...parts.keys()].map(n=>n.split('.')[1])),families)
for(const [n,p] of combined){
 if(families.has(n.split('.')[1]))assert.deepEqual(parts.get(n),p,n)
 assert(!n.includes('.GeneratingEngine.'))
}
for(const [n,p] of [...lower,...parts]){
 assert.deepEqual(p,combined.get(n),n)
 assert(lower.has(n)!==parts.has(n),n)
}
let eyes=0
for(const [i,[,x,y,,,l]] of views.entries()){
 if(plantRegion(nav,l,-y)!=='after'||!['ER','EP'].includes(l))continue
 for(const eye of [1.15,1.65]){
   const names=required(floor(x,y,l)+eye,-y)
   assert(names.includes(engine)&&names.includes(hold),shortcuts[i])
   eyes++
 }
}
assert(eyes>=12)
for(const key of ['FM504','FTURN504','NPORT500','FTURBINE']){
 const [,x,y,,,l]=views[shortcuts.indexOf(key)]
 for(const eye of [1.15,1.65]){
   const h=floor(x,y,l)+eye
   assert(required(h,-y).includes(hold)&&!required(h,-y).includes(engine),key)
   assert(!deckPieces(decks,'after',h,n=>preloadHeight(n,false),-y).includes(engine),key)
 }
}
for(const s of [116,128,142,158,177,185]){
 assert(required(-13.5,s).includes(engine))
 assert(!required(-13.49,s).includes(engine))
}
console.log('507 ·',parts.size,'unchanged machinery meshes,',eyes,'engine and gallery eye checks')
