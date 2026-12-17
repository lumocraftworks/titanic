import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear} from './walk.js'
const b=readFileSync('dist/form/fine-stern.glb')
const gltf=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
for(const [label,count] of Object.entries({SpurPinion:18,SpurWheel:87,BevelPinion:19,BevelWheel:55})){
 const mesh=gltf.nodes.find(o=>o.name==='stern.Detail.'+label+'.port')
 assert(mesh,label)
 const p=gltf.meshes[mesh.mesh].primitives
 // Three sections of four corners and two end caps per tooth.
 const triangles=p.reduce((n,prim)=>n+gltf.accessors[prim.indices].count/3,0)
 assert.equal(triangles,2*20*count,label)
 const bounds=gltf.accessors[p[0].attributes.POSITION]
 assert(Math.abs(bounds.min[0]+bounds.max[0])<.0001,label)
 if(label.startsWith('Spur'))assert(Math.abs(bounds.max[0]-3.87-9.5*.0254/2)<.0001)
}
for(const hand of [-1,1]){
 for(const x of [.96,2.14,3.87])assert(!clear(hand*x,-218.17,'C'))
 for(let i=0;i<40;i++)assert(clear(hand*4.8,-(216+i*.10),'C'))
}
console.log('Two Citroën trains, 358 teeth, face widths, protected gear and side access checked')
