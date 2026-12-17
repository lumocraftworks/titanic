import {inspectBank} from './bank116.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

await inspectBank('h',[1,2,3,4,43,44,45,46],['stern'])
const bytes=readFileSync('dist/form/stern.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh)return
 o.material.side=DoubleSide
 parts.set(o.userData.name,o)
})
function hit(name,X,S,H,dx,ds,dy,expected){
 const ray=new Raycaster(new Vector3(X,H,S),new Vector3(dx,dy,ds),0,.45)
 const d=ray.intersectObject(parts.get('stern.'+name),false)[0]?.distance
 assert(Math.abs(d-expected)<.004,[name,X,S,H,d,expected])
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(t=>t.label==='F Deck · After third-class room')
assert.equal(leaves.length,8)
useDoorCollision(doors.blocks)
try{
 for(const door of leaves){
   const {x,s,level:k}=door,hand=Math.sign(x),wide=s<198
   const fixtures=nav.fittings63.filter(([K,u,S])=>K===k&&hand*u>0&&Math.abs(S-s)<.99)
   const bunks=fixtures.filter(t=>t[5]==='bunk'),wash=fixtures.filter(t=>t[5]==='wash')
   assert.equal(bunks.length,wide?2:1)
   assert.equal(wash.length,wide?1:0)
   for(const [,X,S,W,L] of bunks){
     const dx=wide?Math.sign(S-s):0,ds=wide?0:-hand
     const D=wide?L:W,A=wide?W:L
     const pillow=wide?dx*hand:1
     for(const tier of [.33,1.23]){
       const H=floor(X,-S,k)+tier
       function vertical(label,u,v,from,to){
         hit(label,X+dx*u+ds*v,S+ds*u-dx*v,H+from,0,0,-1,from-to)
       }
       vertical('Edge129.deck',0,D/2-.024,.33,.238)
       vertical('CabinBunk63.chalk',0,0,.32,.178)
       vertical('CabinBunk63.chalk',pillow*(A/2-.26),0,.32,.275)
       for(const i of [-1,1]){
         for(const j of [-1,1])vertical('Edge129.iron',i*(A/2-.032),j*(D/2-.032),.2,.092)
         for(const h of [.051,.186]){
           const u=i*(A/2-.08),v=D/2+.1
           hit('Edge129.buff',X+dx*u+ds*v,S+ds*u-dx*v,H+h,-ds,dx,0,.1)
         }
       }
     }
   }
   for(const [,X,S] of wash){
     const back=X+hand*.15,H=floor(X,-S,k)
     hit('WashMount129.deck',back+hand*.15,S,H+1.2,-hand,0,0,.027)
     hit('WashMount129.buff',back-hand*.205,S,H+1.23,0,0,-1,.136)
     hit('BasinMirrorWash63.chalk',back-hand*.218,S+.203,H+.91,0,0,-1,.14)
   }
   for(const speed of [1,3,6]){
     const p={x:hand*3.08,y:-s,level:k}
     function go(u){
       const X=hand*u,delta=X-p.x,time=Math.abs(delta)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.sign(delta)*Math.PI/2,time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+s)<.001&&clear(p.x,p.y,k),[x,s,X,p.x,-p.y])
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
     go(4.48)
     swing(false)
     go(wide?5.96:4.98)
     go(4.48)
     swing(true)
     go(3.08)
     swing(false)
   }
 }
}finally{useDoorCollision(null)}
console.log('Eight F cabins, 24 tiers and pillow ends, four basin brackets and 24 return walks passed')
