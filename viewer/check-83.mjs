// Run after the Blender export.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear} from './walk.js'
const b=readFileSync('dist/form/bow.glb')
const model=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
function assembly(name,finish){
 const n=model.nodes.find(n=>n.name==='bow.'+name+'Drive83.'+finish)
 assert(n,name+' '+finish)
 const p=model.meshes[n.mesh].primitives[0]
 return {...model.accessors[p.attributes.POSITION],faces:model.accessors[p.indices].count/3}
}
for(const [name,count] of [['Cable',2],['Hawser',1]]){
 const worm=assembly(name,'buff')
 assert.equal(worm.faces,count*(1736+44))
 const shaft=assembly(name,'port')
 assert(shaft.min[2]<-23.39&&shaft.max[2]>-23.41)
 if(count===2){
   assert(worm.min[0]<-3.20&&worm.max[0]>3.20)
   assert(shaft.min[0]<-3.42&&shaft.max[0]>3.42)
 }else{
   assert(worm.max[0]<-1&&worm.min[2]<-25.7)
   assert(assembly(name,'iron').max[0]>=-.961)
 }
}
for(const hand of [-1,1]){
 assert(!clear(hand*2.46,21.4,'L'))
 assert(!clear(hand*3.11,22.42,'L'))
}
assert(!clear(-1.18,24.35,'L'))
assert(clear(0,22.4,'L')&&clear(1.42,24.4,'L'))
console.log('Two windlass drives, one centre hawser transmission and shelter deck aisle checks passed')
