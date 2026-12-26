// Compare every partition with the unsplit Blender export. An optional
// previous export measures the effect of changing the batching policy.
import {readFileSync,statSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {deckPieces} from './sections.js'
const current='dist/form',baseline=process.env.PREVIOUS_DECK_EXPORT
const read=(dir,name)=>JSON.parse(readFileSync(join(dir,name)))
const decks=read(current,'decks.json')
function geometry(dir,name){
 const data=readFileSync(join(dir,name+'.glb'))
 const gltf=JSON.parse(data.subarray(20,20+data.readUInt32LE(12)))
 return gltf.nodes.flatMap(node=>node.mesh==null?[]:gltf.meshes[node.mesh].primitives.map(p=>{
   const a=gltf.accessors[p.attributes.POSITION]
   return JSON.stringify([node.name,a.count,a.min,a.max,gltf.accessors[p.indices].count])
 }))
}
for(const [region,parts] of Object.entries(decks)){
 const partition=Object.keys(parts).flatMap(n=>geometry(current,n))
 // Fit packs split one mesh across several files. Check every triangle
 // separately in study 375 and retain the original whole-object test here.
 const split=new Set(Object.keys(parts).filter(n=>n.includes('-fit-')).flatMap(n=>geometry(current,n)).map(v=>JSON.parse(v)[0]))
 const whole=v=>!split.has(JSON.parse(v)[0])
 assert.deepEqual(partition.filter(whole).sort(),geometry(current,region).filter(whole).sort(),region)
 if(split.size)await import('./check-375.mjs')
 for(const [file,[low,high]] of Object.entries(parts)){
   for(const h of [low,high])assert(deckPieces(decks,region,h).includes(file),file)
 }
}
const main='bridge-deck-main'
assert(statSync(join(current,main+'.glb')).size<18*1024*1024)
const upper=deckPieces(decks,'bridge',-1).flatMap(n=>geometry(current,n)).map(r=>JSON.parse(r)[0])
assert(upper.some(n=>n.includes('Accommodation.Basin.B.')))
assert(!geometry(current,main).some(n=>JSON.parse(n)[0].includes('Accommodation.Basin.B.')))
function bytes(dir,manifest,h){
 return deckPieces(manifest,'bridge',h).reduce((total,n)=>total+statSync(join(dir,n+'.glb')).size,0)
}
if(baseline){
 const old=read(baseline,'decks.json')
 for(const region of Object.keys(old)){
   const triangles=(dir,manifest)=>Object.keys(manifest[region]).flatMap(n=>geometry(dir,n))
      .reduce((sum,row)=>sum+JSON.parse(row)[4]/3,0)
   assert.equal(triangles(current,decks),triangles(baseline,old),region)
 }
 for(const h of [-17,-10,-6,-2,1,4,8,null]){
   const a=bytes(baseline,old,h),b=bytes(current,decks,h)
   console.log(h,a,b,((a-b)/a*100).toFixed(1)+'% saved')
 }
}
console.log('All regional mesh names, bounds, vertex and index counts match the unsplit exports')
const audit=readFileSync('docs/spaces/access35.csv','utf8')
assert(audit.includes('Boat081,Boat,Main route group,'))
const markers=readFileSync('docs/spaces/markers35.csv','utf8').trim().split('\n')
for(const id of [247,260,395,665,692,696,698,702,763,904,915,...Array.from({length:24},(_,i)=>922+i)]){
 const line=markers.find(v=>v.startsWith('X'+id+',1,'))
 assert.equal(line.split(',')[5],'yes','X'+id)
}
