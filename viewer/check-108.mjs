import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
const parts=new Map()
for(const region of ['shell','after','stern']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name
   if(!o.isMesh||!/^shell\.(chalk|deck|LowerLeaf\.deck)$|^(after|stern)\.(ThirdWash59|ThirdBerth59|BerthEdge104)\./.test(name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.set(name,o)
 })
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const rooms=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n')
let rays=0
useDoorCollision(doors.blocks)
try{
 for(let i=189;i<=208;i++){
   const id='R36-'+i
   const [,,k,,...values]=rooms.find(row=>row.startsWith(id+',')).split(',')
   const [a,b,l,r,s,x,w]=values.map(Number),hand=Math.sign(x)
   const side=s>a&&s<b, dir=side?0:s===a?1:-1
   const door=doors.leaves.find(o=>o.family==='LowerLeaf'&&o.level===k&&Math.hypot(x-o.x,s-o.s)<.001)
   assert(door&&Math.abs(w-door.w)<.001)
   const hit=(name,X,S,h,dx,ds,dy,dist,tolerance=.012)=>{
     rays++
     const ray=new Raycaster(new Vector3(X,floor(X,-S,k)+h,S),new Vector3(dx,dy,ds),0,.5)
     ray.firstHitOnly=true
     assert(parts.has(name),id+' missing '+name)
     const d=ray.intersectObject(parts.get(name),false)[0]?.distance
     assert(dist===null?d===undefined:Math.abs(d-dist)<tolerance,[id,name,X,S,h,dx,ds,dy,d,dist])
   }
   for(let j=0;j<14;j++)for(let i=0;i<12;i++){
     const X=l+(r-l)*(j+.5)/14,S=a+(b-a)*(i+.5)/12
     hit('shell.deck',X,S,.24,0,0,-1,.24)
     hit('shell.chalk',X,S,2,0,0,1,.21)
   }
   for(let i=0;i<26;i++)for(const h of [.12,.5,1.1,1.9,2.08,2.18]){
     const X=l+(r-l)*(i+.5)/26,S=a+(b-a)*(i+.5)/26
     for(const sign of [-1,1]){
       for(const across of [false,true]){
         const edge=across?(sign<0?l:r):(sign<0?a:b)
         const gap=across===side&&sign===(side?-hand:-dir)&&Math.abs(across?S-s:X-x)<.43
         const ray=across?[edge-.2*sign,S,h,sign,0,0]:[X,edge-.2*sign,h,0,sign,0]
         hit('shell.chalk',...ray,gap?(h<2.013?null:.155):.163)
         if(gap&&h<1.96)hit('shell.LowerLeaf.deck',...ray,.2,.13)
       }
     }
   }
   const inside=([K,X,S])=>K===k&&X>l&&X<r&&S>a&&S<b
   const stacks=nav.thirdBerths59.filter(inside)
   assert.equal(stacks.length,r-l<2.7?1:2)
   for(const [,X,S,W] of stacks)for(const h of [.5,1.4]){
     const region=S<184?'after':'stern',bed=region+'.ThirdBerth59.chalk'
     const dx=side?Math.sign(S-s):W>1?dir:0,ds=W>1?0:Math.sign(x-X)
     const head=side?dx*hand:ds?ds*dir:1
     hit(bed,X,S,h+.12,0,0,-1,.12)
     hit(bed,X+.69*dx*head,S+.69*ds*head,h+.19,0,0,-1,.098,.025)
     hit(region+'.BerthEdge104.deck',X+.296*ds,S-.296*dx,h+.15,0,0,-1,h>1?.09:.147)
   }
   const basins=nav.thirdWash59.filter(inside)
   assert.equal(basins.length,side?1:0)
   if(side){
     const [,wash,t]=basins[0]
     hit('stern.ThirdWash59.glass',wash-.26*hand,t,1.72,hand,0,0,.2325)
     hit('stern.ThirdWash59.chalk',wash-.218*hand,t+.204,.96,0,0,-1,.19)
   }
   for(const speed of [1,3,6]){
     const p={x:hand*3.55,y:-(s-dir*.56),level:k}
     function go(X,S){
       const u=X-p.x,v=-S-p.y,time=Math.hypot(u,v)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(u,v),time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[id,X,S,p.x,-p.y])
     }
     if(!side)go(x,s-dir*.56)
     assert(!clear(x,-s,k))
     const target=sign=>doors.target({x:p.x,y:floor(p.x,p.y,k)+1.52,z:-p.y},{x:side?sign*hand:0,z:sign*dir},k)
     assert.equal(target(1),door)
     assert(doors.set(door,true))
     doors.advance(1)
     go(side?hand*5.72:x,s+dir*.90)
     doors.set(door,false)
     doors.advance(1)
     assert(!clear(x,-s,k))
     if(side){
       for(const [,X,S] of stacks){
         go(X,s)
         go(X,S+Math.sign(s-S)*.65)
         go(X,s)
       }
       go(hand*6.48,s)
       go(hand*4.91,s)
     }else{
       for(const [,X,S,W] of stacks){
         go(X+Math.sign(x-X)*.65,S-(W>1?dir*.65:0))
         go(x,s+dir*.90)
       }
     }
     assert.equal(target(-1),door)
     doors.set(door,true)
     doors.advance(1)
     if(!side)go(x,s-dir*.56)
     go(hand*3.55,s-dir*.56)
     doors.set(door,false)
     doors.advance(1)
   }
 }
}finally{useDoorCollision(null)}
console.log('R36-189 to R36-208',rays,'mesh probes and 60 complete fixture round trips passed')
