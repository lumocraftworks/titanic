// Check actual vertex locations against the stepped C Deck linings.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,nav} from './walk.js'
const b=readFileSync('dist/form/bow.glb')
const model=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
const bin=28+b.readUInt32LE(12)
const strips=nav.areas.filter(([k,a,b])=>k==='L'&&a>=-33&&b<=-18.55&&b-a<=.51)
let margin=Infinity
for(const name of ['port','iron']){
 const n=model.nodes.find(n=>n.name==='bow.ShelterBitts91.'+name)
 const p=model.meshes[n.mesh].primitives[0]
 if(name==='port')assert.equal(model.accessors[p.indices].count/3,4*12+8*(60+4*20))
 const a=model.accessors[p.attributes.POSITION],v=model.bufferViews[a.bufferView]
 assert.equal(a.componentType,5126)
 for(let i=0;i<a.count;i++){
   const off=bin+(v.byteOffset||0)+(a.byteOffset||0)+i*(v.byteStride||12)
   const x=b.readFloatLE(off),s=b.readFloatLE(off+8)
   const strip=strips.find(([,l,r])=>l<=s&&s<=r)
   assert(strip,s)
   margin=Math.min(margin,strip[4]+.29-.03-Math.abs(x))
 }
}
console.log('Minimum lining clearance at bitt vertices',margin)
assert(margin>0)
for(const sign of [-1,1]){
 for(const [x,y] of [[4.43,22.90],[1.08,32.10]])assert(!clear(sign*x,y,'L'))
 assert(clear(sign*3.36,17.26,'L'))
 assert(clear(sign*3.98,17.26,'L'))
}
for(let y=30.8;y<32.6;y+=.05)assert(clear(0,y,'L'))
console.log('Four twin bitt beds, both crew approaches and forepeak centre passed')
