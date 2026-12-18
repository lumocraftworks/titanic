import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,floor,q} from './walk.js'

const bounds={}
for(const region of ['shell','stern','fine-stern']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const model=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 for(const n of model.nodes.filter(n=>/Lead75|Control75|Tiller75/.test(n.name))){
   const p=model.meshes[n.mesh].primitives[0]
   bounds[n.name]=model.accessors[p.attributes.POSITION]
 }
}
const shaft=bounds['shell.DockLead75.iron']
const foot=bounds['stern.DockLead75.iron']
assert(Math.abs(shaft.max[1]-floor(0,-217.6,'D')-.48)<.002)
assert(Math.abs(shaft.min[1]-floor(0,-217.6,'C')-2.30)<.002)
assert(foot.min[2]>217.43,'clear the utility stay shoe')
assert(!clear(0,-217.6,'P'))
const valves=bounds['stern.Detail.Control75.buff']
assert(Math.abs(valves.max[0]-3.076)<.002&&Math.abs(valves.min[0]+3.076)<.002)
const eyes=bounds['stern.SpareTiller75.port']
assert(eyes.min[0]<-.52&&eyes.max[0]>.52&&eyes.min[1]>floor(0,-q.steering.axis,'C')+1.92)
for(const hand of [-1,1]){
 assert(clear(hand*.9,-217.6,'P'))
 assert(!clear(hand*2.45,-216.8,'C'))
 assert(clear(hand*2.45,-215.78,'C'))
}
console.log('Dock lead, stay clearance, engine control pair, spare tiller and inspection approaches passed')
