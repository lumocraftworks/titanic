import {inspectBank} from './bank116.mjs'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
// Check 436 samples all five mouldings in the new tandem cabins.
const ids=[137,138,139,140]
await inspectBank('E',ids,['bridge','amidships'])
await inspectBank('E',[85,86,87],['bridge'])
const shell=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(shell.buffer.slice(shell.byteOffset,shell.byteOffset+shell.byteLength),'')
scene.updateMatrixWorld(true)
const deck=scene.children.find(o=>o.userData.name==='shell.deck')
deck.material.side=DoubleSide
deck.geometry.boundsTree=new MeshBVH(deck.geometry)
deck.raycast=acceleratedRaycast
const door=doorSystem(nav.leaves,[],nav.obstacles)
// The long chord previously lifted the floor by several centimetres here.
for(const s of [39.95,40,40.05])for(const x of [8.22,9.52,10.95,12.01]){
  const ray=new Raycaster(new Vector3(x,floor(x,-s,'E')+.07,s),new Vector3(0,-1,0),0,.1)
  const hit=ray.intersectObject(deck,false)[0]
  assert(hit&&Math.abs(hit.distance-.07)<.001,[s,x,hit?.distance])
}
let probes=0,trips=0
useDoorCollision(door.blocks)
try{
 for(const id of ids){
   const [k,a,b,l,r,name]=nav.lowerRooms[id-1],mid=(a+b)/2
   assert.equal(k,'E')
   for(const [x,t,dx,ds] of [[r-.20,mid,1,0],[r-1,a+.20,0,-1],[r-1,b-.20,0,1]]){
     for(const [h,d] of [[.07,.016],[.134,.021],[2.296,.016],[2.327,.024],[2.365,.033]]){
       const y=floor(x+.16*dx,-t-.16*ds,k)+h
       const ray=new Raycaster(new Vector3(x,y,t),new Vector3(dx,0,ds),0,.20)
       const hit=ray.intersectObject(deck,false)[0]
       assert(hit&&Math.abs(hit.distance-(.163-d))<.001,[id,h,dx,ds,hit?.distance])
       probes++
     }
   }
   // 137 retains the same doorway after its forward boundary moves aft.
   const leaves=door.leaves.filter(d=>d.level===k&&d.label===name&&Math.abs(d.x-l)<.001&&d.s>a&&d.s<b)
   assert.equal(leaves.length,1,id)
   const [d]=leaves,s=d.s
   assert(Math.abs(s-(id===137?51.91:mid))<.001,id)
   for(const speed of [1,3,6]){
     const p={x:l-.67,y:-s,level:k}
     function go(x){
       const delta=x-p.x,n=Math.ceil(Math.abs(delta)*30/travelSpeed(speed))
       for(let i=0;i<n;i++)walk(p,1,0,Math.sign(delta)*Math.PI/2,Math.abs(delta)/n/travelSpeed(speed),speed)
       assert(Math.hypot(p.x-x,p.y+s)<.001&&p.level===k,id)
     }
     for(const [open,target] of [[true,l+1.4],[false,r-.6],[false,l+1.4],[true,l-.67]]){
       door.set(d,open)
       door.advance(1)
       assert.equal(clear(l,-s,k),open)
       go(target)
     }
     door.set(d,false)
     door.advance(1)
     trips++
   }
 }
}finally{useDoorCollision(null)}
console.log(probes,'lining sections and',trips,'round trips passed')
