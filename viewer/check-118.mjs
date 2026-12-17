import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {clear,move,nav,q} from './walk.js'

const parts=new Map()
for(const region of ['after','after-deck-hold']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   if(!/^after\.(PlantFrames\.port|PumpFlat\.|CoolerPump\.|EvaporatorFeed\.)/.test(name))return
   o.material.side=DoubleSide
   parts.set(name.slice(6),o)
 })
}
const near=(a,b)=>Math.abs(a-b)<.001
function cast(name,x,s,h,dx,dy){
 const ray=new Raycaster(new Vector3(x,q.levels.ER+h,s),new Vector3(dx,dy,0),0,1)
 const hit=ray.intersectObject(parts.get(name),false)[0]
 assert(hit,[name,x,s,h])
 return hit.point
}
for(const hand of [-1,1]){
 // Compare each actual wing frame against the broad or narrow flats.
 for(let i=1;i<=6;i++){
   const s=q.plant.limits[1]+i*9*.3048
   const frame=cast('PlantFrames.port',9.55*hand,s,1.30,hand,0).x*hand
   assert(near(frame,9.5825))
   const wide=s<146.18||s>153.86
   const edge=cast('PumpFlat.iron',(wide?9.57:6.1)*hand,s,1.30,-hand,0).x*hand
   assert(near(edge,wide?9.545:5.98)&&frame-edge>.037)
 }
 const pump=hand===1?'EvaporatorFeed':'CoolerPump'
 const [,x,s,w]=nav.aux50.find(([n])=>n===pump)
 const base=pump+(hand===1?'.iron':'.port')
 assert(near(cast(base,9.56*hand,s,1.42,-hand,0).x*hand,Math.abs(x)+w/2))
 for(const material of ['buff','iron','port']){
   const mesh=parts.get(pump+'.'+material)
   const p=mesh.geometry.attributes.position
   for(let i=0;i<p.count;i++){
     const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld)
     assert(Math.abs(v.x)<9.545,[pump,v.x])
   }
 }
 const [u,t]=hand===1?[.204,.691]:[.242,.607]
 for(const i of [-1,1])for(const j of [-1,1]){
   const X=x+i*u,S=s+j*t
   assert(near(cast(pump+'.buff',X,S,1.7,0,-1).y,q.levels.ER+1.513))
   assert(near(cast('PumpFlat.iron',X,S,1.7,0,-1).y,q.levels.ER+1.36))
 }
 const p={level:'ER',x:hand*4.06,y:-156.36}
 for(const d of [-1,1]){
   for(let i=0;i<22;i++)move(p,0,d*.05)
   assert(clear(p.x,p.y,p.level)&&near(-p.y,d<0?157.46:156.36))
 }
}
console.log('Twelve frame and flat pairs, two pump envelopes, eight anchors and both aisle returns passed')
