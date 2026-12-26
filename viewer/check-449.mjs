// Test the whole stepped E watch bank from the actual lining to the sea.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {glaze219} from './glass219.js'
import {clear,floor,p} from './walk.js'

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
   if(max.y< -9||min.y> -5||max.z< -26||min.z> -9) return
   glaze219(m)
   m.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g,{indirect:true})
   m.raycast=acceleratedRaycast
   objects.push(m)
 })
}
const cast=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(objects,false)
const name=hit=>hit.object.userData.name||hit.object.parent.userData.name
const table=['id,side,station_m,atlas,room,prior_state,lining_x,glass_x,eye_x,eye_station,aim_aft_mm,aim_up_mm,seated_x,seated_up_mm']
let views=0,rays=0,edges=0,relieved=0
// Paired IDs, station port/starboard, lining, standing offset, eye station
// shift, aim aft and upward in mm (last two columns port/starboard).
for(const [port,stbd,S,T,face,u,ds,aft,P,Q=P] of [
 [15,16,-24.70,-24.70,3.163,.99,0,0,20],
 [19,20,-23.45,-23.45,3.163,0,0,0,20],
 [27,28,-22.10,-22.05,3.163,0,0,0,20],
 [37,38,-20,-20,4.073,2.40,0,0,40],
 [43,44,-18.65,-18.65,4.073,2.40,0,0,40],
 [59,60,-16.60,-16.60,4.073,2.40,-.11,40,40,60],
 [63,71,-14.55,-14.50,5.753,3.95,0,0,20],
 [81,86,-12.35,-12.35,5.753,4.25,0,0,40],
 [90,96,-10.85,-10.80,5.753,4,0,0,40],
 [100,101,-9.30,-9.30,5.753,3.95,-.08,40,20]
])for(const [k,id,s,up] of [[-1,port,S,P],[1,stbd,T,Q]]){
 const [deck,side,station,X,Z,,,d,mesh]=panes[id-1]
 const [,,,,,atlas,,,,review]=ports.find(row=>+row[0]===id)
 const forward=s< -21.65,wash=s> -11.73
 const owner=forward?'E002':wash?k<0?'E118':'E119':k<0?'E003':'E004'
 const room=forward?294:wash?k<0?332:333:k<0?292:293
 assert.deepEqual([deck,side,+station,+d,mesh,atlas,review],['E',k<0?'port':'starboard',s,.25,'shell.Lights.glass',owner,'Recessed through port'],id)
 const old=previous.find(row=>+row[0]===id)
 if(old)relieved++
 else if(!forward)assert(k*X-(face+.074)>2.25,id)
 const point=(x,t=0,v=0)=>new Vector3(x*k,+Z+v,s+t)
 const check=(a,b)=>{
   const hits=cast(a,b)
   assert(hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent),[id,a.toArray(),hits.map(name)])
   rays++
 }
 for(let i=0;i<=36;i++){
   const c=Math.cos(i*Math.PI/18),v=Math.sin(i*Math.PI/18),radius=i===36?0:.070
   const at=(x,r=radius)=>point(x,r*c,r*v)
   const a=at(face-.04),b=at(k*X+.12)
   check(a,b);check(b,a)
   if(i===36)continue
   // Confirm a fixed lip and a real wall around it, including new lining.
   const rim=cast(at(face-.04,.103),at(face+.003,.103))
   assert(rim.some(h=>name(h).endsWith('.Port244.E.buff')&&Math.abs(k*h.point.x-face+.008)<.001),[id,i,'rim'])
   const wall=cast(at(face-.04,.125),at(face+.105,.125)).filter(h=>name(h)==='shell.chalk')
   for(const x of [face,face+.074])assert(wall.some(h=>Math.abs(k*h.point.x-x)<.001),[id,i,x,'wall'])
   edges++
 }
 const sight=(x,height,aim)=>{
   assert(clear(x,-s-ds,'E'),[id,'walk',x,s+ds])
   const eye=new Vector3(x,floor(x,-s-ds,'E')+height,s+ds)
   check(eye,point(k*X,aft/1000,aim/1000).lerp(eye,-.04))
   views++
 }
 sight(k*u,p.standing,up)
 if(id===19||id===20)sight(-k*2.6,p.seated,70)
 table.push([id,side,s.toFixed(2),atlas,'R36-'+room,old?'433 flag':forward?'new lining':'beyond survey',k*face,X,k*u,(s+ds).toFixed(2),aft,up,...(port===19?[-k*2.6,70]:['',''])].join(','))
}
assert.deepEqual([views,rays,edges,relieved],[22,1502,720,11])
const file='docs/spaces/sightlines449.csv',data=table.join('\n')+'\n'
if(process.argv.includes('--write449'))writeFileSync(file,data)
assert.equal(readFileSync(file,'utf8'),data)
console.log('20 E trimmer lights,',rays-views,'two-way rays,',edges,'rim and lining checks,',views,'views,',relieved,'old flags closed')
