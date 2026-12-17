import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {nav,q,clear,move} from './walk.js'

const file=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
scene.updateMatrixWorld(true)
const pumps=nav.aux49.filter(([n])=>n==='Circulator')
assert.equal(pumps.length,4)
const groups=pumps.map(()=>[])
const near=(x,y)=>Math.abs(x-y)<.0001
scene.traverse(o=>{
 if(!o.isMesh)return
 o.material.side=DoubleSide
 const m=o.userData.name??''
 if(!m.includes('Suction197.'))return
 const pos=o.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
   const p=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
   const j=pumps.findIndex(([,x,s])=>Math.sign(x)===Math.sign(p.x)&&Math.abs(s-p.z)<1.035)
   assert(j>=0)
   const [,,s]=pumps[j]
   const v=(p.z-s)*Math.sign(s-q.plant.turbine),h=p.y-q.levels.ER-1.36
   assert(Math.abs(p.x)>4.64&&Math.abs(p.x)<5.35&&v>0&&h>.16)
   groups[j].push([m,Math.abs(p.x)-5,v,h])
 }
})
for(const [i,points] of groups.entries()){
 const [,x,s,,,dims]=pumps[i],hand=Math.sign(x),sign=Math.sign(s-q.plant.turbine)
 assert.equal(dims.bilge,18)
 assert.equal(dims.bore,29)
 const h=.558,bore=dims.bilge*.0254/2
 function ring(name,X,t,H,r,count){
   const found=points.filter(([m,u,v,z])=>m.endsWith(name)&&near(t,v)&&near(Math.hypot(u-X,z-H),r))
   assert(found.length>=count,[name,X,t,H,r,found.length])
 }
 ring('iron',0,.981,h,bore,20)
 ring('iron',0,.981,h,.309,20)
 for(let j=0;j<12;j++){
   const a=(j+.5)*Math.PI/6
   ring('port',.276*Math.cos(a),.996,h+.276*Math.sin(a),.015,6)
 }
 assert(points.filter(([name,u,v,z])=>name.endsWith('buff')&&z>1.20&&Math.hypot(u,v-.658)>.16).length>=120)
 const mouth=new Vector3(hand*5,q.levels.ER+1.36+h,s+sign*.981)
 for(const dx of [-.2,0,.2]){
   const from=mouth.clone().add(new Vector3(dx,0,.1*sign))
   const hits=new Raycaster(from,new Vector3(0,0,-sign),0,.53).intersectObject(scene,true)
   assert.equal(hits.length,0,'clear 18 inch branch to the main suction')
 }
 const eye=new Vector3(hand*4.06,q.levels.ER+1.65,s+sign*1.87)
 const aim=mouth.clone().add(new Vector3(-hand*.26,0,0))
 const hit=new Raycaster(eye,aim.clone().sub(eye).normalize(),0,eye.distanceTo(aim)+.05).intersectObject(scene,true)[0]
 assert(hit?.object.userData.name.includes('Suction197.'),hit?.object.userData.name)
 const p={level:'ER',x:eye.x,y:-eye.z}
 assert(clear(p.x,p.y,p.level))
 for(const d of [sign,-sign]){
   for(let j=0;j<32;j++)move(p,0,d*.04)
   assert(near(p.y,-eye.z+(d===sign?sign*1.28:0))&&near(p.x,eye.x))
 }
}
console.log('Four 18 inch branches, 48 studs, four wheels, 12 clear bore samples and four aisle returns')
