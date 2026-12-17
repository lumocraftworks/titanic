import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {glaze219} from './glass219.js'
import later from '../exterior/ports251.json' with {type:'json'}
import survey from '../exterior/ports244.json' with {type:'json'}

const layers=[]
for(const region of ['shell','well','bridge','amidships','after','bow']){
 for(const prefix of region==='shell'?['']:['','fine-']){
  const b=readFileSync('dist/form/'+prefix+region+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(box.min.y>-9||box.max.y< -14.5||box.min.x> -6&&box.max.x<6)return
   glaze219(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   layers.push(o)
  })
 }
}
import q from '../exterior/controls.json' with {type:'json'}
const source=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(x=>x.split(','))
const projected=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,b.distanceTo(a)).intersectObjects(layers,false)
assert.equal(later.length,6)
let rays=0
for(const [k,s,z,d,deck,,face,r,shift] of later){
 assert(survey.some(row=>row[0]===k&&row[1]===s&&row[2]===z&&row[3]===d&&row[4]===deck&&row[5].includes('shell.chalk')))
 const matches=source.filter(([b,,u,x,h,,,,name])=>b===deck&&k===Math.sign(x)&&+u===s&&+h===z&&name==='shell.Lights.glass')
 assert.equal(matches.length,1)
 const skin=Math.abs(matches[0][3])
 assert(Math.abs(shift)<.66*r&&Math.abs(shift)<.12*(skin-face))
 const point=(x,u,v)=>new Vector3(k*x,z+v,s+u)
 for(let i=0;i<24;i++){
   const a=i*Math.PI/12
   const mouth=(x,t)=>point(x,shift+t*r*Math.cos(a),t*r*Math.sin(a))
   const lip=projected(mouth(face-.03,1.06),mouth(face+.006,1.06))
   assert(lip.some(h=>h.object.userData.name?.endsWith('.Port244.F.buff')),[s,k,i,'lip'])
   const wall=projected(mouth(face-.03,1.18),mouth(face+.09,1.18))
   const x=wall.filter(h=>h.object.userData.name==='shell.chalk').map(h=>k*h.point.x-face)
   assert(x.some(t=>Math.abs(t)<.001)&&x.some(t=>Math.abs(t-.074)<.001),[s,k,i,'lining',x])
 }
 // Follow the sleeve from lining to glass and back, then test the
 // perpendicular central ray separately to detect over-offset mouths.
 const test=(a,b)=>{
   for(const hits of [projected(a,b),projected(b,a)]){
     const names=hits.map(h=>h.object.userData.name)
     assert(names.includes('shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[s,k,a.toArray(),names])
     rays++
   }
 }
 for(const u of [-.45,0,.45])for(const v of [-.45,0,.45]){
   const start=point(face-.028,shift+u*r,v*r)
   const end=point(skin,u*r,v*r)
   test(start,end.lerp(start,-.12))
 }
 test(point(face-.028,0,0),point(skin+.1,0,0))
}
const below=survey.filter(r=>r[2]<q.water)
assert.equal(below.length,3)
for(const [k,s,z,d,deck] of below){
 assert.equal(deck,'G')
 const hits=projected(new Vector3(k*15,z,s),new Vector3(k*6,z,s))
 assert(hits.some(h=>[h.object,h.object.parent].some(m=>m.userData.name==='Hull | station loft')),[k,s,z])
}
console.log(rays,'two-way F rays, 144 lip and lining pairs, three retained G shell sections')
// Inspect the load mark in silhouette without the ocean hiding its lower half.
const faceAt=(k,s,z)=>projected(new Vector3(k*15,z,s),new Vector3(k*13,z,s))
  .map(h=>h.object.userData.name)
for(const k of [-1,1]){
 const y=q.keel+34.5*.3048-.0254
 const sample=(x,h)=>faceAt(k,92.06-k*x,y+h)
 const ring='shell.LoadMark.chalk',scale='shell.LoadScale.chalk'
 for(let i=0;i<32;i++){
   const a=(i+.5)*Math.PI/16
   for(const [r,expected] of [[.09,false],[.125,true],[.161,false]])
     assert.equal(sample(r*Math.cos(a),r*Math.sin(a)).includes(ring),expected)
 }
 for(const offset of [-.13,0,.13]){
   assert(sample(offset,.024).includes(scale))
   assert(!sample(offset,.027).includes(scale))
 }
 for(const [x,z] of [[.39,.2159],[.7,0],[.7,-.2286]]){
   assert(sample(k*x,z).includes(scale))
   assert(!sample(-k*x,z).includes(scale))
 }
 assert(!faceAt(k,91.5,-13.946).includes('shell.Lights.glass'))
}
const side=faceAt(-1,140.35,-14.267)
assert(side.includes('shell.SideMark.iron')&&!side.includes('shell.Lights.glass'))
assert(!faceAt(1,140.35,-14.267).includes('shell.SideMark.iron'))
console.log('Both load rings, bar edges, seasonal scale orientation and the port-only filled symbol passed')

// Reuse the same registered ship layers when study 255 tests adjacent walls.
export {projected}
