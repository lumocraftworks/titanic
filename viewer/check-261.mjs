// Inspect the opposite bank of study 257, including the streamed furniture.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,zone,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const space=id=>atlas.spaces.find(o=>o.id===id)
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const data=readFileSync('dist/form/room-bridge-3.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const meshes=new Map()
scene.traverse(o=>{
 if(o.isMesh){
   o.material.side=DoubleSide
   meshes.set(o.userData.name.slice('room-bridge-3.'.length),o)
 }
})
let legs=0,hits=0
function route(path){
 for(const points of [path,[...path].reverse()])for(const speed of [1,3,6]){
   const p={x:points[0][0],y:-points[0][1],level:'C'}
   for(const [x,s] of points.slice(1)){
     const dx=x-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*60)
     for(let j=0;j<steps;j++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level==='C'&&clear(p.x,p.y,'C')&&Math.hypot(x-p.x,s+p.y)<.001,[x,s,p.x,-p.y])
     legs++
   }
 }
}
assert.deepEqual(space('C017').returnBox,[50.45,59.75,-9.38,-6.45])
assert.deepEqual(space('C017').strip.filter(([s])=>s===50.4499||s===50.45).map(r=>r[1]),[-6.45,-9.38])
useDoorCollision(sys.blocks)
try{
 for(const [n,room,gate] of [[34,'C112','X466'],[35,'C173','X484'],[36,'C114','X465'],[37,'C172','X486']]){
   const name='C-'+n,hand=n%2?1:-1
   const branch=hand>0?'C153':'C111'
   const x=hand*(n<36?7.915:11.31),s=n<36?48:47.35
   const link=atlas.links.find(l=>l.id===gate)
   assert.deepEqual(link.points,[['C',s,x]])
   assert.deepEqual([...link.spaces].sort(),[room,branch].sort())
   assert(zone(x,-s+.34,'C').includes(space(branch).name))
   assert(zone(x,-s-.34,'C').includes(name))
   const leaf=sys.leaves.find(d=>d.kind==='room'&&d.label===name)
   assert(!clear(x,-s,'C'))
   const fit=nav.fit28.filter(r=>r[0]===name)
   assert.deepEqual(fit.map(r=>r[1]),['Bed','Bed','Basin'])
   assert(nav.upper29.includes(name))
   assert(nav.washstands67.some(([k,X,,mirror])=>name===k&&X===x&&mirror))
   const [inner,outer,stand]=fit
   assert(Math.abs(inner[2])<Math.abs(outer[2]))
   const gap=Math.abs(inner[2]-outer[2])-inner[4]
   assert(Math.abs(gap-(n<36?1.05:2.16))<.001)
   for(const item of fit){
     const [,,u,v,w,h,d,axis]=item
     const D=(axis?h:w)/2
     const origin=new Vector3(u,floor(u,-v,'C'),v)
     const local=(a,b,c)=>new Vector3(d*(axis?a:b),c,d*(axis?-b:a))
     function probe(key,a,b,c,distance){
       const obj=meshes.get(key)
       assert(obj,key)
       const ray=new Raycaster(origin.clone().add(local(a,b,c)),local(0,-1,0),0,.14)
       const hit=ray.intersectObject(obj,false)[0]
       assert(distance===null?!hit:hit&&Math.abs(hit.distance-distance)<.003,[name,key,a,b,c,distance,hit?.distance])
       hits++
     }
     if(item===stand){
       probe('Guard252.buff',w/2-.073,.105,1.486,.022)
       probe('Guard252.buff',w/2-.073,.105,1.505,null)
     }else{
       assert.equal(h,1.97)
       probe('Joinery252.chalk',0,D,.1,.034)
       if(item===inner)probe('Cabin.6.'+(hand>0?'S':'P')+'.buff',.805,-D+.2,1.119,.076)
       else if(n<36)probe('Rack252.deck',.20,-D+.281,1.685,.045)
     }
   }
   sys.set(leaf,true)
   for(let j=0;j<30;j++){
     sys.advance(1/60)
     for(let k=0;k<=32;k++){
       const X=leaf.hx+leaf.dx*leaf.w*k/32,S=leaf.hs+leaf.ds*leaf.w*k/32
       for(const [,type,u,v,w,h] of fit)
         assert(Math.abs(X-u)>w/2+.04||Math.abs(S-v)>h/2+.04,[name,type,k,j])
     }
   }
   assert.equal(leaf.progress,1)
   route([[hand*5.8,53.2],[hand*5.8,46.7],[x,46.7],[x,stand[3]-stand[5]/2-.36]])
   sys.set(leaf,false)
   sys.advance(1)
 }
 for(const [n,path] of [[38,[[-5.8,53.2],[-5.8,50.97],[-12.11,50.97],[-12.11,51.97]]],
     [39,[[5.8,53.18],[9,53.18],[9,51.15],[10.24,51.15]]]]){
   const leaf=sys.leaves.find(d=>d.kind==='room'&&d.label==='C-'+n)
   sys.set(leaf,true)
   sys.advance(1)
   route(path)
 }
}finally{useDoorCollision(null)}
console.log(hits,'fitting rays, four door sweeps and',legs,'Grand route legs')
