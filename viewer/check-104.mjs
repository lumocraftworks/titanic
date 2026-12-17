import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3} from 'three'
import {nav,clear,floor} from './walk.js'
const b=readFileSync('dist/form/stern.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(o.isMesh&&/\.(WashMount|BerthEdge)104\./.test(o.userData.name))
   parts.set(o.userData.name,new Box3().setFromObject(o))
})
const part=n=>parts.get('stern.'+n)
const s=190.1525,k='n',base=floor(7.22,-s,k)
assert(nav.thirdWash59.some(([level,x,t])=>level===k&&Math.abs(x-7.22)<.001&&t===s))
const panel=part('WashMount104.deck')
assert(Math.abs(panel.max.x-7.334)<.002)
assert(panel.min.z<=s-.307&&panel.max.z>=s+.307&&panel.max.y>base+1.9)
for(const m of ['deck','iron','buff']){
 const wash=part('WashMount104.'+m),edge=part('BerthEdge104.'+m)
 assert(wash.min.x>6.82&&wash.max.x<7.34&&wash.min.z>=s-.335&&wash.max.z<=s+.335,m)
 assert(edge.min.x>5.29&&edge.max.x<7.24&&edge.min.z>188.98&&edge.max.z<191.325,m)
}
for(let i=0;i<=35;i++)assert(clear(4.73+.05*i,-s,k))
assert(!clear(6.95,-s,k))
console.log('R36-207 wall landing, hooks, frame, berth bounds and 36 aisle samples passed')
