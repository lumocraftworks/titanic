import {inspectBank} from './bank116.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const ids=[172,173,174,175,176,182,183,184,185,186,187,188]
await inspectBank('f',ids,['well','bridge'])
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
const rows=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n')
useDoorCollision(doors.blocks)
try{
 for(const id of ids){
   const [,,k,,...vals]=rows.find(t=>t.startsWith('R36-'+id+',')).split(',')
   const [a,b,l,r,s,x]=vals.map(Number),hand=Math.sign(x),wide=r-l>3
   const door=doors.leaves.find(t=>t.level===k&&Math.hypot(t.x-x,t.s-s)<.001)
   assert.equal(door.label,wide?'F Deck · Third-class forward berths':'F Deck · Forward third-class cabin')
   const inside=([K,X,S])=>K===k&&X>l&&X<r&&S>a&&S<b
   const bunks=nav.thirdBerths59.filter(inside),wash=nav.thirdWash59.filter(inside)
   assert.equal(bunks.length,wide?2:1)
   assert.equal(wash.length,wide?1:0)
   for(const [,X,S,W,L] of bunks){
     const dx=wide?Math.sign(S-s):0,ds=wide?0:-hand
     assert.equal(wide?W:L,1.95)
     const pillow=wide&&!(id===188&&dx===1)?dx*hand:1
     for(const tier of [.33,1.23]){
       const H=floor(X,-S,k)+tier,top=tier>1?.216:.159
       function vertical(label,u,v,from,to){
         hit(label,X+dx*u+ds*v,S+ds*u-dx*v,H+from,0,0,-1,from-to,S)
       }
       vertical('ThirdBerth59.chalk',0,0,.32,.17)
       vertical('ThirdBerth59.chalk',pillow*.69,0,.32,.262)
       vertical('ThirdBerth59.buff',pillow*.614,.317,.14,.079)
       vertical('BerthEdge139.deck',0,.296,.33,top+.014)
       for(const i of [-1,1]){
         for(const j of [-1,1])vertical('BerthEdge139.iron',i*.944,j*.288,.2,.092)
         for(const h of [.014,top-.032]){
           const u=i*.886,v=.419
           hit('BerthEdge139.buff',X+dx*u+ds*v,S+ds*u-dx*v,H+h,-ds,dx,0,.1,S)
         }
       }
     }
   }
   for(const [,X,S] of wash){
     const H=floor(X,-S,k)
     const [dx,ds]=id===185?[0,1]:[-hand,0]
     hit('WashMount139.deck',X-dx*.14,S-ds*.14,H+1.2,dx,ds,0,.027)
     hit('WashMount139.buff',X+dx*.205,S+ds*.205,H+1.23,0,0,-1,.136)
     hit('ThirdWash59.chalk',X+dx*.218+ds*.203,S+ds*.218+dx*.203,H+.91,0,0,-1,.14)
   }
   for(const speed of [1,3,6]){
     const lane=hand<0?-4.43:4.23,landing=hand>0?(s<6.6316?-1.41:7.02):s<6.6316?-.30:s<10?9.55:14.32
     const p={x:lane,y:-landing,level:k}
     function go(X,S=s){
       const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[id,X,S,p.x,-p.y])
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
     const entry=x+hand*.97
     go(lane)
     swing(true)
     go(entry)
     swing(false)
     if(wide){
       for(const [,X,S] of bunks){
         go(X)
         go(X,S+Math.sign(s-S)*.65)
         go(X)
       }
       const [,X,S]=wash[0],target=id===185?X:X-hand*.72
       go(target)
       go(target,id===185?S+.72:S)
       go(target)
     }else{
       for(const sign of [-1,1])go(entry,s+sign*.64)
     }
     go(entry)
     swing(true)
     go(lane)
     swing(false)
     go(lane,landing)
   }
 }
}finally{useDoorCollision(null)}
console.log('12 F cabins, 36 tiers and pillow ends, six mounted washstands and 36 live landing returns passed')
