import stern513 from '../exterior/ports513.json' with {type:'json'}
import {crew509} from './marks509.mjs'
import {linen505} from './marks505.mjs'
import {marks497} from './marks497.mjs'
import {marks485} from './marks485.mjs'
import {marks477} from './marks477.mjs'
import {marks473} from './marks473.mjs'
import {marks469} from './marks469.mjs'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {marks465} from './marks465.mjs'
import {marks461} from './marks461.mjs'
import {glaze219} from './glass219.js'
import assert from 'node:assert/strict'
const csv=f=>readFileSync('docs/spaces/'+f+'.csv','utf8').trim().split('\n').slice(1).map(x=>x.split(','))
const objects=[]
const regions=['bow','well','bridge','amidships','after','stern']
for(const f of ['shell',...regions,...regions.map(n=>'fine-'+n)]){
 const b=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   const bounds=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(bounds.min.y>-.8||bounds.max.y< -14||bounds.min.x> -2&&bounds.max.x<2)return
   glaze219(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   objects.push(o)
 })
}
// Repeat the survey volume on both faces of the newly cut panels. Include
// nearby detail files so the hinge and ears cannot silently close the bore.
const rows=csv('windows28')
let ports=0,probes=0,bunk=0,forward=0,held=0
for(const [id,band,,s,,,,,,status] of csv('ports237')){
 if(status!=='Recessed through port')continue
 const [,,,x,z,w,h,d]=rows[id-1],k=Math.sign(x)
 // The hospital and forward E–G banks have deeper sleeves than the original survey.
 const court=stern513.find(row=>row[0]===+id)??crew509.find(row=>row[0]===+id)??linen505.find(row=>row[0]===+id)??marks497.find(row=>row[0]===+id)??marks485.find(row=>row[0]===+id)??marks473.find(row=>row[0]===+id)??marks477.find(row=>row[0]===+id)
 const lining=court??marks461.find(row=>row[0]===+id)??marks465.find(row=>row[0]===+id)??marks469.find(row=>row[0]===+id)
 const depth=lining?Math.abs(x)-lining[4]+.04:
   band==='G'&&+s>=-20.7&&+s<=-9.3?Math.abs(x)-(+s< -16.27?3.353:4.633)+.04:
   band==='F'&&+s>=-20.7&&+s<=-9.3?Math.abs(x)-(+s< -16.27?3.843:4.633)+.04:
   band==='E'&&+s>=-24.70&&+s<=-9.30?Math.abs(x)-(+s< -21.65?3.163:+s< -16.27?4.073:5.753)+.04:
   band==='D'&&k===1&&+s>=138.65&&+s<=154.20?+x-12.80:
   band==='E'&&k===1&&[38.15,40,40.9,42.75,44.55,46.4].includes(+s)?+x-12.273:1
 const test=(u,v,dir)=>{
   // At the splayed mouths keep the same 3×3 grid at the
   // exterior and trace it in both directions along the sleeve.
   if(court?.[7]){
     const slope=court[7]/(Math.abs(x)+.038-court[4])
     const at=t=>new Vector3(+x+t*k,+z+v*h,+s+u*w+(.030-t)*slope)
     const a=at(dir>0?-depth:.1),b=at(dir>0?.1:-depth)
     return new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(objects,false)
   }
   const origin=new Vector3(+x+(dir>0?-depth:.1)*k,+z+v*h,+s+u*w)
   return new Raycaster(origin,new Vector3(dir*k,0,0),0,depth+.1).intersectObjects(objects,false)
 }
 for(const u of [-.2,0,.2])for(const v of [-.2,0,.2])for(const dir of [-1,1]){
   const hits=test(u,v,dir)
   const names=hits.map(r=>r.object.userData.name||r.object.parent.userData.name)
   assert(names.includes('shell.Lights.glass'),[id,s,u,v,names])
   const opaque=hits.filter(r=>!r.object.material.transparent)
   if(opaque.length){
     if(+id===151){
       // The low double crescent remains unidentified. In study 484
       // the stepped lining moved inside this one-metre shell survey.
       // Preserve both wall faces until the symbol is identified.
       assert(k===1&&band==='G'&&+s===-2.25)
       assert(opaque.every(h=>h.object.userData.name==='shell.chalk'))
       assert.deepEqual(opaque.map(h=>h.point.x.toFixed(3)).sort(),['7.453','7.527'])
       held++
     }else if(+id===120){
     // Study 478. The endpost hides three aim points from the room,
     // 38 mm inboard of the wall. Check the physical opening separately
     // in 477 from a point between the post and the retaining rim.
       assert(k===-1&&band==='G'&&u===.2)
       assert(opaque.every(r=>r.object.userData.name==='bow.ForwardBerth478.iron'&&Math.abs(r.point.x+6.40519)<.001))
       forward++
     }else{
     // A bunk is inboard of the E lining, outside the physical throat.
     assert(+s===130.4&&k===1&&band==='E'&&u===-.2&&v===-.2,[id,s,u,v,names])
     assert(opaque.every(r=>r.object.userData.name==='after.CabinBunk63.deck'&&r.point.x<13.37))
     bunk++
     }
   }
   probes++
 }
 for(const sign of [-1,1]){
   // At the old octagon's flat the 1.08-radius ray missed the rim.
   const r=(+d>.6?.31:.383)*d
   for(const a of [0,Math.PI/8]){
     const hits=test(sign*1.08*r*Math.cos(a)/w,1.08*r*Math.sin(a)/h,1)
     assert(hits.some(r=>r.object.userData.name?.endsWith('.Port244.'+band+'.buff')),[id,sign,a])
   }
 }
 ports++
}
assert.equal(ports,530)
assert.equal(bunk,2)
assert.equal(forward,6)
assert.equal(held,18)
console.log(ports,'recessed shell marks and',probes,'two-way rays plus both retaining edges,',bunk+forward,'room-side bunk occlusions,',held,'checks of the held lining at 151')
