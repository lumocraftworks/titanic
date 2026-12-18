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
   if(max.y<2.6||min.y>5.5||max.z<29||min.z>129||min.x>-4&&max.x<4)return
   g.boundsTree=new MeshBVH(g)
   o.raycast=acceleratedRaycast
   layers.push(o)
 })
}
for(const name of ['shell.Utley.glass','shell.CabinReveal.pane','shell.Lights.glass','shell.CounterLight.glass','shell.Sash.pane','after.Glazed55.glass','after.Screen55.glass','bridge.Grand.Cupola.forward.glass'])assert(glazing.has(name),name)
for(const name of ['bridge.BasinMirror.glass','well.ThirdWash59.glass','shell.Signal.glass','amidships.Dining25.glass','bridge.Gallery.glass'])assert(!glassType219(name))
let count=0,air=0
function test(x,s,label,D=.21){
 for(const h of [1.29,1.61])for(const d of [-1,1]){
   const start=new Vector3(x-d*D,floor(x,-s,'A')+h,s)
   const hits=new Raycaster(start,new Vector3(d,0,0),0,D*2).intersectObjects(layers,false)
   const names=hits.map(r=>r.object.userData.name)
   if(x===-6.748||x===-4.998){
     // Exhibit 14b leaves this breadth of promenade open to the casing.
     assert.equal(names.length,0,[x,s,h,names])
     air++
   }else{
     assert(names.includes(label)&&hits.every(r=>r.object.material.transparent),[x,s,h,names])
     count++
   }
 }
}
for(const j of [-1,1]){
 for(const [a,n] of [[30.1,13],[48.87,29]])for(let i=0;i<n;i++)test(j*13.12,a+i*1.3716+.18,'shell.Sash.pane')
 for(const nodes of j<0?[q.loungeBays,q.readingBay]:[q.loungeBays]){
   for(let i=1;i<nodes.length;i++){
     const [a,u]=nodes[i-1],[b,v]=nodes[i]
     if(Math.max(u,v)<=8.65)continue
     const n=Math.round(Math.hypot(b-a,v-u)/.86)
     const t=.25/n
     test(j*(u+(v-u)*t),a+(b-a)*t,'shell.glass')
   }
 }
 for(const [x,stations] of [[6.748,[66.65,68.94]],[4.998,[71.7,74.42,...(j>0?[77.15,79.9,82.65,85.4]:[])]],[8.598,[89.6,103.58]]]){
   for(const s of stations)test(j*x,s+.077,'shell.Saloon.glass')
 }
}
for(const s of [77.1,80.1])test(-8.598,s+.14,'shell.Reading.glass')
for(const s of [111.5,113.6,121.2,123.35,125.45,127.5])test(s<117?-4.948:-7.148,s+.14,'shell.Lounge.glass')
for(const j of [-1,1])for(const s of [57.28,59.10,62.75,64.60])test(j*8.6,s+.077,"shell.GrandBay.glass")
assert.equal(count,520)
assert.equal(air,16)
console.log(count,'clear sightlines,',glazing.size,'glazing batches')
