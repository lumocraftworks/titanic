// After peak. Preserve X288 and X289 as review points.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,views,shortcuts,floor,clear,ladder,escapeAt,nav} from './walk.js'
const meshes=[]
const bounds=new Box3(new Vector3(-6,-25,210),new Vector3(6,0,224))
for(const part of ['shell','after','fine-after','after-deck-hold','after-deck-lower','after-deck-service','after-deck-main','after-deck-upper','after-deck-cabins','stern','fine-stern','stern-deck-cabins','stern-deck-hold','stern-deck-lower','stern-deck-main']){
 const f=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const ray=(x,h,t,X,Y,T,max)=>new Raycaster(new Vector3(x,h,t),new Vector3(X,Y,T),0,max).intersectObjects(meshes,false)
const id=o=>o.object.userData.name||o.object.name
const P=211.4572
const hull=o=>id(o).startsWith('Hull_stations')
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
near(P,atlas.bulkheads.P)
near(P-atlas.bulkheads.O,57*.3048)
// Local registrations from the independently cropped plans in study 561.
const at=(p,o,x)=>P+(p-x)*(P-atlas.bulkheads.O)/(o-p)
near(at(609,1320,434),215.73,.01)
near(at(603,1283,454),215.26,.01)
near(at(582,1256,375),at(744,1589,474),.25)
assert(at(582,1256,184)>221&&at(744,1589,227)>221)
for(const code of ['X288','X289']){
 const link=atlas.links.find(o=>o.id===code)
 assert.equal(link.kind,'review')
 assert.deepEqual(link.spaces,code==='X288'?['Orlop027','Hold022']:['G068','Orlop027'])
 assert(link.points.every(([,s,x])=>s===213&&x===0))
}
const [lower,upper]=['Hold022','Orlop027'].map(i=>atlas.spaces.find(r=>r.id===i))
assert.deepEqual(upper.box,lower.box)
assert.equal(upper.name,lower.name)
const [,a,b,left,right]=nav.areas.find(([k,a])=>k==='i'&&a>P)
near(left,-right)
const roof=s=>floor(right,-s,'i')-.085
const deck='shell.Peak340.deck',plate='shell.Peak340.chalk'
const flat=(x,s)=>ray(x,roof(s)-.017,s,0,1,0,.034).filter(o=>[deck,'shell.deck'].includes(id(o)))
const mark={x:0,y:-213,level:'i'}
assert(clear(mark.x,mark.y,'i')&&!ladder(mark)&&!escapeAt(mark))
let existing=0,added=0,rims=0,interfaces=0
for(const sign of [-1,1]){
 for(let i=0;i<460;i++){
   const s=P+.013+i*.020,g=roof(s)
   const hullEdge=ray(6*sign,g,s,-sign,0,0,6).find(hull)
   assert(hullEdge)
   const end=Math.abs(hullEdge.point.x)
   for(const x of [end-.004,end*.80,end*.45,.002]){
     const hits=flat(x*sign,s)
     const landing=x<right&&s>a&&s<b
     assert(hits.length,[x*sign,s,g,end])
     assert(hits.every(o=>id(o)===(landing?'shell.deck':deck)))
     near(hits[0].point.y,g)
     if(landing)existing++
     else added++
   }
   assert(!flat(sign*(end+.002),s).length)
   rims++
 }
 for(const s of [a-.002,a+.002,b-.002,b+.002,213]){
   for(const x of [.12,right-.002,right+.002]){
     assert(flat(x*sign,s).length,[x,s])
     interfaces++
   }
 }
 for(const s of [P-.05,P+.05]){
   const below=q.levels.AftStore
   const through=(x,h)=>ray(sign*x,h,s-.012,0,0,1,.024).some(o=>id(o)===plate)
   for(let i=0;i<256;i++){
     const h=below+(roof(s)-below)*(i+.5)/256
     const end=Math.abs(ray(0,h,s,sign,0,0,5).find(hull).point.x)
     assert(through(end-.004,h)&&!through(end+.002,h)&&through(.014,h),[s,h,end])
     rims++
   }
   for(const h of [below-.002,below+.002,roof(s)-.002])assert(through(.23,h))
 }
}
for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
 const x=i*.06,s=213+j*.06
 assert(flat(x,s).some(o=>id(o)==='shell.deck'))
 assert(!ray(x,q.levels.AftStore-.07,s,0,1,0,.14).length)
}
// At the marker the shaft lies below a continuous tank region.
// Distinguish the outer fairing from the shaft itself.
const line=ray(.01,roof(213)-.03,213,0,-1,0,10)
const tube=line.find(o=>id(o)==='shell.red')
const shaft=line.find(o=>id(o)==='after.ShaftRun.iron')
assert(tube&&shaft&&tube.point.y<q.levels.AftStore-1&&shaft.point.y<tube.point.y)
assert(!nav.areas.some(([k,a,b])=>b>P&&['AftStore','ER'].includes(k)))
// Check the actual centre of the view seated and standing.
const [,startX,startY,yaw,pitch,level]=views[shortcuts.indexOf('PEAK561')]
assert.equal(level,'i')
assert(clear(startX,startY,level))
for(const eye of [1.15,1.65]){
 const hits=ray(startX,floor(startX,startY,level)+eye,-startY,
   Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch),6)
 assert(hits.length&&id(hits[0])==='shell.deck')
 const {x,z}=hits[0].point
 assert(Math.hypot(x,z-213)<.20)
}
console.log(existing,'landing and',added,'new flat samples,',rims,'rim tests,',interfaces,'joins, 121 inspection trials shut')
