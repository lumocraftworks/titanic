import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear} from './walk.js'
function mesh(section,name){
 const b=readFileSync('dist/form/'+section+'.glb')
 const model=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 const node=model.nodes.find(n=>n.name===name)
 assert(node,name)
 const p=model.meshes[node.mesh].primitives[0]
 return {...model.accessors[p.attributes.POSITION],faces:model.accessors[p.indices].count/3}
}
const rim=mesh('fine-stern','stern.Detail.Shroud95.iron')
assert.equal(rim.faces,2*2*(19+55)*12)
const pitch=.96+70.5*.0254/2
const run=(14.5-11)*.0254/2*70.5/Math.hypot(70.5,24.5)
for(const x of [rim.max[0],-rim.min[0]])assert(Math.abs(x-pitch-run)<.0002)
const screws=mesh('stern','stern.Slide95.buff')
assert.equal(screws.faces,4*(180*10+6))
assert(screws.min[2]>217.76&&screws.max[2]<218.15)
const slides=mesh('stern','stern.Slide95.iron')
assert.equal(slides.faces,4*(4*12+4*20))
for(const hand of [-1,1]){
 assert(!clear(hand*2.69,-217.29,'C'))
 assert(clear(hand*2.45,-215.78,'C'))
 for(let s=216;s<220;s+=.05)assert(clear(hand*4.8,-s,'C'))
}
console.log('Eight bevel rims, outer pitch limits, four adjustment screws and both steering aisles passed')
