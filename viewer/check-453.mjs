// Test the whole stepped F watch bank from the actual lining to the sea.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {glaze219} from './glass219.js'
import {clear,floor,p,nav,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const panes=csv('windows28'),ports=csv('ports237'),previous=csv('lining433')
const objects=[]
for(const pack of ['shell','bow','fine-bow']){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const g=m.geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox.clone().applyMatrix4(m.matrixWorld)
   if(max.y< -11.6||min.y> -5||max.z< -26||min.z> -9) return
   glaze219(m)
   m.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g,{indirect:true})
   m.raycast=acceleratedRaycast
   objects.push(m)
 })
}
const cast=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(objects,false)
const name=hit=>hit.object.userData.name||hit.object.parent.userData.name
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(doors.blocks)
const nearby=doors.leaves.filter(d=>d.level==='f'&&d.s< -9&&d.s> -12)
assert.equal(nearby.length,4)
const table=['id,side,station_m,atlas,room,prior_state,diameter_mm,lining_x,glass_x,eye,eye_x,eye_station,aim_aft_mm,aim_up_mm']
let seated=0,open=0,rays=0,edges=0,relieved=0
// Each entry is a measured mark, including the two larger, lower lights.
// Eye x relative to that side. Aim offsets relative to glass, in mm.
for(const [id,k,s,D,u,up,ds=0,aft=0] of [
 [32,-1,-20.70,230,1.2,-10],[35,1,-20.70,230,1.2,-10],
 [46,-1,-18.65,220,1.3,-10],[49,1,-18.65,230,1.3,-10],
 [54,-1,-16.60,230,3.1,-40],[57,1,-16.60,230,3.1,-40],
 [64,-1,-14.55,220,3.35,-60],[70,1,-14.50,230,3.35,-60],
 [73,1,-13.85,230,3.35,-60],
 [75,-1,-13.15,360,3.30,50],[76,1,-13.10,350,3.30,50],
 [82,-1,-12.35,230,3.35,-60],[85,1,-12.35,230,3.35,-60],
 [91,-1,-10.85,230,3.7,-70],[94,1,-10.85,230,3.7,-70],
 [99,1,-10.05,230,3.35,-60],[103,-1,-9.30,230,2.8,-57,-.09,45]
]){
 const [deck,side,station,X,Z,,,d,mesh]=panes[id-1]
 const [,,,,,atlas,,,,review]=ports.find(row=>+row[0]===id)
 const forward=s< -16.27,wc=s> -11.73,face=forward?3.843:4.633
 const owner=wc?k<0?'F087':'F088':forward||k<0?'F002':'F086'
 const room=wc?k<0?335:336:forward||k<0?295:334
 assert.deepEqual([deck,side,+station,+d,mesh,atlas,review],['F',k<0?'port':'starboard',s,D/1000,'shell.Lights.glass',owner,'Recessed through port'],id)
 const old=previous.find(row=>+row[0]===id)
 if(old){
   assert.deepEqual([old[6],old[11]],[(k*(face+.074)).toFixed(3),forward?'R36-295':''],id)
   relieved++
 }else assert(k*X-(face+.074)>2.25,id)
 const point=(x,t=0,v=0)=>new Vector3(x*k,+Z+v,s+t)
 const check=(a,b)=>{
   const hits=cast(a,b)
   assert(hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent),[id,a.toArray(),hits.map(name)])
   rays++
 }
 const r=.383*d
 for(let i=0;i<=36;i++){
   const c=Math.cos(i*Math.PI/18),v=Math.sin(i*Math.PI/18)
   const at=(x,f=i===36?0:.73)=>point(x,r*f*c,r*f*v)
   const a=at(face-.04),b=at(k*X+.12)
   check(a,b);check(b,a)
   if(i===36)continue
   const rim=cast(at(face-.04,1.07),at(face+.003,1.07))
   assert(rim.some(h=>name(h).endsWith('.Port244.F.buff')&&Math.abs(k*h.point.x-face+.008)<.001),[id,i,'rim'])
   const wall=cast(at(face-.04,1.24),at(face+.105,1.24)).filter(h=>name(h)==='shell.chalk')
   for(const x of [face,face+.074])assert(wall.some(h=>Math.abs(k*h.point.x-x)<.001),[id,i,x,'wall'])
   edges++
 }
 const low=id===75||id===76,eyeX=k*u,t=s+ds
 if(low)seated++
 const eye=new Vector3(eyeX,floor(eyeX,-t,'f')+(low?p.seated:p.standing),t)
 assert(clear(eyeX,-t,'f'),[id,'closed',eyeX,t])
 check(eye,point(k*X,aft/1000,up/1000).lerp(eye,-.04))
 // With the leaf swung open, there must still be room to stand or sit.
 for(const door of nearby){
   assert(doors.set(door,true));doors.advance(1)
   assert(clear(eyeX,-t,'f'),[id,'open',door.label,eyeX,t])
   assert(doors.set(door,false));doors.advance(1)
   open++
 }
 table.push([id,side,s.toFixed(2),atlas,'R36-'+room,old?forward?'433 matched':'433 unmatched':'beyond survey',D,k*face,X,low?'seated':'standing',eyeX,t.toFixed(2),aft,up].join(','))
}
assert.deepEqual([seated,open,rays,edges,relieved],[2,68,1275,612,11])
const file='docs/spaces/sightlines453.csv',data=table.join('\n')+'\n'
if(process.argv.includes('--write453'))writeFileSync(file,data)
assert.equal(readFileSync(file,'utf8'),data)
console.log('17 F lights,',rays-17,'two-way rays,',edges,'rim and lining checks, 15 standing and 2 seated views,',relieved,'old flags closed')
