// Inspect the generated bow GLB and preserve the centre inspection aisle.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear} from './walk.js'
const b=readFileSync('dist/form/bow.glb')
const model=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
function part(name){
 const n=model.nodes.find(n=>n.name==='bow.'+name)
 assert(n,name)
 const p=model.meshes[n.mesh].primitives[0]
 return {...model.accessors[p.attributes.POSITION],faces:model.accessors[p.indices].count/3}
}
const wheels=part('CableEngine.buff')
assert.equal(wheels.faces,2*(24*16+12))
assert(wheels.min[0]<-2.55&&wheels.max[0]>2.55)
const bearings=part('Thrust87.buff')
assert.equal(bearings.faces,3*28)
assert(bearings.min[2]<-25&&bearings.max[2]>-21.9)
const caps=part('Thrust87.port')
assert.equal(caps.faces,3*(4*20+3*60))
assert(caps.min[2]<-25.99&&caps.max[2]>-20.91)
for(const hand of [-1,1])assert(!clear(hand*1.94,23.4,'L'))
for(let y=21.4;y<=24.41;y+=.05)assert(clear(0,y,'L'),String(y))
console.log('Paired engine controls, three pillow blocks, three thrust assemblies and central approach passed')
