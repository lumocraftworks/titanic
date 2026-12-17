import {inspectBank} from './bank116.mjs'
import {inspectTiers} from './tiers134.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {clear,floor,nav,walk,travelSpeed} from './walk.js'

// Inquiry totals for rooms opening onto E's starboard passage.
const rooms=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n').map(line=>line.split(','))
for(const [name,count] of [['First class',4],['Alternate first or second class',8],['Second class',19]]){
 const matches=rooms.filter(row=>row[2]==='E'&&row[3]===name&&Number(row[7])>0)
 assert.equal(matches.length,count)
 for(const row of matches){
   const [a,b,l,r,t,x]=row.slice(4).map(Number)
   assert(x===l&&a<t&&t<b&&x<r,row[0])
   assert.equal(nav.leaves.filter(d=>d.level==='E'&&Math.hypot(d.x-x,d.s-t)<.001).length,1,row[0])
 }
}
const ids=[157,158,159]
await inspectBank('E',ids,['after'])
await inspectTiers(ids,'E',['after'])

// The same inboard locker was already present in R36-128.
const [k,x,s]=nav.fittings63.find(([level,,z,,,kind])=>level==='E'&&z<25&&kind==='locker')
const bytes=readFileSync('dist/form/bridge.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
let pull
scene.traverse(o=>{if(o.userData.name==='bridge.CabinLocker63.buff')pull=o})
pull.material.side=DoubleSide
const ray=new Raycaster(new Vector3(x+.6,floor(x,-s,k)+.91,s-.16),new Vector3(-1,0,0),0,.45)
assert(Math.abs(ray.intersectObject(pull,false)[0].distance-.356)<.003)
for(const speed of [1,3,6]){
 const p={x:8.65,y:-23.27,level:k}
 for(const target of [s-.16,23.27]){
   const delta=target+p.y,t=Math.abs(delta)/travelSpeed(speed),n=Math.ceil(30*t)
   for(let j=0;j<n;j++)walk(p,1,0,delta>0?Math.PI:0,t/n,speed)
   assert(clear(p.x,p.y,k)&&Math.hypot(p.x-8.65,p.y+target)<.001)
 }
}
console.log('R36-128 locker face and three approach returns passed')
