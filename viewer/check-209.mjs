// Plate VIII (1000 x 771), port wing registration, shaft and bed fit.
// Verify the G Deck feet against the sloping floor separately.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,floor,clear,move} from './walk.js'

const parts=new Map()
for(const region of ['after','shell']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name
   if(!o.isMesh||!/^after\.(Hall|Brine|Wing201|PlantPlatforms)|^shell\.deck$/.test(name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   parts.set(name,o)
 })
}
let rays=0
function surface(name,x,s,h,dy,expected,tol=.001){
 const ray=new Raycaster(new Vector3(x,h,s),new Vector3(0,dy,0),0,2)
 ray.firstHitOnly=true
 const at=ray.intersectObject(parts.get(name),false)[0]?.point.y
 assert(Math.abs(at-expected)<tol,[name,x,s,h,at,expected])
 rays++
}
const [K,L]=q.plant.limits,z=q.levels.ER,top=q.keel+7.39
const sets=nav.hall51
assert.equal(sets.length,2)
for(const [i,[x,s,count,w]] of sets.entries()){
 assert.equal(count,2)
 assert(Math.abs(s-(K+(970-[651,528][i])*(L-K)/523))<.13)
 assert(Math.abs(x-(153-406)*(L-K)/523)<.22)
 assert(!clear(x,-s,'ER'))
 for(const u of [-.98,0,.98])for(const v of [-2.14,0,2.14]){
   surface('after.PlantPlatforms.port',x+u,s+v,z+.20,-1,z)
   surface('after.HallDuplex.port',x+u,s+v,z-.02,1,z)
 }
 for(const j of [-1,1]){
   const X=x+j*.105,S=s+1.35
   surface('after.HallDuplex.iron',X,S,z+2.12,-1,z+1.95)
   surface('after.HallDuplex.iron',X,S,z+.18,1,z+.43)
   surface('after.HallDuplex.port',X,S,z+.19,-1,z+.12)
   surface('after.HallDuplex.port',x+j*.56,s-.25,z+1.71,-1,z+1.19+.342*Math.cos(Math.PI/20))
   surface('after.HallDuplex.port',x+j*.56,s-1.24,z+1.69,-1,z+1.19+.202*Math.cos(Math.PI/20))
 }
}
for(const s of [136.52,138.64])for(const x of [-12.46,-11.4]){
 surface('after.Wing201.chalk',x,s,top+.16,-1,top)
 surface('after.HallRecess.chalk',x,s,top-.10,1,top)
 surface('after.HallRecess.chalk',x,s,top+1.51,-1,top+1.453)
 surface('after.HallRecess.port',x,s,top+1.18,-1,top+1.103)
 const G=floor(x,-s,'i')
 surface('shell.deck',x,s,G+.04,-1,G,.005)
 assert(G-top>1.58)
}
for(const x of [-11.28,-11.93,-12.58]){
 surface('after.BrineRack.port',x,134.83,top+.28,-1,top+.11)
 surface('after.BrinePump.port',x,134.83,top+.05,1,top+.11)
}
for(const s of [136.85,138.19]){
 const x=-13.055,h=floor(x,-s,'i')
 assert(!clear(x,-s,'i'))
 surface('after.BrineReturn.iron',x,s,h+1.5,-1,h+.306)
 for(const j of [-1,1]){
   surface('after.BrineReturn.port',x+j*.40,s,h+1.5,-1,h+1.221)
   for(const k of [-1,1]){
     const X=x+j*.32,S=s+k*.49,H=floor(X,-S,'i')
     surface('shell.deck',X,S,H+.05,-1,H,.004)
     surface('after.BrineReturn.port',X,S,H-.04,1,H-.002)
     surface('after.BrineReturn.iron',X,S,h+.21,-1,h+.17)
   }
 }
}
for(const factor of [1,3,6]){
 const p={x:-11.32,y:-128.87,level:'ER'}
 const path=[[-11.32,128.87],[-11.32,129.78],[-11.89,129.78],[-11.89,140.06]]
 for(const [x,s] of [...path.slice(1),...path.reverse().slice(1)]){
   const n=Math.ceil(Math.hypot(p.x-x,p.y+s)/(.023*factor)),dx=(x-p.x)/n,dy=(-s-p.y)/n
   for(let i=0;i<n;i++)move(p,dx,dy)
   assert(Math.hypot(p.x-x,p.y+s)<.001&&p.level==='ER',[p,x,s])
 }
}
console.log(rays,'machinery and support rays, four flywheel halves, eight tank feet and three lane returns')
