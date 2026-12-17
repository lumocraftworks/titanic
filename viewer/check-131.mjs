import {inspectBank} from './bank116.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

await inspectBank('g',[246,247,248,249,250,251,252],['well','bridge'])
const parts=new Map()
for(const region of ['well','bridge']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
  if(!o.isMesh)return
  o.material.side=DoubleSide
  parts.set(o.userData.name,o)
 })
}
function hit(name,X,S,H,dx,ds,dy,expected,origin=S){
 const ray=new Raycaster(new Vector3(X,H,S),new Vector3(dx,dy,ds),0,.45)
 const d=ray.intersectObject(parts.get((origin<15.24?'well.':'bridge.')+name),false)[0]?.distance
 assert(Math.abs(d-expected)<.004,[name,X,S,H,d,expected])
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(t=>t.label==='G Deck · Third-class room by court')
assert.equal(leaves.length,7)
useDoorCollision(doors.blocks)
try{
 for(const door of leaves){
   const {x,s,level:k}=door,hand=-1,wide=s>16,dir=s<14?-1:1
   const fixtures=nav.fittings63.filter(([K,u,S])=>K===k&&u<0&&(wide?
     Math.abs(S-s)<.8:Math.abs(S-(s+dir*1.0625))<.01&&Math.abs(u-x)<.84))
   const bunks=fixtures.filter(t=>t[5]==='bunk'),wash=fixtures.filter(t=>t[5]==='wash')
   assert.equal(bunks.length,wide?2:1)
   assert.equal(wash.length,wide?1:0)
   for(const [,X,S,W,L] of bunks){
     const dx=wide?-1:0,ds=wide?0:-1
     const D=wide?L:W,A=wide?W:L
     const pillow=wide?1:-dir
     for(const tier of [.33,1.23]){
       const H=floor(X,-S,k)+tier
       function vertical(label,u,v,from,to){
         hit(label,X+dx*u+ds*v,S+ds*u-dx*v,H+from,0,0,-1,from-to,S)
       }
       vertical('CabinBunk63.buff',pillow*.25,D/2-.01,.37,.28)
       vertical('Edge131.deck',0,D/2-.024,.33,.238)
       vertical('CabinBunk63.chalk',0,0,.32,.178)
       vertical('CabinBunk63.chalk',pillow*(A/2-.26),0,.32,.275)
       for(const i of [-1,1]){
         for(const j of [-1,1])vertical('Edge131.iron',i*(A/2-.032),j*(D/2-.032),.2,.092)
         for(const h of [.051,.186]){
           const u=i*(A/2-.08),v=D/2+.1
           hit('Edge131.buff',X+dx*u+ds*v,S+ds*u-dx*v,H+h,-ds,dx,0,.1,S)
         }
       }
     }
   }
   for(const [,X,S] of wash){
     const back=X+hand*.15,H=floor(X,-S,k)
     hit('WashMount131.deck',back+hand*.15,S,H+1.2,-hand,0,0,.027)
     hit('WashMount131.buff',back-hand*.205,S,H+1.23,0,0,-1,.136)
     hit('BasinMirrorWash63.chalk',back-hand*.218,S+.203,H+.91,0,0,-1,.14)
   }
   for(const speed of [1,3,6]){
     const start=wide?3.9:0
     const p={x:wide?-start:x,y:wide?-s-.12:-14.235,level:k}
     function go(u){
       const X=wide?-u:x,S=wide?s+.12:14.235+dir*u
       const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[x,s,X,p.x,-p.y])
     }
     function swing(open){
       if(open){
         assert(!clear(x,-s,k))
         const aim=doors.target({x:p.x,y:floor(p.x,p.y,k)+1.52,z:-p.y},{x:wide?Math.sign(x-p.x):0,z:wide?0:Math.sign(s+p.y)},k)
         assert.equal(aim,door)
       }
       doors.set(door,open)
       doors.advance(1)
     }
     swing(true)
     go(wide?5.53:1.56)
     swing(false)
     go(wide?9.26:2.16)
     go(wide?5.53:1.56)
     swing(true)
     go(start)
     swing(false)
   }
 }
}finally{useDoorCollision(null)}
console.log('Seven G court cabins, 20 tiers and pillow ends, three basin brackets and 21 return walks passed')
