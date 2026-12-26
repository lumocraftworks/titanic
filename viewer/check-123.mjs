import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {clear,move,q} from './walk.js'

const bytes=readFileSync('dist/form/after-deck-engine.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const points=[]
scene.traverse(o=>{
 const name=o.userData.name??''
 assert(!name.includes('.GeneratingEngine.'),'obsolete offset drive')
 if(!o.isMesh||!/(Dynamo|Allen123)\./.test(name))return
 const pos=o.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
   const v=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
   points.push([name,v.x,v.z,v.y-q.levels.ER])
 }
})
const near=(a,b)=>Math.abs(a-b)<.001
for(const hand of [-1,1])for(const s of [167.34,173.71]){
 const x=hand*3.33
 const hardware=points.filter(([,u,t])=>Math.sign(u)===hand&&Math.abs(t-s)<3.1)
 assert(hardware.length>0)
 for(const [,u,t,h] of hardware)assert(Math.abs(u-x)<1.421&&Math.abs(t-s)<2.61&&h<3.05)
 function axial(part,station,r,count){
   const ring=hardware.filter(([n,u,t,h])=>n.includes(part)&&near(t,s+station)&&near(Math.hypot(u-x,h-1.36),r))
   assert(ring.length>=count,[x,s,part,station,r])
 }
 axial('Dynamo.port',-1.33-.66,1.16,32)
 for(const a of [-2.49,2.49])axial('Allen123.iron',a,.123,24)
 for(const a of [-.13,0])axial('Allen123.buff',a,.296,24)
 for(const [offset,bore] of [[.49,20],[1.28,17],[2.07,20]]){
   const radius=bore*.0254/2+.046
   const top=2.44+13*.0254+.173
   for(const z of [2.44,top]){
     const rim=hardware.filter(([n,u,t,h])=>n.includes('Allen123.iron')&&near(h,z)&&near(Math.hypot(t-s-offset,u-x),radius))
     assert(rim.length>=24,[s,offset,z])
   }
   for(let i=0;i<12;i++){
     const a=i*Math.PI/6
     assert(hardware.some(([n,u,t,h])=>n.includes('Allen123.buff')&&near(h,top+.101)&&
       near(Math.hypot(u-x-radius*Math.sin(a),t-s-offset-radius*Math.cos(a)),.019)))
   }
   for(const side of [-1,1]){
     assert(hardware.filter(([n,u,t,h])=>n.includes('Allen123.port')&&near(u,x+side*.516)&&
       near(Math.hypot(t-s-offset,h-1.36),.329)).length>=24)
   }
 }
 const p={level:'ER',x:1.16*hand,y:-s-.28}
 assert(clear(p.x,p.y,p.level))
 for(const d of [-1,1]){
   for(let i=0;i<38;i++)move(p,0,d*.05)
   assert(near(p.y,-s-.28-(d===-1?1.9:0)))
 }
}
console.log('Four main sets, four coaxial couplings, twelve cylinder shells, 144 cover fasteners, 24 access covers and four returns')
