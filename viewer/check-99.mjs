// Inspect the Blender export, including emitted cable guards and controls.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear} from './walk.js'
function mesh(name,section='bow'){
 const b=readFileSync('dist/form/'+section+'.glb')
 const model=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 const node=model.nodes.find(n=>n.name==='bow.'+name)
 assert(node,name)
 const p=model.meshes[node.mesh].primitives[0]
 return {...model.accessors[p.attributes.POSITION],faces:model.accessors[p.indices].count/3}
}
const clamps=mesh('Clamp99.iron')
assert.equal(clamps.faces,3*(12+2*(20+12)))
assert(clamps.max[0]>1 && clamps.min[0]>-.31)
const worm=mesh('Compressor99.buff')
assert.equal(worm.faces,2*(96*12+8))
assert(worm.min[2]>-29&&worm.max[2]<-28.5)
const brake=mesh('Detail.NapierBrake.port','fine-bow')
assert(brake.max[2]>-16.91&&brake.min[2]<-20.49)
const strop=mesh('Strop99.iron')
assert(strop.max[2]>-28.68&&strop.min[2]<-31.22)
const clutch=mesh('Detail.Dog99.iron','fine-bow')
assert(clutch.min[0]<-1.7&&clutch.max[0]>1.7)
for(const h of [-1,1]){
 for(const [x,y] of [[1.07,17.04],[1.07,19.5],[1.8,28.77]])assert(!clear(h*x,y,'W'),[h,x,y].join())
}
for(const h of [-1,1])for(let y=16.6;y<30.7;y+=.04)assert(clear(h*.43,y,'W'),String(y))
console.log('Three asymmetric clamps, two compressor worms, two clutch wheels, brake rods, strops and centre aisle passed')
