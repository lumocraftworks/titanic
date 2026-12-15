import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,clear,floor,move} from './walk.js'

const b=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
scene.updateMatrixWorld(true)
scene.traverse(o=>{if(o.isMesh)o.material.side=DoubleSide})
function height(x,s,level){
 const h=floor(x,-s,level)
 const hit=new Raycaster(new Vector3(x,h+.4,s),new Vector3(0,-1,0),0,.8).intersectObject(scene)[0]
 assert(hit&&Math.abs(hit.point.y-h)<.008,JSON.stringify({x,s,level,h,hit:hit?.point.y}))
}
let count=0
for(const [lo,hi] of [['U','L'],['V','C']]){
 const group=nav.stairs.filter(([,a])=>a===lo)
 assert.equal(group.length,4)
 for(const [,a,z,x,u,v,w] of group){
   assert.equal(hi,z)
   assert.equal(w,4*.3048)
   const d=Math.sign(u-v)
   for(const offset of [-.3,0,.3]){
     height(x+offset,u+d*.5,a)
     height(x+offset,v-d*.5,z)
   }
   count+=6
 }
}
for(const side of [-1,1]){
 // Crossing on the exposed stairs must never put the walker in the lobby.
 const pos={x:side*5.25,y:-4,level:'W'}
 move(pos,0,7)
 assert.equal(pos.level,'W')
 assert(pos.y>2.99)
 const inside={x:side*q.wellStairs.fore.doorX,y:-3,level:'W'}
 move(inside,0,4)
 assert.equal(inside.level,'L')
 assert(Math.abs(floor(inside.x,inside.y,'W')-floor(inside.x,inside.y,'L')-2.7432)<1e-6)
 assert(!clear(side*8,.02,'L'))
 assert(!clear(side*6,-199.6,'C'))
 height(side*1.85,158.7,'M')
 height(side*11.9,161.9,'C')
}
console.log('Checked',count+4,'landing elevations, both forward entrances, overlying stairs and solid walls')
