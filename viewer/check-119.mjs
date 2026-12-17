import {inspectBank} from './bank116.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
await inspectBank('g',[177,178,179,215,216,217],['well'])

const bytes=readFileSync('dist/form/well.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh)return
 o.material.side=DoubleSide
 parts.set(o.userData.name,o)
})
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(t=>t.label==='G Deck · Forward third-class cabin')
assert.equal(leaves.length,6)
useDoorCollision(doors.blocks)
try{
 for(const door of leaves){
   const {x,s,level:k,z}=door,hand=Math.sign(x)
   const stacks=nav.thirdBerths59.filter(([K,X,S])=>K===k&&X*hand>0&&Math.abs(S-s)<1.22)
   assert.equal(stacks.length,s>1.66&&s<4.12?2:1)
   const hit=(name,u,t,h,dir,expected,tol=.012)=>{
     const ray=new Raycaster(new Vector3(u,h,t),new Vector3(0,dir,0),0,.35)
     const d=ray.intersectObject(parts.get('well.'+name),false)[0]?.distance
     assert(Math.abs(d-expected)<tol,[name,u,t,h,d,expected])
   }
   for(const offset of [-.42,0,.42]){
     hit('SillSeat119.iron',x+.075,s+offset,z-.1,1,.076,.001)
     assert(z-.024<floor(x+.075,-s-offset,k))
   }
   for(const [,X,S,W,L] of stacks){
     const facing=Math.sign(s-S)
     assert(W===1.95&&L===.64)
     for(const top of [.5,1.4]){
       const H=floor(X,-S,k)+top
       hit('ThirdBerth59.chalk',X,S,H+.15,-1,.15)
       hit('ThirdBerth59.chalk',X+hand*.69,S,H+.15,-1,.058)
       hit('BerthEdge104.deck',X,S+facing*.296,H+.2,-1,top<1?.197:.14)
     }
     assert(!clear(X,-S,k))
   }
   for(const speed of [1,3,6]){
     const p={x:hand*4.23,y:-s,level:k}
     function go(to){
       const delta=to-p.x,time=Math.abs(delta)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.sign(delta)*Math.PI/2,time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-to,p.y+s)<.001&&clear(p.x,p.y,k),[x,s,to,p.x,-p.y])
     }
     function swing(open){
       if(open){
         assert(!clear(x,-s,k))
         const aim=doors.target({x:p.x,y:floor(p.x,p.y,k)+1.52,z:s},{x:Math.sign(x-p.x),z:0},k)
         assert.equal(aim,door)
       }
       doors.set(door,open)
       doors.advance(1)
     }
     swing(true)
     go(hand*6.1)
     swing(false)
     go(hand*7.31)
     go(hand*6.10)
     swing(true)
     go(hand*4.23)
     swing(false)
   }
 }
}finally{useDoorCollision(null)}
console.log('Six forward G cabin sills, sixteen tiers, pillow ends and eighteen berth returns passed')
