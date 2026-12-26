// The physical line of sight and the inferred owner are separate checks.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {glaze219} from './glass219.js'
import {clear,floor,p} from './walk.js'
const csv=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(x=>x.split(','))
const rows=csv('windows28'),owners=csv('ports237'),series=csv('registration424')
const objects=[]
for(const pack of ['shell','well','fine-well','bridge-deck-lower']){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const g=m.geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox.clone().applyMatrix4(m.matrixWorld)
   if(max.x<10||max.y< -9||min.y> -6||max.z<15||min.z>34)return
   glaze219(m)
   m.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g,{indirect:true})
   m.raycast=acceleratedRaycast
   objects.push(m)
 })
}
const cast=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(objects,false)
const output=['light,station_m,model_envelope,interpretation,lining_x_m,standing_x_m,seated_x_m,seated_aim_above_center_m,seated_clear,standing_clear']
let rays=0
for(const [i,[id,s,room,x,which]] of [
 [254,16.25,'E092',10.915,'unassigned'],[257,18.05,'E092',10.535,'E-2'],
 [285,19.90,'E090',11.30,'first passage'],[296,21.70,'E094',10.90,'E-4'],
 [320,23.55,'E093',11.60,'E-3'],[331,24.45,'E095',11.60,'E-5'],
 [345,26.30,'E096',11.10,'E-6'],[350,28.10,'E042',11.50,'second passage'],
 [370,29.95,'E098',11.10,'E-8'],[390,31.75,'E097',11.60,'E-7'],
 [401,32.70,'E100',9.39,'E-9']
].entries()){
 const [band,side,S,X,Z,,,diam,mesh]=rows[id-1]
 assert.deepEqual([band,side,+S,mesh],['E','starboard',s,'shell.Lights.glass'])
 if(i)assert.equal(+series[i-1][4],s)
 assert.equal(owners.find(r=>+r[0]===id)[5],room,id)
 const face=i<3?11.68:i<5?12.02:12.313
 const point=(u,t=0,h=0)=>new Vector3(u,+Z+h,s+t)
 const check=(a,b)=>{
   const hits=cast(a,b)
   assert(hits.some(h=>h.object.userData.name===mesh)&&hits.every(h=>h.object.material.transparent),[id,a.toArray(),hits.map(h=>h.object.userData.name)])
   rays++
 }
 // The seated eye must stand back from a deep sleeve. At three
 // outer berths it sees the upper part of the pane above the sill.
 const seated=[10.915,10.535,9.90,10.78,9.39,9.39,10.80,9.65,10.70,9.39,9.39][i]
 const aim=({254:.070,390:.065,401:.070,296:.090,345:.090,370:.120})[id]??0
 for(const [h,u,dz] of [[p.seated,seated,aim],[p.standing,x,0]]){
   assert(clear(u,-s,'E'),id)
   const eye=new Vector3(u,floor(u,-s,'E')+h,s)
   check(eye,point(+X,0,dz).lerp(eye,-.12))
 }
 for(let j=0;j<24;j++){
   const angle=j*Math.PI/12,r=+diam*.383
   const offset=(u,k)=>point(u,k*r*Math.cos(angle),k*r*Math.sin(angle))
   const a=offset(face-.025,.70),b=offset(+X+.14,.70)
   check(a,b);check(b,a)
   const lip=u=>offset(u,i<3?1.14+.028/r:1.07)
   const rim=cast(lip(face-.025),lip(face+.01))
   assert(rim.some(h=>Math.abs(h.point.x-face+(i<3?.014:.008))<.002),[id,j,'rim',rim.map(h=>h.point.x)])
 }
 output.push([id,s.toFixed(2),room,which,face.toFixed(3),x.toFixed(3),seated.toFixed(3),aim.toFixed(3),'yes','yes'].join(','))
}
const file='docs/spaces/sightlines430.csv',result=output.join('\n')+'\n'
if(process.argv.includes('--write430'))writeFileSync(file,result)
assert.equal(readFileSync(file,'utf8'),result)
console.log('430 ·',rays,'transparent paths, 264 rim probes, 11 envelope checks')
