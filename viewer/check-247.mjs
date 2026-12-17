import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {glaze219} from '../viewer/glass219.js'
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
   glaze219(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   objects.push(o)
 })
}
import marks from '../exterior/ports247.json' with {type:'json'}
import survey from '../exterior/ports244.json' with {type:'json'}
import q from '../exterior/controls.json' with {type:'json'}
assert.deepEqual(survey.filter(r=>r[2]<q.water).map(r=>r.slice(0,3)),[[-1,91.5,-13.946],[1,91.5,-13.946],[-1,140.35,-14.267]])
const windows=csv('windows28')
let count=0
for(const [k,s,z,d,band,status,face] of marks){
 const rows=windows.filter(([b,side,S,x,Z,,,,m])=>m==='shell.Lights.glass'&&k===Math.sign(x)&&+S===s&&+Z===z&&b===band)
 assert.equal(rows.length,1)
 const outer=Math.abs(rows[0][3])+.36
 const inner=face?face-.045:outer-.84
 for(const u of [-.2,0,.2])for(const v of [-.2,0,.2])for(const dir of [-1,1]){
   const ray=new Raycaster(new Vector3((dir>0?inner:outer)*k,z+d*v,s+d*u),new Vector3(k*dir,0,0),0,outer-inner)
   const hits=ray.intersectObjects(objects,false)
   const names=hits.map(r=>r.object.userData.name||r.object.parent.userData.name)
   assert(names.includes('shell.Lights.glass')&&hits.every(r=>r.object.material.transparent),[s,k,u,v,names])
   count++
 }
}
assert.equal(count,71*18)
console.log(count,'two-way upper plate and stern aperture checks')
// Keep the standing sightline centered through the long stern reveal.
import {floor,shortcuts,views} from './walk.js'
const [,x,y,yaw,pitch,level]=views[shortcuts.indexOf('PORT247')]
const eye=new Vector3(x,floor(x,y,level)+1.65,-y)
const sight=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw)).normalize()
const hits=new Raycaster(eye,sight,0,7).intersectObjects(objects,false)
assert(hits.some(r=>r.object.userData.name==='shell.Lights.glass')&&hits.every(r=>r.object.material.transparent))
