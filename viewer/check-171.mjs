import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {inspectBank} from './bank116.mjs'

await inspectBank('E',[209],['well'])
const parts=new Map()
for(const region of ['bow','well']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.startsWith(region+'.Seamen'))return
   o.material.side=DoubleSide
   parts.set(o.userData.name,o)
 })
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.level==='E'&&d.label==='E Deck · Seamen’s quarters')
assert.equal(leaves.length,1)
const [door]=leaves,{level:k,x,s}=door
const stacks=nav.seamen171
assert.equal(stacks.length,6)
assert.equal(stacks.filter(t=>t[2]<0).length,1)
const aisles=[.29,2.245,4.20]
for(const aisle of aisles){
 const facing=stacks.filter(([,X,S,W,L,d])=>Math.abs(S+d*.645-aisle)<.001)
 assert.equal(facing.length,2)
 assert.equal(facing[0][5],-facing[1][5])
}
for(const [K,X,S,W,L,facing] of stacks){
 assert.equal(K,k)
 assert(W===1.95&&L===.64&&Math.abs(facing)===1)
 assert(S-L/2>-.78+.051&&S+L/2<5.27-.051)
 assert(X-W/2> -8.68+.051&&X+W/2<x-.037)
 assert(door.hx-(X+W/2)>door.w+.21)
 assert(!clear(X,-S,k))
 for(const [,otherX,otherS,otherW,otherL] of stacks){
   if(otherS===S&&otherX===X)continue
   assert(Math.abs(otherS-S)>(L+otherL)/2||Math.abs(otherX-X)>(W+otherW)/2)
 }
 function hit(name,u,v,h,dx,dy,expected){
   const part=parts.get((S<0?'bow':'well')+'.Seamen'+name)
   assert(part,name)
   const ray=new Raycaster(new Vector3(u,h,v),new Vector3(dx,dy,0),0,.42)
   const distance=ray.intersectObject(part,false)[0]?.distance
   assert(Math.abs(distance-expected)<.005,[name,u,v,h,distance,expected])
 }
 for(const i of [-1,1])for(const j of [-1,1]){
   const u=X+i*.944,v=S+j*.288
   hit('171.iron',u+.026,v,floor(u,-v,k)+.10,0,-1,.076)
 }
 for(const tier of [.33,1.23]){
   const H=floor(X,-S,k)+tier,top=tier>1?.216:.159
   hit('171.chalk',X,S,H+.32,0,-1,.15)
   hit('171.chalk',X-.69,S,H+.32,0,-1,.058)
   hit('171.buff',X-.614,S+facing*.317,H+.14,0,-1,.061)
   hit('Edge171.deck',X,S+facing*.296,H+.33,0,-1,.33-top-.014)
   for(const i of [-1,1])for(const j of [-1,1])
     hit('Edge171.iron',X+i*.944,S+j*.288,H+.2,0,-1,.108)
 }
}
useDoorCollision(doors.blocks)
try{
 for(const speed of [1,3,6]){
   const p={level:k,x:4.43,y:-9.55}
   function go(X,S=s){
     const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[X,S,p.x,-p.y])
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
   go(4.43,6.29)
   go(-4.43,6.29)
   go(-4.43)
   go(-3.90)
   swing(true)
   go(-6.07)
   swing(false)
   for(const aisle of aisles){
     go(-6.07,aisle)
     go(-8.28,aisle)
     go(-6.07,aisle)
   }
   go(-6.07)
   swing(true)
   go(-3.90)
   swing(false)
   go(-4.43)
   go(-4.43,6.29)
   go(4.43,6.29)
   go(4.43,9.55)
 }
}finally{useDoorCollision(null)}
console.log('Six seamen’s stacks, 12 tiers, 24 feet, nine aisle returns and three landing walks passed')
