// Sample the actual exported black plate on each side of the well sill.
// Test triangle winding directly. DoubleSide ray hits can mask an inverted face.
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {q,sheer} from './walk.js'
const b=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
scene.updateMatrixWorld(true)
const part=name=>scene.children.find(o=>o.userData.name===name)
const hull=part('shell.hull'),upper=part('shell.UpperSide.hull'),stripe=part('shell.Sheer.yellow')
assert.equal(hull.material,upper.material)
hull.material.side=stripe.material.side=DoubleSide
let peak=0,count=0,holes=0
for(const [a,b,drains] of [[0,15.24,q.forwardDrains],[182.88,198.96,q.afterDrains]]){
 for(const k of [-1,1]){
   function ray(mesh,s,z){
     const hits=new Raycaster(new Vector3(17*k,sheer(s)+z,s),new Vector3(-k,0,0),0,8).intersectObject(mesh,false)
     for(const hit of hits)assert(hit.face.normal.x*k>.94,[s,z,k,hit.face.normal.x])
     return hits[0]
   }
   for(let i=0;i<80;i++){
     const s=a+(b-a)*(i+.43)/80
     const low=ray(hull,s,-2.86),high=ray(hull,s,-2.22)
     assert(low&&high,[s,k])
     const gap=Math.abs(low.point.x-high.point.x)
     assert(gap<.00001,[s,k,gap])
     peak=Math.max(peak,gap)
     const y=-1.735-q.camber*(2*low.point.x/q.beam)**2
     assert(ray(stripe,s,y-.0635)&&!ray(stripe,s,y+.005)&&!ray(stripe,s,y-.132),[s,k])
     count++
   }
   for(const s of drains){
     assert(!ray(hull,s,-2.62)&&ray(hull,s-.55,-2.62)&&ray(hull,s+.55,-2.62),s)
     holes++
   }
 }
}
console.log(count,'well sections and',holes,'drains, peak sill offset in mm',peak*1000)
// Check the whole upper band on both sides. Its intended openings are
// excluded by probing the stripe rather than projecting through windows.
const seen=new Set()
for(const obj of [hull,upper,stripe]){
 const {attributes:{position:p},index}=obj.geometry
 const pt=i=>new Vector3().fromBufferAttribute(p,index.getX(i)).applyMatrix4(obj.matrixWorld)
 for(let i=0;i<index.count;i+=3){
   const tri=[pt(i),pt(i+1),pt(i+2)]
   const id=tri.map(v=>v.toArray().join('/')).sort().join('|')
   assert(!seen.has(id),id)
   seen.add(id)
 }
}
const landing=part('shell.Landing.yellow')
landing.material.side=DoubleSide
let checks=0
for(const k of [-1,1])for(let s=-37.8;s<230.9;s+=.137){
 const hits=new Raycaster(new Vector3(18*k,sheer(s)-1.5,s),new Vector3(-k,0,0),0,18)
 const schedule=q.paint56.edgeDepth
 const i=schedule.findIndex(([t])=>t>=s)
 const [a,h]=schedule[i-1],[b,H]=schedule[i]
 // 102 mm below the uncambered line stays within the 127 mm
 // stripe for the entire 0–76.2 mm camber range.
 hits.ray.origin.y=sheer(s)-h-(H-h)*(s-a)/(b-a)-.102
 // Study 634 carries the stripe on each closed landing leaf.
 const opening=[166.7,169.4].some(t=>Math.abs(s-t)<.605)
 const hit=hits.intersectObject(opening?landing:stripe,false)[0]
 assert(hit&&hit.face.normal.x*k>0,[k,s])
 checks++
}
console.log(checks,'stripe samples and',seen.size,'unique plate triangles')
