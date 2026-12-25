// Probe the exported assemblies in the local frame of the article.
// The occupant faces local -Y at the dresser and -X beside each double tier.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {nav,floor} from './walk.js'
import {cast,name} from './check-250.mjs'

const studies=[364,365,367,368]
const fittings=studies.flatMap(i=>nav['fit'+i])
const berths=fittings.filter(([,kind])=>kind==='Pair'||kind==='Transverse pair')
const basins=fittings.filter(([,kind])=>kind==='Basin')
const leaves=nav.leaves.filter(d=>studies.includes(d.study))
const plates=nav.mirrors220.filter(d=>d.family==='Second-class D washstand')
assert.equal(berths.length,55)
assert.equal(basins.length,42)
assert.equal(plates.length,42)
assert.equal(leaves.length,42)
let probes=0
function check(a,b,suffix,label){
 const hits=cast(a,b)
 assert(hits.length&&name(hits[0]).endsWith(suffix),[label,suffix,a.toArray(),hits.map(name)])
 probes++
}
function point(x,s,h,u,v){
 return (X,Y,Z)=>new Vector3(x+u*X+v*Y,h+Z,s+v*X-u*Y)
}
for(const [label,,x,s,w,d] of basins){
 const matches=plates.filter(({center:[u,,v]})=>Math.abs(x-u)<.16&&Math.abs(s-v)<.16)
 assert.equal(matches.length,1,label)
 const [{normal:[nx,,ns],owner}]=matches
 const at=point(x,s,floor(x,-s,'j'),-ns,nx)
 const width=Math.max(w,d)
 for(const j of [-1,1]){
   const X=j*(width/4+.083)
   check(at(X,.06,1.61),at(X,-.11,1.61),'Second373Stand.chalk',label)
   check(at(X,.06,1.35),at(X,-.11,1.35),'Second373Stand.deck',label)
 }
 // The right-hand bowl and left-hand cup face the person at the mirror.
 check(at(-width*.231,.205,.875),at(-width*.231,.035,.875),owner.replace(/iron$/,'chalk'),label)
 check(at(width*.231,.205,.87),at(width*.231,.056,.87),'Second373Stand.chalk',label)
 // check-220 samples the plate itself. Ensure the new shelves leave it visible.
 assert.equal(cast(at(0,.33,1.58),at(0,-.145,1.58)).length,0,label)
 probes++
}
for(const [label,,x,s,w,d] of berths){
 // Either side can face the room. Exactly one runner should have a curtain.
 let curtains=0
 for(const hand of [-1,1]){
   const at=point(x,s,floor(x,-s,'j'),d>w?hand:0,w>d?hand:0)
   const edge=Math.min(w,d)/2
   for(const end of [-1,1]){
     const hits=cast(at(edge+.016,end*.562,2.33),at(edge-.06,end*.562,2.33))
     if(!hits.some(h=>name(h).endsWith('Second373Berth.chalk')))continue
     curtains++
     check(at(edge+.016,end*.79,1.19),at(edge-.06,end*.79,1.19),'Second373Berth.deck',label)
     check(at(edge+.016,end*.562,2.403),at(edge-.06,end*.562,2.403),'Second373Berth.buff',label)
   }
 }
 assert.equal(curtains,1,label)
}
for(const {x,s,z,ux,us,label} of leaves){
 const at=point(x,s,z,ux,us)
 for(const j of [-1,1]){
   check(at(.26,j*.09,.921),at(.26,j*.036,.921),'TandemLeaf331.iron',label)
   check(at(.26,j*.09,.952),at(.26,j*.036,.952),'TandemLeaf331.buff',label)
 }
}
let triangles=0
for(const f of ['fine-after','fine-stern']){
 const b=readFileSync('dist/form/'+f+'.glb')
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)))
 const nodes=g.nodes.filter(n=>n.name.includes('.Detail.Second373'))
 assert.equal(nodes.length,6)
 for(const n of nodes)for(const primitive of g.meshes[n.mesh].primitives)
   triangles+=g.accessors[primitive.indices].count/3
}
assert(triangles>0&&triangles<=42000,triangles)
console.log(berths.length,'curtains,',basins.length,'stands,',leaves.length,'paired lock plates,',probes,'detail rays,',triangles,'nearby triangles')
