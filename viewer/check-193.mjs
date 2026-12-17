import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,clear,move} from './walk.js'

const parts=new Map()
for(const region of ['after','amidships']){
 const file=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   const n=o.userData.name
   if(/PlantFrames|PlantPlatforms|Girders193/.test(n)){
     o.geometry.boundsTree=new MeshBVH(o.geometry)
     o.raycast=acceleratedRaycast
   }
   parts.set(n,o)
 })
}
const K=q.plant.limits[0],low=q.keel+q.plant.tank-q.levels.ER
function levels(mesh,x,s,...targets){
 const ray=new Raycaster(new Vector3(x,q.levels.ER+4,s),new Vector3(0,-1,0),0,5.4)
 const heights=ray.intersectObject(parts.get(mesh),false).map(h=>h.point.y-q.levels.ER)
 for(const h of targets)assert(heights.some(v=>Math.abs(v-h)<.001),[mesh,x,s,h,heights])
}
const floor='after.PlantPlatforms.port'
for(const hand of [-1,1]){
 for(const u of [3.47,5.395,7.08,9.12])for(const a of [.48,1.37,2.53]){
   const x=u*hand,s=K+a
   levels('after.PlantFrames.port',x,s,low)
   levels('amidships.Girders193.iron',x,s,low,low+.036,-.367,-.339,-.319,-.135,-.115)
   levels('amidships.Girders193.port',x,s,low+.036,-.367,-.319,-.135)
   levels(floor,x,s,-.115,0)
   for(const i of [-1,1])for(const j of [-1,1])
     levels('amidships.Girders193.buff',x+i*.091,s+j*.09,low+.062)
 }
 for(const x of [3.47,4.51])for(const y of [-.225,.29])for(const sign of [-1,1]){
   const X=x*hand+sign*.319,s=K+.69-y
   levels(floor,X,s,0)
   levels('amidships.FeedFilter.iron',X,s,0)
 }
}
for(const [name,x,s] of nav.aux50.filter(([n])=>n.startsWith('Aux'))){
 const [w,l,material]=name==='AuxCondenser'?[3.05,2.16,'iron']:name==='AuxAir'?[1.13,1.08,'port']:[.83,1.23,'port']
 for(const i of [-1,0,1])for(const j of [-1,0,1]){
   const X=x+i*(w/2-.004),S=s+j*(l/2-.004)
   levels(floor,X,S,0)
   levels('amidships.'+name+'.'+material,X,S,0)
 }
 if(name!=='AuxCondenser')continue
 for(let i=-2;i<=2;i++)for(const j of [-1,1]){
   levels('amidships.Neck193.iron',x+i*.68,s+j*.348,3.195,3.243,3.704,3.752)
   levels('amidships.Neck193.buff',x+i*.68,s+j*.348,3.783)
 }
}
let samples=0
for(let i=0;i<=29;i++)for(let j=-95;j<=95;j++){
 const s=K+.03+i*.10,x=j/10
 if(!clear(x,-s,'ER'))continue
 levels(floor,x,s,0)
 samples++
}
assert(samples>1000)
for(const s of [122.55,122.65,122.75,122.85])levels(floor,-9.5,s,0)
const p={x:3.54,y:-122.14,level:'ER'}
for(const dir of [1,-1])for(let i=0;i<20;i++)move(p,dir*.025,0)
assert(Math.abs(p.x-3.54)<.001)
const eye=new Vector3(p.x,q.levels.ER+1.65,-p.y)
const direction=new Vector3(6.06,q.levels.ER+3.47,121.58).sub(eye).normalize()
const hit=new Raycaster(eye,direction,0,4).intersectObjects([...parts.values()],false)[0]
assert(hit?.object.userData.name.includes('Neck193.'),hit?.object.userData.name)
console.log(samples,'walkable platform samples, 24 posts, 96 fasteners, 16 saddle contacts, three auxiliary beds and condenser inlet')
