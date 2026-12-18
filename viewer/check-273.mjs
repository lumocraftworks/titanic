// X352 and X355. Require a single working pair and clear former fixed-leaf
// positions. Probe the actual panels through a close, open, close cycle.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q,nav,floor,clear,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {glaze219} from './glass219.js'

const station=q.passenger.dining[0]
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const moving=new Group(),fixed=[]
for(const file of ['shell','amidships']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const g=m.geometry,name=m.userData.name||''
   if(name.startsWith('amidships.Glazed55.')){
     glaze219(m)
     assert(sys.bind(moving,name,g,m.material))
     return
   }
   g.computeBoundingBox()
   const {min,max}=g.boundingBox
   if(min.z>station+1.2||max.z<station-1.2||max.x< -6.25||min.x>6.25||max.y< -8||min.y> -5) return
   m.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g)
   m.raycast=acceleratedRaycast
   fixed.push(m)
 })
}
assert(moving.children.length)
const layers=[...fixed,...moving.children]
let probes=0,trips=0
function ray(x,s,h,dx,ds){
 const y=floor(x,-s,'d')+h
 probes++
 return new Raycaster(new Vector3(x,y,s),new Vector3(dx,0,ds).normalize(),0,Math.hypot(dx,ds))
  .intersectObjects(layers,false)
}
function empty(...coords){
 const hits=ray(...coords)
 assert(!hits.length,[...coords,hits.map(t=>t.object.userData.name||t.object.name)])
}
useDoorCollision(sys.blocks)
try{
 for(const [hand,gate] of [[-1,'X352'],[1,'X355']]){
   const pair=sys.leaves.filter(d=>d.gate55===gate)
   assert.equal(pair.length,2)
   const x=hand*q.passenger.saloonDoor
   const opening=nav.passenger.find(([k,s,u])=>k==='d'&&u===x&&s===station)
   assert(opening)
   for(const sign of [-1,1]){
     const old=x+sign*(opening[3]/2-.045)
     for(const offset of [.21,.59,.98]){
       const s=station+offset
       for(const h of [.43,1.42])empty(old-.09,s,h,.18,0)
       assert(!nav.obstacles.some(([k,a,b,l,r])=>k==='d'&&old>l&&old<r&&s>a&&s<b))
     }
   }
   for(const open of [false,true,false]){
     sys.set(pair[0],open)
     sys.advance(1)
     sys.sync(moving)
     assert.equal(clear(x,-station,'d'),open)
     for(const d of pair){
       assert.equal(d.open,open)
       for(const dir of [-1,1]){
         const hits=open?ray(d.hx-dir*.15,station-.57,1.42,dir*.3,0):
                         ray(d.x,station-dir*.15,1.42,0,dir*.3)
         assert(hits.length&&hits.every(t=>t.object.name==='amidships.Glazed55.glass'&&t.object.material.transparent),
           [gate,open,dir,hits.map(t=>t.object.userData.name||t.object.name)])
       }
     }
     if(!open)continue
     for(const shift of [-.7,0,.7]){
       for(const h of [.43,1.42,1.92])empty(x+shift,station-1.15,h,0,2.3)
       for(const dir of [-1,1])for(const speed of [1,3,6]){
         const pos={level:'d',x:x+shift,y:-station+dir*1.15}
         for(let i=0;i<46;i++)walk(pos,1,0,dir===1?Math.PI:0,.05/(speed*1.4),speed)
         assert(pos.level==='d'&&Math.hypot(pos.x-x-shift,pos.y+station+dir*1.15)<.002,[gate,shift,dir,speed,pos])
         trips++
       }
     }
   }
 }
}finally{useDoorCollision(null)}
console.log(probes,'D dining jamb and leaf probes,',trips,'directed crossings at three speeds')
