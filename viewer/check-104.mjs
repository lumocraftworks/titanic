import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3} from 'three'
import {nav,clear,floor} from './walk.js'
const b=readFileSync('dist/form/stern.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
scene.updateMatrixWorld(true)
// A single merged mesh now covers port and starboard. Reflect coordinates
// before evaluating dimensions and never count one side for both rooms.
for(const s of [190.1525,192.6575])for(const hand of [-1,1]){
 const parts=new Map()
 scene.traverse(o=>{
  if(!o.isMesh||!/\.(WashMount|BerthEdge)104\./.test(o.userData.name))return
  const attr=o.geometry.attributes.position,point=new Vector3(),box=new Box3()
  for(let i=0;i<attr.count;i++){
    point.fromBufferAttribute(attr,i).applyMatrix4(o.matrixWorld)
    point.x*=hand
    if(point.x>0&&Math.abs(point.z-s)<1.2525)box.expandByPoint(point)
  }
  assert(!box.isEmpty(),o.userData.name+' side '+hand)
  parts.set(o.userData.name,box)
 })
 const part=n=>parts.get('stern.'+n)
 const k='n',base=floor(hand*7.22,-s,k)
 assert(nav.thirdWash59.some(([level,x,t])=>level===k&&Math.abs(x-hand*7.22)<.001&&t===s))
 const panel=part('WashMount104.deck')
 assert(Math.abs(panel.max.x-7.334)<.002)
 assert(panel.min.z<=s-.307&&panel.max.z>=s+.307&&panel.max.y>base+1.9)
 for(const m of ['deck','iron','buff']){
  const wash=part('WashMount104.'+m),edge=part('BerthEdge104.'+m)
  assert(wash.min.x>6.82&&wash.max.x<7.34&&wash.min.z>=s-.335&&wash.max.z<=s+.335,m)
  assert(edge.min.x>5.29&&edge.max.x<7.24&&edge.min.z>s-1.1725&&edge.max.z<s+1.1725,m)
 }
 for(let i=0;i<=35;i++)assert(clear(hand*(4.73+.05*i),-s,k))
 assert(!clear(hand*6.95,-s,k))
}
console.log('R36-197/198 and R36-207/208 wall landing, hooks, frame, berth bounds and 144 aisle samples passed')
