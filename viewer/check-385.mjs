// Probe static geometry in ship coordinates. No changes to the walk graph.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,floor,clear} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const meshes=[]
const {flat,z}=nav.aux372
const bounds=new Box3(new Vector3(-9,-22,111),new Vector3(9,0,221))
for(const part of ['shell','amidships','fine-amidships','after','fine-after','stern','fine-stern']){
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
function column(x,s){
 const r=up(x,s,bottom+.08,z+1.98)
 for(const y of [cap,cap+.11])assert(r.some(([id,h])=>id==='after.PlantFrames.chalk'&&Math.abs(h-y)<.001))
 return r.filter(([id,h])=>!(id==='after.PlantFrames.chalk'&&Math.min(Math.abs(h-cap),Math.abs(h-cap-.11))<.001))
}

// An offset ladder trial. Test the full vertical envelope at each footprint,
// then the two transfers at assumed heights. Do not synthesize support.
const E=floor(0,-142.05,'E'),mid=(bottom+E)/2,beam=q.plant.limits[1]+9*.3048-.09
const route=nav.plantWalks.find(path=>path.some(([x,s])=>x===1.2192&&s===142.6))
assert(route)
const door=route.findIndex(([x,s])=>x===1.2192&&s===142.6)
assert(route[door-1][1]<141.65&&route[door-1][0]===1.2192)
assert(beam-142.45>1.25)
assert(Math.abs(beam-143.7-.0016)<.0001)
assert(Math.abs(flat[0]-143.5-.56)<.0001)
let columns=0
for(const [x,s] of [[-1,142.05],[1,142.05],[0,142.05],[0,143.10]]){
 for(let i=-7;i<=7;i++)for(let j=-8;j<=8;j++){
   const a=x+i*.05,b=s+j*.05
   assert(clear(a,-b,'ER'))
   assert(up(a,b,bottom-.02,bottom+.02).some(([id])=>id==='after.PlantPlatforms.port'))
   assert.deepEqual(column(a,b),[])
   columns++
 }
 // The starboard trial spans the existing way from the engine-room door.
 assert.equal(Math.abs(x-route[door][0])<.35,x===1)
}
let missing=0
function transfer(a,b,start,end,h){
 for(let x=a;x<=b+.001;x+=.05)for(let s=start;s<=end+.001;s+=.05){
   assert.deepEqual(up(x,s,h-.02,h+1.98),[])
   missing++
 }
}
transfer(-1.35,.35,141.65,142.45,mid)
transfer(-.35,.35,141.65,143.50,E)
transfer(-.35,.35,143.50,144.05,z)
for(let i=-7;i<=7;i++)assert(up(.05*i,144.08,z-.02,z+.01)
 .some(([id])=>id==='after.AuxFlat372.deck'))
// Can either modeled casing side discharge onto E Deck in this interval?
let walls=0
for(let i=0;i<=55;i++)for(const sign of [-1,1])for(const height of [.25,1.15,1.65]){
 const s=141.25+i*.1
 const r=new Raycaster(new Vector3(0,floor(3.32,-s,'E')+height,s),new Vector3(sign,0,0),0,3.4)
 assert(r.intersectObjects(meshes,false).some(t=>(t.object.userData.name||t.object.name)==='shell.chalk'&&Math.abs(t.distance-3.283)<.001),[s,sign,height])
 walls++
}
assert.deepEqual([columns,missing,walls],[1020,1345,336])
// Search a 4 m square around the service proposals. At the stern test
// inside D059 on a 100 mm grid and the transverse return at its front.
let plated=0,unsupported=0
assert.deepEqual(link(183).points[1],link(184).points[0])
for(const id of [183,190]){
 const [,s,x]=link(id).points.find(([d])=>d==='D')
 for(let i=-20;i<=20;i++)for(let j=-20;j<=20;j++){
   const a=x+i*.1,b=s+j*.1,y=floor(a,-b,'d')
   assert(up(a,b,y-.15,y+.15).some(([n])=>n==='shell.deck'))
   plated++
 }
}
const stern=atlas.spaces.find(a=>a.id==='D059')
assert.deepEqual(stern.box,[216.02,220,-1.08,1.08])
for(let i=-9;i<=9;i++){
 const x=.1*i
 for(let j=-18;j<=18;j++){
   const s=218+.1*j,y=floor(x,-s,'V')
   assert(!up(x,s,y-.15,y+.15).some(([n])=>n==='shell.deck'))
   assert(!clear(x,-s,'V'))
   unsupported++
 }
 for(const h of [.25,1.15,1.65]){
   const r=new Raycaster(new Vector3(x,floor(x,-216.02,'V')+h,215.85),new Vector3(0,0,1),0,.35)
   assert(r.intersectObjects(meshes,false).some(t=>(t.object.userData.name||t.object.name)==='shell.chalk'),[x,h])
 }
}
console.log(columns,'ladder columns,',missing,'unsupported transfer probes,',walls,'E side rays,',plated,'service slab samples,',unsupported,'unsupported D059 samples and 57 return rays')
