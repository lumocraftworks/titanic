import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {floor,q} from './walk.js'
import {glaze219,glassType219} from './glass219.js'

const layers=[],glazing=new Set()
for(const zone of ['shell','bridge','amidships','after']){
 const bytes=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   const source=o.material
   glaze219(o)
   if(glassType219(name)){
     assert(o.material.transparent&&!o.material.depthWrite&&o.material.side===DoubleSide,name)
     assert(o.material.opacity>0&&o.material.opacity<.65,name)
     assert.notEqual(source,o.material)
     glazing.add(name)
   }else assert.equal(source,o.material)
   o.material.side=DoubleSide
   const g=o.geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox
   if(max.y<2.6||min.y>5.5||max.z<29||min.z>166||min.x>-3&&max.x<3)return
   g.boundsTree=new MeshBVH(g)
   o.raycast=acceleratedRaycast
   layers.push(o)
 })
}
let rays=0,profiles=0
function probe(x,s,v,w,h,group){
 const n=Math.hypot(v,w)
 for(const side of [-1,1]){
  const dir=new Vector3(v*side/n,0,w*side/n)
  const hits=new Raycaster(new Vector3(x,floor(x,-s,'A')+h,s).addScaledVector(dir,-.24),dir,0,.48).intersectObjects(layers,false)
  const names=hits.map(r=>r.object.userData.name)
  assert(names.includes(group),[x,s,h,group,names])
  if(group.endsWith('.glass'))assert(hits.every(r=>r.object.material.transparent),[x,s,h,names])
  rays++
 }
}
// Compare the actual glass polygons and glazing bars, independent of the
// generator. At equal station and elevation the two faces should agree.
function profile(x,s,group){
 const ray=new Raycaster(new Vector3(x-.24,0,s),new Vector3(1,0,0),0,.48)
 const base=floor(x,-s,'A')
 for(const u of [-.34,-.265,-.14,-.08,0,.08,.14,.265,.34]){
  for(const h of [1.15,1.403,1.61,1.94,2.04,2.18,2.27]){
   ray.ray.origin.set(x-.24,base+h,s+u)
   const names=new Set(ray.intersectObjects(layers,false).map(r=>r.object.userData.name))
   for(const [outer,inner] of [['glass','glass'],['chalk','deck']]){
    const a=[...names].some(n=>n.endsWith('.'+group+'.'+outer))
    const b=[...names].some(n=>n.endsWith('.Salon.Sash.'+inner))
    assert.equal(a,b,[x,s,u,h,...names].join(' '))
    profiles++
   }
  }
 }
}
for(const hand of [-1,1]){
 for(const s of [89.6,103.58])profile(hand*8.598,s,'Saloon')
 for(const h of [1.29,1.61]){
  for(const s of q.courtLights)probe(hand*9.75,s+.24,1,0,h,'shell.Verandah.glass')
  for(let i=1;i<q.smokeBays.length;i++){
   const [a,l]=q.smokeBays[i-1],[b,r]=q.smokeBays[i]
   if(Math.max(l,r)<=q.smokeBase)continue
   const x=hand*(l+r)/2,s=(a+b)/2
   for(const shift of l===r?[-.9144,.9144]:[0]){
    for(const tilt of [-.25,0,.25]){
     probe(x,s+shift,b-a+tilt*hand*(l-r),hand*(l-r)-tilt*(b-a),h,'after.Salon.PictureWindow.glass')
    }
   }
   if(l===r)probe(x,s,1,0,h,'after.chalk')
  }
 }
 for(const j of [-1,1])probe(hand*q.court[2]+j*.37,q.court[1],0,1,2.5,'shell.chalk')
}
for(const s of [60.7,64.36,66.2,68.94,71.7,74.42,77.15,79.9,82.65,85.4])profile(s<70?6.748:4.998,s,'Saloon')
for(const s of [77.1,80.1])profile(-8.598,s,'Reading')
for(const s of [111.5,113.6,121.2,123.35,125.45,127.5])profile(s<117?-4.948:-7.148,s,'Lounge')
assert(!glazing.has('after.CourtEntry.glass'))
assert.equal(rays,248)
assert.equal(profiles,2772)
console.log(rays,'café and smoking room rays,',profiles,'paired frame and pane comparisons passed')
