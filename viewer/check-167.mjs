import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map()
for(const region of ['well','bridge','shell']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name
   if(!o.isMesh||!(/^(bridge\.Linen(Drying|Bin|Shelf)167\.|well\.ForwardBasin163\.iron$|shell\.chalk$)/.test(name)))return
   o.material.side=DoubleSide
   if(name==='shell.chalk'){
     o.geometry.boundsTree=new MeshBVH(o.geometry)
     o.raycast=acceleratedRaycast
   }
   parts.set(name,o)
 })
}

function hit(name,x,s,h,dx,ds,dz,target,tol=.004){
 const obj=parts.get(name)
 assert(obj,name)
 const ray=new Raycaster(new Vector3(x,h,s),new Vector3(dx,dz,ds),0,.47)
 ray.firstHitOnly=true
 const dist=ray.intersectObject(obj,false)[0]?.distance
 assert(Math.abs(dist-target)<tol,[name,x,s,h,dist,target])
}

// Check the mounting plates and pipe against the exported lining. Probe
// each end from behind, then approach the actual wall from the room.
const basins=nav.wash163.filter(t=>t[5]==='Basin')
assert.equal(basins.length,9)
for(const [k,X,S] of basins){
 const dx=S<5?0:1,ds=S<5?-1:0,H=floor(X,-S,k)
 for(const u of [-.225,0,.225]){
   const x=X+u*dx,s=S+u*ds,h=H+(u===0?.567:.49)
   hit('well.ForwardBasin163.iron',x-.30*ds,s+.30*dx,h,ds,-dx,0,.025,.0015)
   // At 9.08 m the existing 80 mm transverse wall backs the inner two
   // basins on each side. Their plates and pipes seat 3 mm into it.
   const half=S>5&&Math.abs(x)<7.85?.040:.037
   hit('shell.chalk',x-.15*ds,s+.15*dx,h,-ds,dx,0,.312-.15-half,.0015)
 }
}

const fixtures=nav.linen167
assert.equal(fixtures.length,6)
for(const kind of ['Drying','Shelf','Bin'])assert.equal(fixtures.filter(t=>t[5]===kind).length,2)
for(const [k,X,S,W,L,kind] of fixtures){
 assert.equal(k,'f')
 assert(-X+W/2<12.82-.051&&-X-W/2>6.051)
 assert(!clear(X,-S,k))
 for(const [,x,s,w,l] of fixtures){
   if(x===X&&s===S)continue
   assert(Math.abs(X-x)>(W+w)/2||Math.abs(S-s)>(L+l)/2)
 }
 const U=L/2-.065,V=W/2-.065,H=floor(X,-S,k)
 const part='bridge.Linen'+kind+'167.'
 for(const i of [-1,1])for(const j of [-1,1]){
   const x=X+i*V,s=S+j*U
   hit(part+'iron',x+.041,s,floor(x,-s,k)+.11,0,0,-1,.087)
 }
 if(kind==='Drying'){
   assert(S-L/2>38.82&&S+L/2<47.35)
   for(let i=-3;i<=3;i++)hit(part+'deck',X,S+i*.194,H+2.06,0,0,-1,.215)
   for(const sign of [-1,1])hit(part+'iron',X+sign*(V-.04),S,H+2.06,0,0,-1,.208)
 }else if(kind==='Shelf'){
   assert(S-L/2>50.8&&S+L/2<55.88)
   for(let i=0;i<5;i++)hit(part+'deck',X,S,H+.36+i*.42,0,0,-1,.164)
 }else{
   assert(S-L/2>47.95&&S+L/2<50.8)
   hit(part+'deck',X,S,H+.32,0,0,-1,.167)
   for(const j of [-1,1])hit(part+'iron',X,S+j*(U+.047),H+.96,0,0,-1,.154)
 }
}

const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(t=>t.level==='f'&&Math.abs(t.x+6)<.001&&t.s>38.82&&t.s<55.88)
assert.equal(leaves.length,2)
useDoorCollision(doors.blocks)
try{
 for(const door of leaves){
   const {level:k,s,x}=door
   for(const speed of [1,3,6]){
     const p={level:k,x:-5.155,y:-42.45}
     function go(offset,station){
       const X=-offset,dx=X-p.x,dy=-station-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+station)<.001&&clear(p.x,p.y,k),[s,X,station,p.x,-p.y])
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
     go(5.155,s)
     go(4.85,s)
     swing(true)
     go(7.15,s)
     swing(false)
     if(s<47.35){
       for(const end of [39.97,46.20]){
         go(12.35,s)
         go(12.35,end)
         go(8.1,end)
         go(8.1,s)
       }
     }else{
       for(const center of [8.55,10.92]){
         go(7.15,50.24)
         go(center-.99,50.24)
         go(center-.99,48.40)
         go(center+.99,48.40)
         go(center+.99,50.24)
         go(7.15,50.24)
       }
       go(12.27,50.24)
       go(12.27,55.28)
       go(12.27,53.34)
       go(10.60,53.34)
       go(10.60,55.28)
       go(10.60,s)
     }
     go(7.15,s)
     swing(true)
     go(4.85,s)
     swing(false)
     go(5.155,s)
     go(5.155,42.45)
   }
 }
}finally{useDoorCollision(null)}
console.log('Six linen units, 24 feet, 27 basin contacts and six landing returns passed')

import {inspectBank} from './bank116.mjs'
await inspectBank('f',[253, 254, 255, 256, 257],['bridge','amidships'])
