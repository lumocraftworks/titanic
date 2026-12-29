// Combined placement, count and access checks for Study 72.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Box3} from 'three'
import {clear,q,move} from './walk.js'

const groups=new Map()
for(const zone of ["after"]){
 const b=readFileSync('dist/form/'+zone+'-deck-hold.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(o.isMesh&&o.userData.name?.includes('72.'))groups.set(o.userData.name,o)
 })
}
function points(name){
 const obj=groups.get(name)
 assert(obj,name)
 const v=obj.geometry.attributes.position
 return Array.from({length:v.count},(_,i)=>new Vector3().fromBufferAttribute(v,i).applyMatrix4(obj.matrixWorld))
}
// Both light instrument faces must be inboard of their casings.
const faces=points('after.Order72.chalk')
for(const sign of [-1,1]){
 const face=new Box3().setFromPoints(faces.filter(v=>sign*v.x>0))
 assert(face.min.x*sign>1.88&&face.max.x*sign<1.91)
 assert(Math.abs(face.max.y-q.levels.EP-1.507)<.004)
 assert(Math.abs(face.getCenter(new Vector3()).z-129.75)<.002)
 assert(!clear(sign*2,-129.75,'EP'))
 assert(!clear(sign*2.1,-130.87,'EP'))
}
assert(!clear(-2,-131.96,'EP'))
const grips=points('after.Reverse72.deck')
for(const sign of [-1,1]){
 const grip=new Box3().setFromPoints(grips.filter(v=>sign*(v.x+2.018)>0))
 assert(grip.max.y>q.levels.EP+1.38)
 assert((grip.getCenter(new Vector3()).z-131.96)*sign<-.1)
}
for(const s of [129.75,130.87,131.96]){
 for(let x=-1.54;x<1.54;x+=.04)assert(clear(x,-s,'EP'))
}
const pos={x:-1.365,y:-121,level:'ER'}
move(pos,0,-8.3)
assert.equal(pos.level,'EP')
for(const [x,s] of [[-1.365,131.96],[1.365,131.96],[1.365,129.75],[-1.365,129.75],[-1.365,129.30]]){
 move(pos,x-pos.x,-s-pos.y)
 assert(Math.hypot(pos.x-x,pos.y+s)<.001)
}
move(pos,0,8.3)
assert.equal(pos.level,'ER')
console.log('Both inward dials, lever grips, stops, cross aisle and return stair passed')
