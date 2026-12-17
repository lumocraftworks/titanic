// Combined placement, count and access checks for Study 68.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Box3} from 'three'
import {nav,clear,q,floor,move} from './walk.js'

const groups=new Map()
for(const zone of ["after"]){
 const b=readFileSync('dist/form/'+zone+'-deck-hold.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(o.isMesh&&o.userData.name?.includes('68.'))groups.set(o.userData.name,o)
 })
}
function points(name){
 const obj=groups.get(name)
 assert(obj,name)
 const v=obj.geometry.attributes.position
 return Array.from({length:v.count},(_,i)=>new Vector3().fromBufferAttribute(v,i).applyMatrix4(obj.matrixWorld))
}
const [k,x,s]=nav.ice68
const cans=points('after.IceBath68.chalk')
assert.equal(new Set(cans.map(p=>[Math.round((p.x-x)/.251+1.5),Math.round((s-p.z-.29)/.368)].join(','))).size,12)
const box=new Box3().setFromPoints(points('after.IceBath68.port'))
assert(box.min.x> -8.39&&box.max.x< -6.7)
assert(box.min.z>159.51&&box.max.z<161.83)
assert(!clear(x,-s,k))
for(let u=-5.96;u>=-6.56;u-=.05)assert(clear(u,-s,k))
const [K,L,M]=q.plant.limits
for(const hand of [-1,1]){
 const change=points('after.Change68.port').filter(p=>p.x*hand>0)
 const bounds=new Box3().setFromPoints(change)
 assert(bounds.min.z>L&&bounds.max.z<M)
 assert(bounds.max.z>q.plant.turbine-3.66)
 const inlet=change.filter(p=>Math.abs(p.z-L-.15)<.001)
 assert(inlet.length>16)
 for(const p of inlet)
   assert(Math.abs(Math.hypot(p.x-hand*2.78,p.y-q.keel-9.1)-61*.0127)<.001)
 const wheel=points('after.Stop68.buff').filter(p=>p.x*hand>0)
 assert(wheel.some(p=>Math.abs(p.y-q.levels.EP-1.476)<.02))
 assert(clear(hand*1.56,-130.87,'EP'))
}
console.log('Ice bath, 12 cans, service lane, both bypass inlets, condenser reach and platform controls passed')
