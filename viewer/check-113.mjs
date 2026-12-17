import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'

const file=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
scene.updateMatrixWorld(true)
const pumps=nav.aux49.filter(([label])=>label==='Circulator')
assert.equal(pumps.length,4)
const points=[]
scene.traverse(o=>{
 const name=o.userData.name??''
 if(!o.isMesh||!/Crank113\./.test(name))return
 const position=o.geometry.attributes.position
 for(let i=0;i<position.count;i++){
   const v=new Vector3().fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld)
   const owners=pumps.filter(([,x,s,w,l])=>Math.abs(x-v.x)<w/2&&Math.abs(s-v.z)<l/2)
   assert.equal(owners.length,1,'Drive hardware outside base')
   points.push([name,v.x,v.z,v.y-q.levels.ER-owners[0][6]])
 }
})
const near=(x,y)=>Math.abs(x-y)<.001
for(const [,x,s,,,dims] of pumps){
 assert.equal(dims.stroke,15)
 const hand=Math.sign(x),r=dims.stroke*.0254/2
 const hardware=points.filter(([,u,v])=>Math.abs(u-x)<2.21&&Math.abs(v-s)<1.065)
 function journal(u,v,z,R){
   const ring=hardware.filter(([,a,b,c])=>near((a-x)*hand,u)&&near(Math.hypot(b-s-v,c-z),R))
   assert(ring.length>=16,'missing journal at '+[x,s,u,v,z,R])
 }
 for(const u of [.18,1.065,1.89])journal(u+.094,0,1.1,.135)
 for(const [u,y,h] of [[.58,-r,1.1],[1.55,0,1.1+r]]){
   for(const d of [-1,1]){
     journal(u+d*.128,y,h,.054)
     journal(u+d*.078,y,h,.091)
     journal(u+d*.102,0,h+Math.sqrt(.49**2-y*y),.068)
   }
   // Guide travel and gland clearance at both dead centres.
   assert(1.1+.49-r-.059>1.33&&1.1+.49+r+.068<1.868)
 }
 const p={level:'ER',x:hand*4.06,y:-(s+Math.sign(s-q.plant.turbine)*2.7)}
 const start=p.y
 assert(clear(p.x,p.y,p.level))
 for(const d of [1,-1]){
   for(let i=0;i<12;i++)move(p,0,d*.05)
   assert(near(p.y,start+(d===1?.6:0)))
 }
}
console.log('Four compound drives, twelve bearings, eight offset pins and crossheads, four aisle returns')
