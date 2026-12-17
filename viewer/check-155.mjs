import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const bytes=readFileSync('dist/form/amidships.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh||!o.userData.name?.startsWith('amidships.Waiters'))return
 o.material.side=DoubleSide
 parts.set(o.userData.name,o)
})
function hit(name,X,S,H,dx,ds,dy,expected){
 const ray=new Raycaster(new Vector3(X,H,S),new Vector3(dx,dy,ds),0,.45)
 const d=ray.intersectObject(parts.get('amidships.Waiters'+name),false)[0]?.distance
 assert(Math.abs(d-expected)<.005,[name,X,S,H,d,expected])
}
// Study 50 scale on the comparative E plate at 6500 px width.
const station=x=>120.0172-(x-2615)*(141.0484-120.0172)/(2615-2103)
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.level==='E'&&d.x<0&&d.s>75.08&&d.s<86&&Math.abs(d.x+7.0754)<.001)
assert.equal(leaves.length,2)
assert.equal(nav.waiters155.length,14)
useDoorCollision(doors.blocks)
try{
 for(const door of leaves){
   const {level:k,x,s}=door
   const stacks=nav.waiters155.filter(([K,X,S])=>K===k&&Math.abs(S-s)<2.73)
   assert.equal(stacks.length,s<80?8:6)
   for(const [,X,S,W,L,facing] of stacks){
     assert(W===1.95&&L===.64&&Math.abs(facing)===1)
     assert(S-L/2>station(3903)&&S+L/2<station(3410))
     assert(Math.abs(S-station(3529))>L/2+.04)
     assert(Math.abs(S-s)+L/2<2.73-.051&&X-W/2> -13.449&&X+W/2<x-.041)
     assert(door.hx-(X+W/2)>door.w+.21)
     assert(!clear(X,-S,k))
     for(const i of [-1,1])for(const j of [-1,1]){
       const u=X+i*.944,v=S+j*.288
       hit('155.iron',u+.026,v,floor(u,-v,k)+.10,0,0,-1,.076)
     }
     for(const tier of [.33,1.23]){
       const H=floor(X,-S,k)+tier,top=tier>1?.216:.159
       hit('155.chalk',X,S,H+.32,0,0,-1,.15)
       hit('155.chalk',X-.69,S,H+.32,0,0,-1,.058)
       hit('155.buff',X-.614,S+facing*.317,H+.14,0,0,-1,.061)
       hit('Edge155.deck',X,S+facing*.296,H+.33,0,0,-1,.33-top-.014)
       for(const i of [-1,1]){
         for(const j of [-1,1])hit('Edge155.iron',X+i*.944,S+j*.288,H+.2,0,0,-1,.108)
         for(const h of [.014,top-.032])hit('Edge155.buff',X+i*.886,S+facing*.419,H+h,0,-facing,0,.1)
       }
     }
   }
   for(const speed of [1,3,6]){
     const p={level:k,x:-5.78,y:-s}
     function go(X,S=s){
       const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[s,X,S,p.x,-p.y])
     }
     function swing(open){
       if(open){
         assert(!clear(x,-s,k))
         assert.equal(doors.target({x:p.x,y:floor(p.x,p.y,k)+1.52,z:s},{x:Math.sign(x-p.x),z:0},k),door)
       }
       assert(Math.hypot(p.x-door.hx,-p.y-door.hs)>door.w+.21)
       doors.set(door,open)
       doors.advance(1)
     }
     swing(true)
     go(-8.2254)
     swing(false)
     go(-10.99)
     for(const [,X,S,W,L,facing] of stacks){
       const end=S+facing*.69
       go(-10.99,end)
       go(X-.69,end)
       go(X+.69,end)
       go(-10.99,end)
     }
     go(-10.99)
     go(-8.2254)
     swing(true)
     go(-5.78)
     swing(false)
   }
 }
}finally{useDoorCollision(null)}
console.log('Two E crew bays, 28 tiers, 42 head-to-foot walks and six passage returns passed')
