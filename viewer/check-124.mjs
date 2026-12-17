import {inspectBank} from './bank116.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
await inspectBank('i',[5,6,7,47,48,49],['stern'])
// Study 127. Guard both tight rooms separately from the wider group.
await inspectBank('i',[8,50],['stern'],.11)

const bytes=readFileSync('dist/form/stern.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh)return
 o.material.side=DoubleSide
 parts.set(o.userData.name,o)
})
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(t=>t.label==='G Deck · After third-class room')
assert.equal(leaves.length,8)
useDoorCollision(doors.blocks)
try{
 for(const door of leaves){
   const {x,s,level:k}=door,hand=Math.sign(x)
   const [,X,,W,L]=nav.fittings63.find(([K,u,S])=>K===k&&hand*u>0&&Math.abs(S-s)<.001)
   assert(Math.abs(W-.59)<.001&&Math.abs(L-(s<198?1.93:1.88))<.001)
   if(s>198.4){
     assert(Math.abs(Math.abs(x)-3.50)<.001&&Math.abs(Math.abs(X)-4.68)<.001)
     // The 825 mm leaf must still clear the berth at full travel.
     assert(Math.abs(X-x)-W/2-door.w>.055)
   }
   const hit=(name,u,t,h,dir,expected,tol=.012)=>{
     const ray=new Raycaster(new Vector3(u,h,t),new Vector3(0,dir,0),0,.35)
     const d=ray.intersectObject(parts.get('stern.'+name),false)[0]?.distance
     assert(Math.abs(d-expected)<tol,[name,u,t,h,d,expected])
   }
   for(const tier of [.33,1.23]){
     const H=floor(X,-s,k)+tier
     hit('Edge124.deck',X-hand*(W/2-.024),s,H+.32,-1,.082,.002)
     for(const i of [-1,1]){
       for(const j of [-1,1])hit('Edge124.iron',X+j*(W/2-.032),s+i*(L/2-.032),H+.2,-1,.108,.002)
       for(const h of [.051,.186]){
         const ray=new Raycaster(new Vector3(X-hand*.45,H+h,s+i*(L/2-.08)),new Vector3(hand,0,0),0,.2)
         const d=ray.intersectObject(parts.get('stern.Edge124.buff'),false)[0]?.distance
         assert(Math.abs(d-(.45-W/2))<.002)
       }
     }
     hit('CabinBunk63.chalk',X,s,H+.3,-1,.122)
     hit('CabinBunk63.chalk',X,s-hand*(L/2-.26),H+.32,-1,.045)
   }
   assert(!clear(X,-s,k))
   for(const speed of [1,3,6]){
     const p={x:hand*3.08,y:-s,level:k}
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
     go(X-hand*.65)
     swing(false)
     go(X-hand*.55)
     go(X-hand*.65)
     swing(true)
     go(hand*3.08)
     swing(false)
   }
 }
 // Study 127. Recheck the narrowed alley with every room shut, including
 // beside the return wall. Use the same lane as the room approaches.
 for(const sign of [-1,1])for(const speed of [1,3,6]){
   const p={level:'i',x:sign*3.08,y:-198.2}
   for(const goal of [202.22,198.2]){
     const dy=-goal-p.y,time=Math.abs(dy)/travelSpeed(speed),steps=Math.ceil(30*time)
     for(let i=0;i<steps;i++)walk(p,1,0,dy<0?Math.PI:0,time/steps,speed)
     assert(p.level==='i'&&Math.hypot(p.x-sign*3.08,p.y+goal)<.001&&clear(p.x,p.y,'i'))
   }
 }
}finally{useDoorCollision(null)}
console.log('Eight after G cabins, sixteen tiers, pillow ends and twenty-four berth returns and six closed alley returns passed')
