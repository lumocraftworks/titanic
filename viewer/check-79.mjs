// Check actual emitted triangles and preserved inspection space.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear} from './walk.js'
const groups=new Map()
for(const name of ['bow','stern','fine-bow','fine-stern','fine-well']){
 const b=readFileSync('dist/form/'+name+'.glb')
 const model=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 for(const n of model.nodes.filter(n=>n.name?.includes('79.'))){
   const p=model.meshes[n.mesh].primitives[0]
   groups.set(n.name,{...model.accessors[p.attributes.POSITION],faces:model.accessors[p.indices].count/3})
 }
}
const line=groups.get('stern.Telemotor79.buff')
assert(line.min[0]<-2.88&&line.max[0]>2.88)
assert(line.min[2]>214.65&&line.min[2]<214.8&&Math.abs(line.max[2]-216.826)<.003)
assert.equal(groups.get('stern.Telemotor79.port').faces,4*28)
for(const region of ['bow','stern']){
 const count=region==='bow'?2:4
 assert.equal(groups.get(region+'.WarpDrive79.buff').faces,count*(1736+(count===2?44:0)))
 assert.equal(groups.get(region+'.Detail.Fairlead79.buff').faces,12*28)
}
for(const region of ['well','stern'])assert.equal(groups.get(region+'.Detail.Belay79.deck').faces,80+20)
for(const hand of [-1,1]){
 assert(!clear(hand*3.11,24.8,'L'))
 assert(!clear(hand*7.11,-216.42,'C'))
 assert(!clear(hand*4.75,-224.55,'C'))
 for(let s=215.8;s<226.67;s+=.05)assert(clear(hand*5.32,-s,'C'),String(s))
}
assert(clear(1.42,24.4,'L')&&clear(2.45,-215.78,'C'))
console.log('Six warp drive worms, four valve bodies, 24 roller caps and two tied falls passed')
