import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'

const file=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
scene.updateMatrixWorld(true)
const pumps=nav.aux49.filter(([label])=>label==='DualAir')
assert.equal(pumps.length,4)
const points=[]
scene.traverse(o=>{
 const name=o.userData.name??''
 if(!o.isMesh||!/(Coupling|Gland)109\./.test(name))return
 const position=o.geometry.attributes.position
 for(let i=0;i<position.count;i++){
   const v=new Vector3().fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld)
   const owners=pumps.filter(([,x,s,w,l])=>Math.abs(x-v.x)<w/2&&Math.abs(s-v.z)<l/2)
   assert.equal(owners.length,1,'Air-pump hardware outside base')
   points.push([name,v.x,v.z,v.y-q.levels.ER-owners[0][6]])
 }
})
const near=(x,y)=>Math.abs(x-y)<.001
for(const [,x,s,,,dims] of pumps){
 assert.equal(dims.bore,36)
 assert.equal(dims.stroke,21)
 for(const side of [-1,1]){
   const t=s+side*.568
   const hardware=points.filter(([,u,v])=>Math.hypot(u-x,v-t)<.35)
   const ring=(part,r,z)=>hardware.some(([n,u,v,h])=>n.includes(part)&&near(h,z)&&near(Math.hypot(u-x,v-t),r))
   assert(ring('Coupling109.iron',.073,1.81))
   for(const d of [-1,1]){
     assert(ring('Coupling109.buff',.121,1.435+d*.025))
     if(side>0&&d>0){
       assert(!ring('Gland109.port',.164,2.58),'dry rod has no upper steam cylinder')
       continue
     }
     const face=d<0?1.06:2.58
     assert(ring('Gland109.port',.164,face))
     assert(ring('Gland109.iron',.086,face-d*.068))
     const limit=1.435+d*(.036+dims.stroke*.0254/2)
     assert(d*(face-limit)>.068)
     for(let i=0;i<6;i++){
       const a=i*Math.PI/3
       assert(hardware.some(([n,u,v,h])=>n.includes('Gland109.buff')&&near(h,face-d*.043)&&
         near(Math.hypot(u-x-.136*Math.cos(a),v-t-.136*Math.sin(a)),.014)))
     }
   }
 }
 const p={level:'ER',x:Math.sign(x)*3.96,y:-s}
 assert(clear(p.x,p.y,p.level))
 for(const d of [1,-1]){
   for(let i=0;i<12;i++)move(p,0,d*.05)
   assert(near(p.y,-s+(d===1?.6:0)))
 }
}
console.log('12 glands, 72 fasteners, 8 coupling strokes and four aisle returns passed')
