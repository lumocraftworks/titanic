import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Raycaster,Vector3,DoubleSide} from 'three'
import {computeBoundsTree,acceleratedRaycast} from 'three-mesh-bvh'
import {floor,clear,nav} from './walk.js'

// December 16 observations. Preserve the pose and station, not triangle
// numbers, which change every time the shell is exported.
const meshes=[]
for(const key of ['shell','bridge','fine-bridge']){
 const data=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   // Shared GLB index accessors must retain their order across unrelated meshes.
   computeBoundsTree.call(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function hit(x,s,h,k,dx,dy,ds){
 const origin=new Vector3(x,floor(x,-s,k)+h,s)
 const ray=new Raycaster(origin,new Vector3(dx,dy,ds).normalize())
 ray.firstHitOnly=true
 return ray.intersectObjects(meshes,false)[0]
}
for(const side of [-1,1]){
 const x=side*11.89721836,s=17.22694163
 assert(clear(x,-s,'B'))
 const end=hit(x,s,1.65,'B',-.04800966*side,-.27795702,.959393)
 assert.equal(end.object.userData.name,'shell.deck')
 const light=hit(side*11.86,s,1.65,'B',0,0,1)
 assert.equal(light.object.userData.name,'shell.pane')
 assert(Math.abs(light.point.z-25.996)<.01)
 assert(!clear(side*11.86,-25.96,'B'))
 const wall=hit(x,s,1.65,'B',side*.664212,-.492535,-.562345)
 assert(Math.abs(wall.point.x-side*13.14)<.005)
 for(const station of [15.9,16.17,16.86,17.4,18.7,20.5,23.25])for(const height of [.06,.175,.349,.52,.697,.87]){
   const rail=hit(x,station,height,'B',side,0,0)
   assert(Math.abs(rail.point.x-side*13.14)<.005,rail.object.userData.name)
 }
 const ceiling=hit(12.34107185*side,23.852215,1.65,'A',side*.1291143,.24800948,-.960115)
 assert(ceiling&&ceiling.distance<4.85&&ceiling.point.z>19)
 for(const station of [19.5,20,21,21.75])for(const u of [1,5,9,11.8,12.67]){
   const beam=hit(side*u,station,1.65,'A',0,1,0)
   assert(beam&&beam.distance>.52&&beam.distance<.9)
 }
}
console.log('Both B returns, 84 steel lining probes and both forward A overheads passed')

// A folded upper on the shell side covered the B-22 sash. Test the actual
// exported panels at standing eye height, including both rows by the lifts.
let uppers=0
for(const [name,a,b,l,r] of nav.forwardCabins){
 if(!name.startsWith('B-')||Number(name.slice(2))<18)continue
 const beds=nav.forwardFit.filter(([label,type])=>label===name&&type==='Bed')
 if(beds.length!==2)continue
 const x=(l+r)/2,s=beds[0][3],side=Math.sign(x)
 const panel=hit(x,s,1.59,'B',-side,0,0)
 assert(panel.object.userData.name.includes('Pullman41'),name)
 assert(Math.abs(panel.point.x-(side>0?l:r))<.32,name)
 assert(!hit(x,s,1.59,'B',side,0,0)?.object.userData.name.includes('Pullman41'),name)
 uppers++
}
assert.equal(uppers,16)
console.log(uppers,'folded uppers clear the outboard walls')
