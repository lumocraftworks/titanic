import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,floor} from './walk.js'

const data=readFileSync('dist/form/bridge.glb')
const model=JSON.parse(data.toString('utf8',20,20+data.readUInt32LE(12)))
function bounds(name){
 const node=model.nodes.find(n=>n.name==='bridge.'+name)
 assert(node,name)
 const prim=model.meshes[node.mesh].primitives[0]
 return model.accessors[prim.attributes.POSITION]
}
const [,a,b,l,r]=nav.accommodation.find(row=>row[0]==='C-41')
const [,,bx,bs,w,h,hand,axis]=nav.fit28.find(([id,k])=>id==='C-41'&&k==='Bed')
assert(hand===1&&axis===0)
const head=bs+h/2
for(const name of ['Basket103.buff','Basket103.deck','Lamp103.buff','Lamp103.chalk','Call103.buff','Call103.chalk']){
 const {min,max}=bounds(name)
 assert(min[0]>l&&max[0]<bx+w/2,name)
 assert(min[2]>head-.8&&max[2]<head,name)
 const z=floor(bx,-head,'C')
 assert(min[1]>z+.95&&max[1]<z+1.69,name)
}
const frame=bounds('Lining103.chalk')
assert(frame.min[0]>l&&frame.max[0]<r&&frame.min[2]>a&&frame.max[2]<b)
assert(frame.max[1]-frame.min[1]>2.45)
const fixtures=readFileSync('docs/spaces/returns90.csv','utf8').split('\n').filter(line=>line.startsWith('C-41,'))
assert.equal(fixtures.length,4)
for(const line of fixtures){
 const [,,x,s]=line.split(',')
 assert(clear(+x,-s,'C'),line)
}
assert(clear(-.86,-20.38,'C'))
console.log('C-41 panel bounds, reading lamp, steward call, wire rack and four standing points passed')
