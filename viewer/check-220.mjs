import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,nav,p,shortcuts,views} from './walk.js'
import {mirrorPool,reflected220,surface220} from './mirror220.js'

const rows=nav.mirrors220
const count=family=>rows.filter(r=>r.family===family).length
assert.equal(new Set(rows.map(r=>r.center.join())).size,rows.length)
assert.equal(count('Washstand')+count('Racked washstand'),nav.washstands67.filter(r=>r[3]).length)
assert.equal(count('Tank washstand'),[...nav.fit370,...nav.fit374].filter(r=>r[1]==='BasinMirror').length+nav.wash496.length+nav.thirdWash59.length+nav.fittings63.filter(r=>r[5]==='wash').length)
assert.equal(count('B Deck side stand'),2)
assert.equal(count('E tandem washstand'),14)
for(const study of [441,442,444,446]){
 const mirrors=rows.filter(r=>r.owner==='bridge.E'+study+'Washstand.iron')
 const basins=nav['fit'+study].filter(r=>r[1]==='Washstand')
 assert.equal(mirrors.length,basins.length)
 for(const [name,,x,s,w,d] of basins)
   assert.equal(mirrors.filter(m=>Math.abs(m.center[0]-x)<w/2&&Math.abs(m.center[2]-s)<d/2).length,1,name)
}
assert.equal(count('Clipped dresser'),8)
assert.equal(count('Compact dresser'),4)
assert.equal(count('Bath dressing table'),1)

// Validate the front face on each original object before material merging.
const loader=new GLTFLoader(),ray=new T.Raycaster(),parts=new Map()
for(const region of new Set(rows.map(r=>r.owner.split('.')[0]))){
 const buf=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await loader.parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(o.isMesh&&rows.some(r=>o.userData.name===r.owner)){
     o.material.side=T.DoubleSide
     parts.set(o.userData.name,o)
   }
 })
}
const virtual=new T.PerspectiveCamera()
let hits=0
for(const row of rows){
 const m=surface220(row),obj=parts.get(m.owner)
 assert(obj,m.owner)
 // A 45° press stores two single-precision components of 1/√2.
 if(m.normal.x&&m.normal.z)assert(Math.abs(m.normal.length()-1)<2e-8,m.owner)
 else assert.equal(m.normal.length(),1)
 for(const u of [-.29,0,.29]){
   const face=m.center.clone().addScaledVector(m.right,m.width*u)
   face.y+=u*m.height
   ray.set(face.clone().addScaledVector(m.normal,.002),m.normal.clone().negate())
   const hit=ray.intersectObject(obj,false)[0]
   assert(hit&&Math.abs(hit.distance-.002)<.0001,m.owner+' '+hit?.distance)
   hits++
   const eye=m.center.clone().addScaledVector(m.normal,1.2).addScaledVector(m.right,u)
   eye.y+=.17
   assert(reflected220(virtual,m,eye))
   const projected=face.clone().project(virtual)
   assert(Math.abs(projected.x+2*u)<1e-5&&Math.abs(projected.y-2*u)<1e-5)
   assert(projected.z< -1)
   assert(face.addScaledVector(m.normal,.01).project(virtual).z> -1)
   assert(!reflected220(virtual,m,m.center.clone().sub(m.normal)))
 }
}

// Exercise moving eyes, stream eviction, budget and non-recursion.
const scene=new T.Scene(),camera=new T.PerspectiveCamera(61,1.5,.035,3500)
const group={userData:{plates220:new Set(parts.keys())}}
const manager={live:new Map([['test',group]])}
let draws=0,disposed=0
const renderer={shadowMap:{needsUpdate:true},getRenderTarget(){return null},setRenderTarget(){},
 render(){
   assert(scene.children.every(o=>!o.visible))
   draws++
 }}
const pool=mirrorPool(scene,rows,manager,renderer)
for(const key of ['BASIN214','BERTH59']){
 const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf(key)]
 camera.position.set(x,floor(x,y,k)+p.standing,-y)
 camera.rotation.set(pitch,-yaw,0,'YXZ')
 for(const compact of [true,false]){
   pool.update(camera,true,compact)
   const face=scene.children[0]
   assert.equal(face.name,key==='BASIN214'?'Mirror · Racked washstand':'Mirror · Tank washstand')
   assert(face.visible&&renderer.shadowMap.needsUpdate)
   assert(scene.children.length<=(compact?1:2))
   face.material.map.renderTarget.addEventListener('dispose',()=>disposed++)
   const before=draws
   renderer.shadowMap.needsUpdate=false
   pool.update(camera,true,compact)
   assert.equal(draws,before)
   renderer.shadowMap.needsUpdate=true
   pool.update(camera,true,compact)
   assert(draws>before)
   camera.position.x+=.01
   pool.update(camera,true,compact)
   manager.live.clear()
   pool.update(camera,true,compact)
   assert.equal(scene.children.length,0)
   manager.live.set('test',group)
 }
}
assert.equal(disposed,4)
assert(draws>=8)
console.log(rows.length,'mirror plates,',hits,'surface and off-axis probes,',disposed,'stream releases')
assert.equal(count('Second-class D washstand'),42)
