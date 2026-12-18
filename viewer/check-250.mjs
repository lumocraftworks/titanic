import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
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
import marks from '../exterior/ports250.json' with {type:'json'}
const rows=csv('windows28')
const open=new Map([[343,-.133],[473,.103],[540,-.150],[543,-.200],[1346,.143],[1462,.141],[1645,-.123]])
// Studies 259 and 263 now test eight of the former holds as fitted through lights.
const held=[1218,1220,1222,1228]
const cast=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(objects,false)
const name=hit=>hit.object.userData.name||hit.object.parent.userData.name
let probes=0,margin=Infinity
for(const [k,s,z,d,band,status,f,r,offset] of marks){
 const id=1+rows.findIndex(([deck,,S,X,Z,,,D,mesh])=>deck===band&&+S===s&&Math.sign(X)===k&&+Z===z&&+D===d&&mesh==='shell.Lights.glass')
 assert(open.has(id)&&status===(band==='D'?'direct337':'lined250'),id)
 const near=open.get(id),dir=Math.sign(near)
 open.delete(id)
 if(band==='D'){
   // Study 337 retires the off-axis splay. Check direct rays through
   // the new collars and both sides of each casing in 291 and 331.
   assert((id===540||id===543)&&f===13.45&&offset===0&&Math.abs(r-d*.31)<1e-6)
   continue
 }
 assert(r>=.85*d*(d>.6?.31:.383)&&Math.abs(offset)<=.13*d)
 const x=Math.abs(+rows[id-1][3])
 const point=(a,b,c=0)=>new Vector3(k*a,z+c,s+b)
 for(const side of [-1,1]){
   const station=offset+side*1.07*r
   const lip=cast(point(x+.15,station),point(f-.04,station)).find(h=>!name(h).includes(".Detail.")&&name(h).endsWith('.Port244.'+band+'.buff'))
   assert(lip&&Math.abs(Math.abs(lip.point.x)-f+.008)<.001,[id,'lip',side])
 }
 for(const h of [-r,0,r]){
   const wall=cast(point(f-.014,offset,h),point(f-.014,offset+dir*.4,h)).find(hit=>name(hit)==='shell.chalk')
   assert(wall&&Math.abs(wall.point.z-s-near)<.001,[id,'return',h])
   margin=Math.min(margin,wall.distance-1.14*r)
 }
 // Centre and eight points to either side of the axis. Extend past the
 // retaining lip and glass, then prove visibility in the reverse direction.
 for(const u of [-.5,0,.5])for(const v of [-.5,0,.5]){
   const station=a=>offset*(x-a)/(x-f)+u*r
   const a=point(f-.04,station(f-.04),v*r),b=point(x+.18,station(x+.18),v*r)
   for(const hits of [cast(a,b),cast(b,a)]){
     assert(hits.some(hit=>name(hit)==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[id,u,v,hits.map(name)])
     probes++
   }
 }
}
assert.equal(open.size,0)
assert(margin>.006)
for(const id of held){
 const [,,s,x,z]=rows[id-1],k=Math.sign(x)
 const hits=cast(new Vector3(+x+.2*k,+z,+s),new Vector3(+x-.25*k,+z,+s))
 assert(hits.some(hit=>name(hit)==='Hull | station loft'),[id,'retained steel',hits.map(name)])
}
console.log(probes,'E two-way probes,',held.length,'retained shells, minimum return margin',Math.round(margin*1000),'mm')
import {clear,floor} from './walk.js'
assert(clear(12.29,-48.25,'d'))
const eye=new Vector3(12.29,floor(12.29,-48.25,'d')+1.65,48.25)
const sight=cast(eye,eye.clone().add(new Vector3(2,2*Math.tan(.1),0)))
assert(sight.some(h=>name(h)==='shell.Lights.glass')&&sight.every(h=>h.object.material.transparent),sight.map(name))

// Share the full streamed ray scene with the adjoining E Deck study.
export {cast,name,rows}
