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
import marks from '../exterior/ports245.json' with {type:'json'}
import {nav,clear} from './walk.js'
const rows=csv('windows28')
let probes=0
const ids=new Set()
for(const [k,s,z,d,band,status] of marks){
 assert.equal(status,'lined245')
 const i=rows.findIndex(([deck,,S,X,Z,,,D,name])=>deck===band&&s===+S&&k===Math.sign(X)&&+Z===z&&d===+D&&name==='shell.Lights.glass')
 assert(i>=0,[k,s,z,band])
 ids.add(i+1)
 const outside=Math.abs(+rows[i][3])+.1
 const standard=d*(d>.6?.31:.383)
 const r=({1345:.128,1543:.174})[i+1]??standard
 assert(r>=.85*standard)
 const trace=(u,v,from,to)=>new Raycaster(new Vector3(k*from,z+v*r,s+u*r),new Vector3(k*Math.sign(to-from),0,0),0,Math.abs(to-from)).intersectObjects(objects,false)
 // Recover the sleeve depth independently from both sides of the retaining lip.
 const faces=[-1,1].map(side=>{
   const hit=trace(1.08*side,0,outside,outside-(i+1===542?1.75:1.5)).find(({object:o})=>o.userData.name?.endsWith('.Port244.'+band+'.buff')&&!o.userData.name.includes('.Detail.'))
   assert(hit,[i+1,band,k,s,side])
   return Math.abs(hit.point.x)
 })
 assert(Math.abs(faces[0]-faces[1])<.001)
 // Study 430. Two formerly continuous returns straddle the 24 m partition.
 if([320,331,542].includes(i+1)){
   const lining=i+1===320?12.020:12.313
   assert(faces.every(x=>Math.abs(x-lining+.008)<.001))
 }
 // In R36-144 extend the test to the walkable point beside the shifted stand.
 const inside=i+1===1063?12.1:faces[0]-.04
 if(i+1===1063)assert(clear(inside,-s,band))
 for(const u of [-.5,0,.5])for(const v of [-.5,0,.5])for(const [a,b] of [[inside,outside],[outside,inside]]){
   const hits=trace(u,v,a,b)
   const names=hits.map(r=>r.object.userData.name)
   assert(names.includes('shell.Lights.glass')&&hits.every(r=>r.object.material.transparent),[i+1,s,u,v,names])
   probes++
 }
}
assert.equal(ids.size,139)
console.log(ids.size,'D/E lined openings,',probes,'two-way aperture probes')

// Compare every shifted basin to all the E starboard marks, including the
// deferred ones. The station clearance reserves room for both case and lip.
for(const id of [144,145,146,148,152,153,154,155,156,158,159]){
 const [a,b,l,r]=csv('rooms36').find(row=>row[0]==='R36-'+id).slice(4,8).map(Number)
 const fits=nav.fittings63.filter(([level,x,s,,,kind])=>level==='E'&&x>l&&x<r&&s>a&&s<b&&kind==='wash')
 assert.equal(fits.length,1,id)
 const [[,x,s]]=fits
 assert(Math.abs(x-(r-.31))<.001&&s>a+1.014&&s<b-1.014,id)
 for(const [band,side,S,,,,,,name] of rows){
   if(band==='E'&&side==='starboard'&&name==='shell.Lights.glass')assert(Math.abs(s-S)>=.56-1e-6,[id,s,S])
 }
}
