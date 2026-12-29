// Probe static geometry in ship coordinates. No changes to the walk graph.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,floor,clear} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const meshes=[]
const {sets,z}=nav.aux372
const bounds=new Box3(new Vector3(-7,-22,113),new Vector3(7,0,218))
for(const part of ['shell','after','fine-after','after-deck-hold','after-deck-lower','after-deck-service','after-deck-main','after-deck-upper','after-deck-cabins','stern','fine-stern']){
 const file=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
function up(x,s,a,b){
 return new Raycaster(new Vector3(x,a,s),new Vector3(0,1,0),0,b-a)
   .intersectObjects(meshes,false).map(r=>[r.object.userData.name||r.object.name,r.point.y])
}
const cap=q.keel+13.55
const bottom=q.levels.ER
const link=n=>atlas.links.find(l=>l.id==='X'+n)
const aperture565=(x,s)=>x> -1.46&&x< -.38&&s>142.76&&s<143.64
function column(x,s){
 const r=up(x,s,bottom+.08,z+1.98)
 for(const y of [cap,cap+.11])assert.equal(r.some(([id,h])=>id==='after.PlantFrames.chalk'&&Math.abs(h-y)<.001),!aperture565(x,s))
 return r.filter(([id,h])=>!(id==='after.PlantFrames.chalk'&&Math.min(Math.abs(h-cap),Math.abs(h-cap-.11))<.001))
}
let change=0,beam=0,blocked=0
for(let i=-14;i<=14;i++)for(let j=0;j<14;j++){
 const x=.2*i,s=141.25+.2*j
 const r=column(x,s)
 if(r.some(([id])=>id.startsWith('after.Change68.')))change++
 if(r.some(([id])=>id==='after.PlantFrames.port'))beam++
 // Preserve the old lower machinery test separately from the E landing.
 if(r.some(([id,h])=>!id.includes('.Rise565.')&&h<cap))blocked++
}
assert.deepEqual({change,beam,blocked},{change:142,beam:29,blocked:157})
// Test a 700 by 800 mm vertical envelope, then the first transverse beam aft of L.
const firstBeam=q.plant.limits[1]+9*.3048
for(let i=-7;i<=7;i++){
 const x=i*.05
 for(let j=-8;j<=8;j++){
   const s=143.3+j*.05
   assert.deepEqual(column(x,s),[])
   assert(clear(x,-s,'ER'))
   assert(up(x,s,bottom-.02,bottom+.02).some(([id])=>id==='after.PlantPlatforms.port'))
 }
 assert(column(x,firstBeam).some(([id,h])=>id==='after.PlantFrames.port'&&Math.abs(h-q.keel-13.28)<.001))
}
// Test structural support at the shaft and the offset upper landing.
const [,lo,hi,X,S,U]=nav.lifts52.find(l=>l[0]==='Afterpeak E')
for(const [x,open] of [[X,true],[U,false]]){
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const u=x+i*.1,s=S+j*.1
   const deck=(key)=>{
     const h=floor(u,-s,key)
     return up(u,s,h-.12,h+.03).some(([id])=>id==='shell.deck')
   }
   assert(deck(lo))
   assert.equal(deck('V'),false)
   assert.equal(deck(hi),!open)
 }
}
for(const id of [183,184,190,202,203,1066]){
 const [,s,x]=link(id).points.find(([k])=>k==='D')
 const h=floor(x,-s,id>=202?'V':'d')
 const r=up(x,s,-12,-3)
 assert.equal(r.some(([k,y])=>k==='shell.deck'&&Math.abs(y-h)<.02),id<202)
 if(id===1066)assert(r.some(([k,y])=>k==='shell.chalk'&&Math.abs(y-h)<.02))
}
let checks=0
function fit(id,x,s,h){
 assert(up(x,s,h-.002,h+.002).some(([n])=>n==='after.'+id),[id,x,s,h])
 checks++
}
for(const [x,s] of sets){
 const sign=Math.sign(x)
 fit('AuxSet372.port',x+sign*.475,s-.755,z+.828)
 for(const u of [-.84,-.67]){
   fit('AuxSet372.iron',x+sign*.756,s+u+.036,z+.066)
   fit('AuxSet372.buff',x+sign*.58,s+u,z+.715)
 }
 for(const [i,bore] of nav.aux372.bores.entries()){
   const off=.18+.57*i
   for(let k=0;k<8;k++){
     const a=(k+.5)*Math.PI/4,r=bore/2+.049
     fit('AuxSet372.iron',x+r*Math.sin(a),s+off+r*Math.cos(a),z+1.537)
   }
   for(let k=0;k<6;k++){
     const a=k*Math.PI/3
     fit('AuxSet372.buff',x+.39,s+off+.132*Math.cos(a),z+.66+.132*Math.sin(a)+.012)
   }
 }
}
for(const sign of [-1,1])for(const y of [-1.67,1.67]){
 const s=q.plant.turbine-y
 for(const x of [3.066,3.13])fit('Eduction381.iron',sign*x,s,q.keel+8.035)
 for(const edge of [-1,1]){
   for(let k=-2;k<=2;k++)fit('Eduction381.buff',sign*3.17,s+edge*.761,q.keel+7.18+.31*k+.0224)
   const h=q.keel+9.005
   assert(up(sign*3.49,s+edge*.27,h+.03,h+.18).some(([n])=>n==='after.Eduction381.iron'))
 }
}
console.log(checks,'machinery checks, 406 casing columns, 255 trial columns, 15 beam contacts, 98 shaft sections and 6 service marks')
