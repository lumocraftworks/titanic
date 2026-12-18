// Check the throat separately from furniture standing farther into the room.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {glaze219} from './glass219.js'
import batch260 from '../exterior/ports260.json' with {type:'json'}
import fg264 from '../exterior/ports264.json' with {type:'json'}
import batch255 from '../exterior/ports255.json' with {type:'json'}
import batch251 from '../exterior/ports251.json' with {type:'json'}
import marks from '../exterior/ports246.json' with {type:'json'}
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
   if(box.min.y>-9||box.max.y< -14||box.min.x> -6&&box.max.x<6)return
   glaze219(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   layers.push(o)
  })
 }
}
const later=[...batch251,...batch255,...batch260,...fg264]
const candidates=survey.filter(r=>'FG'.includes(r[4])&&r[5].includes('shell.chalk'))
assert.equal(candidates.length,92)
const key=row=>row.slice(0,5).join(',')
const active=new Set(marks.map(key))
assert.equal(active.size,76)
let opened=0,probes=0
for(const row of candidates){
 const [k,s,z,d,deck]=row
 const cast=(a,b,u=0,v=0)=>new Raycaster(new Vector3(k*a,z+v*d,s+u*d),
   new Vector3(k*Math.sign(b-a),0,0),0,Math.abs(a-b)).intersectObjects(layers,false)
 if(!active.has(key(row))){
  if(later.some(r=>key(r)===key(row)))continue
  assert(cast(15,6).some(h=>h.object.userData.name==='Hull | station loft'||h.object.parent.userData.name==='Hull | station loft'),[s,k])
  continue
 }
 // Recover the inboard mouth from the lip in the export, independent of the
 // station schedule. Check the wall outside both shoulders of the collar.
 const faces=[]
 for(const sign of [-1,1]){
  const rim=cast(15,6,sign*.409).find(h=>!h.object.userData.name?.includes('Detail.')&&h.object.userData.name?.endsWith('.Port244.'+deck+'.buff'))
  assert(rim,[s,k,sign])
  const x=k*rim.point.x
  faces.push(x)
  const hits=cast(x-.03,x+.13,sign*.45).filter(h=>h.object.userData.name==='shell.chalk')
  assert(hits.length>=2&&Math.abs(hits[0].point.x*k-x-.008)<.001,[s,k,sign,hits.length])
 }
 assert(Math.abs(faces[0]-faces[1])<.001)
 const mouth=faces[0]-.021
 for(const u of [-.19,0,.19])for(const v of [-.19,0,.19]){
  for(const hits of [cast(15,mouth,u,v),cast(mouth,15,u,v)]){
   const names=hits.map(h=>h.object.userData.name)
   assert(names.includes('shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[s,k,u,v,names])
   probes++
  }
 }
 opened++
}
assert.equal(opened,active.size)
console.log(opened,'F and G openings,',probes,'two-way throat probes and',candidates.length-opened-later.length,'retained shells')
