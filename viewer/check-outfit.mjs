import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3} from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {nav,clear,q,floor} from './walk.js'

const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
const meshes=new Map(scene.children.map(o=>[o.userData.name,o]))
const count=re=>[...meshes.keys()].filter(k=>re.test(k)).length
assert.equal(count(/^shell\.Davit\..*\.chalk$/),32)
assert.equal(count(/^shell\.Funnel\..*\.buff$/),4)
assert.equal(count(/^shell\.Boat\..*\.chalk$/),20)
assert.equal(new Set(nav.boats.map(([n])=>n)).size,20)
for(const [id,x,s] of nav.boats){
 const key=typeof id==='string'?id:String(id).padStart(2,'0')
 const obj=meshes.get('shell.Boat.'+key+'.chalk')
 assert(obj,key)
 const box=new Box3().setFromObject(obj,true)
 const size=box.getSize(new Vector3())
 const center=box.getCenter(new Vector3())
 const folded=typeof id==='string'
 const [l,b]=folded?[329,96]:id<=2?[302,id===1?86:85]:[360,109]
 assert(Math.abs(size.x-b*.0254)<.001&&Math.abs(size.z-l*.0254)<.001,key)
 assert(Math.hypot(center.x-x,center.z-s)<.001,key)
 assert.equal(x>0,folded?['A','C'].includes(id):id%2===1)
 if(!folded){
   // Test actual depth at the middle station, excluding the raised ends.
   const z=[]
   obj.traverse(o=>{
     if(!o.isMesh)return
     const v=o.geometry.attributes.position
     for(let i=0;i<v.count;i++){
       const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
       if(Math.abs(p.z-s)<.001)z.push(p.y)
     }
   })
   assert(Math.abs(Math.max(...z)-Math.min(...z)-(id<=2?36:48)*.0254)<.001,key)
 }
}
for(const x of [-1,1]){
 assert(!clear(x*1.31,26.6,'W'))
 assert(!clear(x*1.4,21.4,'W'))
}
assert(!clear(0,34,'W'))
console.log('Checked 20 hulls, 32 davits, four funnels and forecastle collision limits')

function bounds(name){
 const mesh=meshes.get('shell.'+name)
 assert(mesh,name)
 return new Box3().setFromObject(mesh,true)
}
const [crane,reach,post,head]=q.anchorCrane
const jib=bounds('AnchorCrane.iron')
assert(head>post&&Math.abs(jib.max.y-floor(0,crane)-head)<.18)
assert(Math.abs(jib.max.z+crane-reach)<.22)
// Probe below the low section of the jib at the revised working radius.
const lowJib=crane-reach*(1.91-.34)/(head-.34)
assert(!clear(0,lowJib)&&clear(-.65,lowJib)&&clear(-.65,30.85))
assert(!clear(0,crane-reach))
const bower=bounds('Bower.iron')
assert(bower.max.x>3&&Math.abs(bower.max.x+bower.min.x)<.002)
// GLB axes are athwartships, height, station. Check both trucks and
// both feet independently so a single correct mast cannot mask the other.
function vertices(name){
 const points=[]
 meshes.get('shell.'+name).traverse(o=>{
   if(!o.isMesh)return
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++)points.push(new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld))
 })
 return points
}
const spars=vertices('Spar.buff')
for(const [s,h] of [[q.foremast,0],[q.mainmast,-3.9]]){
 for(const height of [h,q.masthead]){
   const ring=spars.filter(p=>Math.abs(p.y-height)<.001&&Math.abs(p.z-s)<10)
   assert(ring.length>=24)
   const centre=new Box3().setFromPoints(ring).getCenter(new Vector3())
   assert(Math.abs(centre.z-s-height*q.mastRake)<.001)
 }
}
const beds=vertices('SteamWinch.iron').filter(p=>p.z>-5)
assert(beds.length>0)
const forward=Math.min(...beds.map(p=>p.z))
const collar=vertices('ForeRig.iron').filter(p=>p.y<.6&&p.z<q.foremast+.8)
assert(collar.length>0&&forward-Math.max(...collar.map(p=>p.z))>.1)
assert(Math.abs(bounds('ForeRig.buff').min.y-q.derrickHeel)<.04)
assert(!clear(0,-q.foremast,'W')&&clear(0,3.65,'W'))
for(const level of ['A','B'])assert(!clear(0,-q.mainmast,level))
for(const side of [-1,1]){
 const lamp=vertices('Signal.glass').filter(p=>side*p.x>12)
 assert(lamp.length>0)
 assert(Math.abs(new Box3().setFromPoints(lamp).getCenter(new Vector3()).z-q.wingCab)<.001)
}
assert(Math.abs(bounds('ForeRig.chalk').min.y-q.water-90*.3048+.08)<.001)
assert(Math.abs(bounds('Docking.deck').min.z-216.615)<.25)
for(const sign of [-1,1]){
 assert(!clear(sign*1.81,-217,'D'))
 assert(!clear(sign*5.12,-213.04,'P'))
 assert(!clear(sign*2.22,11.81))
}
assert(!clear(-4.29,-78.22,'R'))
assert(clear(-5.66,-78.22,'R'))
const lights=meshes.get('shell.EngineLight.glass')
const panes=new Set()
lights.traverse(o=>{
 if(!o.isMesh)return
 const v=o.geometry.attributes.position
 for(let i=0;i<v.count;i++){
   const p=new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld)
   panes.add([Math.round(p.x),Math.round((p.z-120.36)/1.15-.5)].join('/'))
 }
})
assert.equal(panes.size,32)
console.log('Checked jib, both anchors, mast heights, docking station, roof clearance and 32 engine-room lights')
