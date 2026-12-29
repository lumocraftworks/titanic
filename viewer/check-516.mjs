// The provisions stair joins a fixed cargo floor to G Deck's sheer and camber.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {clear,floor,nav,walk,travelSpeed} from './walk.js'

const X=-10.28,a=159.51,b=161.81,LO=-18.45,HI=floor(X,-a,'i')
const i=nav.stairs.findIndex(r=>r[0]==='Provisions orlop')
assert.deepEqual(nav.stairs[i],['Provisions orlop','AftStore','i',X,b,a,1.12])
const tests=[]
const bounds=new Box3(new Vector3(-13,-21,158),new Vector3(13,-11,178))
for(const stem of ['shell','after','fine-after']){
 const buf=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.raycast=acceleratedRaycast
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   tests.push(o)
 })
}
function ray(x,s){
 const caster=new Raycaster(new Vector3(x,-11,s),new Vector3(0,-1,0),0,11)
 return caster.intersectObjects(tests,false).map(r=>[r.object.userData.name,r.point.y])
}
let walks=0
for(const speed of [1,3,6])for(const hz of [20,30,60])for(const offset of [-.23,0,.23]){
 const path=[[-3.95,159.1,'i'],[X+offset,159.1,'i'],[X+offset,162.35,'AftStore'],
             [-5.46,162.35,'AftStore'],[-5.46,168.065,'AftStore']]
 for(const [[x,s,level],...steps] of [path,[...path].reverse()]){
   const p={x,y:-s,level}
   assert(clear(x,-s,level))
   for(const [u,v,k] of steps){
     const dx=u-p.x,dy=-v-p.y,dt=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(dt*hz)
     for(let j=0;j<count;j++)assert(!walk(p,1,0,Math.atan2(dx,dy),dt/count,speed))
     assert(p.level===k&&Math.hypot(p.x-u,p.y+v)<.001,JSON.stringify({p,u,v,k}))
   }
   walks++
 }
}
assert.equal(walks,54)
let count=0,minimum=Infinity
const rise=HI-LO
for(let j=-6;j<=6;j++)for(let t=0;t<=150;t++){
 const x=X+j*.07,s=159.1+t*(162.35-159.1)/150,z=LO+rise*Math.min(1,Math.max(0,(b-s)/(b-a)))
 for(const [name,h] of ray(x,s)){
   if(h-z<.215)continue // tread and nosing
   assert(h-z>=1.85,JSON.stringify({name,x,s,h,z}))
   minimum=Math.min(minimum,h-z)
 }
 count++
}
assert(Number.isFinite(minimum))
for(let j=0;j<16;j++){
 const s=b-(j+.5)*(b-a)/16
 for(const x of [X-.23,X,X+.23]){
   const z=floor(x,-s,i)
   assert(Math.abs(z-LO-rise*(j+.5)/16)<.0001)
   assert(ray(x,s).some(([name,h])=>name?.includes('StoreFlight516')&&Math.abs(h-z-rise/32)<.005))
 }
}
assert(!clear(X+.30,-160,i)&&clear(X+.23,-160,i))
const register=JSON.parse(readFileSync('docs/spaces/lower-access.json'))
const room=register.find(r=>r.id==='Orlop022')
assert.equal(room.survey,'Main route group')
assert.equal(room.pending,false)
assert.equal(room.visit,'PROVISION516')
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
assert(root>=0)
const connected=new Set([root])
for(const id of connected)for(const j of graph[id].slice(4))connected.add(j)
assert([...connected].some(j=>{
 const [x,s,k]=graph[j]
 return k==='AftStore'&&x<0&&s>1670&&s<1700
}))
console.log('Port provisions', {walks,count,minimum,rise})
