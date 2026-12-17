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
 if(o.isMesh&&/\.(Suite|Sconce)102\./.test(o.userData.name)){
   o.material.side=DoubleSide
   parts.push(o)
 }
})
assert.equal(parts.length,5)
function hit(x,s,y,dir,length){
 return new Raycaster(new Vector3(x,y,s),new Vector3(...dir),0,length).intersectObjects(parts)[0]
}
const [,a,b,l,r]=nav.suiteRooms.find(row=>row[0]==='C-76')
const lights=nav.cabinLights.filter(t=>t.room==='C-76')
assert.equal(lights.length,2)
for(const {s,z,width,height} of lights)for(const u of [-.4,0,.4])for(const v of [-.4,0,.4])
 assert(!hit(l+.45,s+u*width,z+v*height,[-1,0,0],.55),'obscured sidelight')
for(const [,s,x,w,name,k] of nav.suiteDoors.filter(d=>/76|Communicating C-78/.test(d[4])))
 for(const z of [.1,.8,1.6,2])for(const u of [-.44,0,.44]){
   const X=k==='x'
   assert(!hit(x+(X?-.14:u*w),s+(X?u*w:-.14),floor(x,-s,'C')+z,X?[1,0,0]:[0,0,1],.28),name)
 }
for(let i=0;i<5;i++)for(let j=0;j<3;j++){
 const dx=(r-l-.1)/5,ds=(b-a-.1)/3
 const x=l+.05+dx*(i+.5),s=a+.05+ds*(j+.5)
 const test=u=>hit(u,s,floor(u,-s,'C')+2.2,[0,1,0],.35)
 assert(!test(x))
 assert(test(x-dx/2+.03)?.distance<.27)
 assert(test(x+dx/2-.03)?.distance<.27)
}
assert(hit(l+.5,(lights[0].s+lights[1].s)/2,floor(l,-99.325,'C')+1.5,[-1,0,0],.52))
console.log('C-76 coffer grid, bracket, two sidelights and four clear thresholds passed')
