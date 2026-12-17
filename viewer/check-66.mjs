import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,q} from './walk.js'

// An exported closed n-sided rod has 2n wall triangles and 2(n-2) caps.
const counts=new Map()
for(const section of ['shell','well','stern','fine-bridge','fine-amidships','fine-after','fine-bow','fine-stern']){
 const b=readFileSync('dist/form/'+section+'.glb')
 const gltf=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 for(const node of gltf.nodes){
   if(node.mesh==null)continue
   const name=node.name
   if(!name)continue
   const p=gltf.meshes[node.mesh].primitives
   counts.set(name,p.reduce((n,primitive)=>n+gltf.accessors[primitive.indices].count/3,0))
 }
}
function sum(key){
 return [...counts].reduce((n,[label,c])=>label.endsWith('.'+key)?n+c:n,0)
}
for(let j=1;j<=4;j++)assert.equal(sum('Detail.StayPins.'+j+'.deck'),12*4*20)
assert.equal(sum('Detail.WarpHead.iron'),8*20)
assert.equal(sum('Detail.WinchBearings.buff'),6*36)
assert.equal(sum('Detail.PostShoe.iron'),2*q.promenadeBays*4*20)
assert.equal(sum('Detail.EaveShoe.port'),16*36)
assert(counts.has('shell.ForeJackstay.iron')&&counts.has('shell.AftJackstay.iron'))
for(const name of ['Detail.DockWheel.buff','Detail.NapierBrake.iron','Halyard.port'])assert(sum(name)>0,name)
assert(!clear(0,-217.25,'P'))
for(const x of [-1.05,1.05])assert(clear(x,-217.25,'P'))
console.log('Both utility lines, 48 lanyard sets, 8 capstan heads, 6 bearings, 16 drains, open bays and both poop routes passed')
