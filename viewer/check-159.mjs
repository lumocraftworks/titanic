import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const bytes=readFileSync('dist/form/stern.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh||!o.userData.name?.startsWith('stern.Aft'))return
 o.material.side=DoubleSide
 parts.set(o.userData.name,o)
})
function hit(name,material,X,S,H,dx,ds,dy,expected){
 const ray=new Raycaster(new Vector3(X,H,S),new Vector3(dx,dy,ds),0,.45)
 const object=parts.get('stern.Aft'+name+'159.'+material)
 assert(object,material)
 const d=ray.intersectObject(object,false)[0]?.distance
 assert(Math.abs(d-expected)<.005,[name,X,S,H,d,expected])
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.level==='l'&&d.label==='F Deck · Aft outboard accommodation')
assert.equal(leaves.length,4)
assert.equal(nav.after159.length,4)
assert.equal(nav.lowerRooms.filter(r=>r[5]==='F Deck · Second-class room').length,64)
// N–O registration on the comparative F sheet, rendered at 13,000 px.
const station=x=>194.0836-(x-1758)*(194.0836-177.6244)/(2550-1758)
useDoorCollision(doors.blocks)
try{
 for(const door of leaves){
   const {x,s,level:k}=door,hand=Math.sign(x)
   const fitted=nav.after159.filter(([K,X,S])=>K===k&&X*hand>0&&Math.abs(S-s)<1.47)
   assert.equal(fitted.length,1)
   const [[,X,S,W,L,head]]=fitted
   assert.equal(head,s<191?-1:1)
   assert(W===.64&&L===1.95)
   assert(Math.abs(S-s)+L/2<1.47-.051&&Math.abs(X)+W/2<8.32-.051)
   assert(Math.abs(X)-W/2>6.70)
   assert(S+L/2<station(1940)||S-L/2>station(1900))
   assert(!clear(X,-S,k))
   for(const tier of [.33,1.23]){
     const H=floor(X,-S,k)+tier,top=tier>1?.216:.159
     hit('Berth','chalk',X,S,H+.32,0,0,-1,.15)
     hit('Berth','chalk',X,S+head*.69,H+.32,0,0,-1,.058)
     hit('Berth','buff',X-hand*.317,S+head*.614,H+.14,0,0,-1,.061)
     hit('Edge','deck',X-hand*.296,S,H+.33,0,0,-1,.33-top-.014)
     for(const i of [-1,1]){
       for(const j of [-1,1])hit('Edge','iron',X+i*.288,S+j*.944,H+.2,0,0,-1,.108)
       for(const h of [.014,top-.032])hit('Edge','buff',X-hand*.419,S+i*.886,H+h,hand,0,0,.1)
     }
   }
   for(const i of [-1,1])for(const j of [-1,1]){
     const u=X+i*.288,v=S+j*.944
     hit('Berth','iron',u+.026,v,floor(u,-v,k)+.1,0,0,-1,.076)
   }
   for(const speed of [1,3,6]){
     const p={level:k,x:hand*1.85,y:-181.72}
     function go(offset,station){
       const X=hand*offset,dx=X-p.x,dy=-station-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+station)<.001&&clear(p.x,p.y,k),[s,X,station,p.x,-p.y])
     }
     function swing(open){
       assert(Math.hypot(p.x-door.hx,-p.y-door.hs)>door.w+.21)
       if(open){
         assert(!clear(x,-s,k))
         assert.equal(doors.target({x:p.x,y:floor(p.x,p.y,k)+1.52,z:s},{x:Math.sign(x-p.x),z:0},k),door)
       }
       doors.set(door,open)
       doors.advance(1)
     }
     go(1.85,181.42)
     go(3.58,181.42)
     go(3.58,s)
     go(3.20,s)
     swing(true)
     go(5.48,s)
     swing(false)
     go(7.22,s)
     go(7.22,S+head*.72)
     go(7.22,S-head*.72)
     go(7.22,s)
     go(5.48,s)
     swing(true)
     go(3.20,s)
     swing(false)
     go(3.58,s)
     go(3.58,181.42)
     go(1.85,181.42)
     go(1.85,181.72)
   }
 }
}finally{useDoorCollision(null)}
console.log('Four aft bays, eight trial tiers, 16 feet and 12 landing returns passed')
