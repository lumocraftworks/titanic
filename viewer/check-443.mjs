// Measure the vertical slice visible along each sightline, in the assembled scene.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {glaze219} from './glass219.js'
import {assets} from './sections.js'
import {clear,floor,p} from './walk.js'
const csv=file=>readFileSync(file,'utf8').trim().split('\n').slice(1).map(line=>line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/))
const path='docs/spaces/visibility444.csv'
const previous=csv('docs/spaces/visibility443.csv')

const panes=csv('docs/spaces/windows28.csv'),ports=csv('docs/spaces/ports237.csv')
const shell=[],local=[]
const chunks=readdirSync('dist/form').filter(f=>/^bridge-deck-.*\.glb$/.test(f)).map(f=>f.slice(0,-4))
for(const pack of [...assets,...chunks]){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const g=m.geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox.clone().applyMatrix4(m.matrixWorld)
   const inRoom=max.x>=7&&max.y>=-10&&min.y<=-6&&max.z>=15&&min.z<=49
   const survey=pack==='shell'&&min.y<=-.8&&max.y>=-14&&(min.x<=-2||max.x>=2)
   if(!inRoom&&!survey)return
   glaze219(m)
   m.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g,{indirect:true})
   m.raycast=acceleratedRaycast
   if(inRoom)local.push(m)
   if(survey&&!m.material.transparent)shell.push(m)
 })
}
const cast=(a,b,set=local)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(set,false)
const name=hit=>hit.object.userData.name||hit.object.parent.userData.name
const samples=csv('docs/spaces/sightlines430.csv').slice(0,-1).map(([id,s,atlas,label,,a,b])=>[id,s,atlas,label,a,b])
samples.push(...csv('docs/spaces/sightlines439.csv').map(([id,s,atlas,label,a,,b])=>[id,s,atlas,label,a,b]))
assert.equal(new Set(samples.map(r=>r[0])).size,20)
const table=['id,station_m,atlas,assigned_use,eye,eye_x,lowest_clear_mm,highest_clear_mm,clear_samples']
for(const [id,S,atlas,label,a,b] of samples){
 const [deck,side,station,X,Z,,,,mesh]=panes[id-1],s=+S
 assert.deepEqual([deck,side,+station,mesh],['E','starboard',s,'shell.Lights.glass'])
 assert.equal(ports.find(r=>r[0]===id)[5],atlas)
 for(const [eye,x] of [['standing',+a],['seated',+b]]){
   assert(clear(x,-s,'E'),[id,x])
   const from=new Vector3(x,floor(x,-s,'E')+p[eye],s)
   const visible=[]
   for(let mm=-150;mm<=150;mm++){
     const end=new Vector3(+X,+Z+mm/1000,s).lerp(from,-.08)
     const hits=cast(from,end)
     if(hits.every(h=>h.object.material.transparent)&&hits.some(h=>name(h)===mesh))visible.push(mm)
   }
   if(eye==='standing')assert(visible.length,id)
   const old=previous[table.length-1]
   assert.deepEqual([id,atlas,label,eye],[old[0],old[2],old[3],old[4]])
   if(+old[5]===x)assert.deepEqual([visible[0]??'',visible.at(-1)??'',visible.length].map(String),old.slice(-3),[id,eye])
   table.push([id,s.toFixed(2),atlas,label,eye,x,visible[0],visible.at(-1),visible.length].join(','))
 }
}
const result=table.join('\n')+'\n'
if(process.argv.includes('--write444'))writeFileSync(path,result)
assert.equal(readFileSync(path,'utf8'),result)
console.log('443 · 12,040 pane samples at forty eye positions')
