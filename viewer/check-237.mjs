import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {glaze219} from './glass219.js'
import assert from 'node:assert/strict'
const csv=f=>readFileSync('docs/spaces/'+f+'.csv','utf8').trim().split('\n').slice(1).map(x=>x.split(','))
const rows=csv('windows28'),pairs=[]
for(const [id,,,,,,members,links] of csv('windows233')){
 if(links)for(const p of links.split(' '))pairs.push([p,id])
 if(members.includes(' ')&&rows[id-1][8]==='shell.Lights.glass')pairs.push([id,members.split(' ').find(x=>x!==id)])
}
const objects=[]
for(const f of ['shell','bow','well','bridge','amidships','after']){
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
assert.equal(new Set(pairs.map(([i])=>i)).size,187)
let count=0,clear=0
for(const [id,inner] of pairs){
 const [,,s,x,z,w,h,,mesh]=rows[id-1],a=+rows[inner-1][3],k=Math.sign(x)
 const seen=[0,0]
 for(const u of rows[inner-1][9]==="stacked pair"?[-.04,.04]:[-.21,.21])for(const v of [-.09,.09])for(const dir of [-1,1]){
  const ray=new Raycaster(new Vector3(dir>0?a-k*.09:+x+k*.09,+z+v*h,+s+u*w),new Vector3(dir*k,0,0),0,Math.abs(x-a)+.18)
  const hits=ray.intersectObjects(objects,false)
  const names=hits.map(r=>r.object.userData.name||r.object.parent.userData.name)
  assert(names.includes(mesh)&&names.includes(rows[inner-1][8]),[id,u,v,names])
  const opaque=hits.filter(r=>!r.object.material.transparent)
  assert(opaque.every(r=>r.object.userData.name?.endsWith('.SaloonLights.iron')),[id,u,v,names])
  if(!opaque.length){seen[dir>0?1:0]++;clear++}
  count++
 }
 assert(Math.min(...seen)>=2,[id,seen])
}
console.log(count,'two-way portlight probes,',clear,'clear of decorative leading')
