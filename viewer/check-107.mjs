import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {floor,nav} from './walk.js'

const file=readFileSync('dist/form/amidships.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
scene.updateMatrixWorld(true)
const parts=[]
scene.traverse(o=>{
 if(o.isMesh&&/\.(Bowl|Field|Plaster)107\./.test(o.userData.name)){
   o.material.side=DoubleSide
   parts.push(o)
 }
})
assert.equal(parts.length,5)
function hit(x,s,y,dir,length){
 return new Raycaster(new Vector3(x,y,s),new Vector3(...dir),0,length).intersectObjects(parts)[0]
}
const [,a,b,l,r]=nav.suiteRooms.find(row=>row[0]==='C-80')
const lights=nav.cabinLights.filter(t=>t.room==='C-80')
assert.equal(lights.length,2)
for(const {s,z,width,height} of lights)for(const u of [-.4,0,.4])for(const v of [-.4,0,.4])
 assert(!hit(l+.45,s+u*width,z+v*height,[-1,0,0],.55),'obscured sidelight')
const doors=[...nav.suiteDoors,...nav.roomDoors].filter(d=>['C-80','Communicating C-80','Port bath lobby 80','Port wardrobe 80 fore'].includes(d[4]))
assert.equal(doors.length,4)
for(const [,s,x,w,name,k] of doors)
 for(const z of [.1,.8,1.6,2])for(const u of [-.44,0,.44]){
   const X=k==='x'
   assert(!hit(x+(X?-.14:u*w),s+(X?u*w:-.14),floor(x,-s,'C')+z,X?[1,0,0]:[0,0,1],.28),name)
 }
const x=(l+r)/2,s=(a+b)/2
const up=u=>hit(u,s,floor(u,-s,'C')+2,[0,1,0],.54)
assert(Math.abs(up(x).distance-.232)<.005)
for(const d of [-1,1])for(const u of [1.02,1.37+.288]){
 assert(up(x+d*u)?.object.userData.name.includes('Plaster107'))
}
console.log('C-80 bowl, three ceiling rings, two sidelights and all four openings checked')
