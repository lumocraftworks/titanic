import {inspectBank} from './bank116.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const port=[117,118,119,120,121,122,123,124,125,126,127]
const ids=[...port,...nav.bays558.map(([,id])=>id)]
// The eleven stepped starboard rooms are tested by check-558.
await inspectBank('E',port.filter(i=>i!==127),['after','stern'])
await inspectBank('E',[127],['after','stern'],.15)
const parts=new Map()
for(const region of ['after','stern']){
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
 const d=ray.intersectObject(parts.get((origin<184?'after.':'stern.')+name),false)[0]?.distance
 assert(Math.abs(d-expected)<.004,[name,X,S,H,d,expected])
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const rows=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n')
useDoorCollision(doors.blocks)
try{
 for(const id of ids){
   const [,,k,,...vals]=rows.find(t=>t.startsWith('R36-'+id+',')).split(',')
   const [a,b,l,r,s,x]=vals.map(Number),hand=Math.sign(x),wide=r-l>3&&![125,126,127].includes(id)
   const door=doors.leaves.find(t=>t.level===k&&Math.hypot(t.x-x,t.s-s)<.001)
   assert.equal(door.label,hand<0?'E Deck · Third-class after cabin':'E Deck · After starboard cabin bay')
   const inside=([K,X,S])=>K===k&&X>l&&X<r&&S>a&&S<b
   const bunks=nav.thirdBerths59.filter(inside),wash=nav.thirdWash59.filter(inside)
   const key=door.bay558
   const places=key?nav.bays558.find(row=>row[0]===key)[2]:null
   assert.equal(bunks.length,key?places/2:wide?2:1)
   assert.equal(wash.length,key?nav.stands558.filter(row=>row[0]===key).length:wide?1:0)
   for(const [,X,S,W,L] of bunks){
     const frame=key?nav.frames558.find(([id,x,t])=>key===id&&x===X&&t===S):null
     if(key)assert(frame)
     const dx=frame?frame[3]:wide?Math.sign(S-s):0,ds=frame?frame[4]:wide?0:-hand
     assert.equal(dx?W:L,1.95)
     const pillow=frame?frame[5]:wide?dx*hand:1
     for(const tier of [.33,1.23]){
       const H=floor(X,-S,k)+tier,top=tier>1?.216:.159
       function vertical(label,u,v,from,to){
         hit(label,X+dx*u+ds*v,S+ds*u-dx*v,H+from,0,0,-1,from-to,S)
       }
       vertical('ThirdBerth59.chalk',0,0,.32,.17)
       vertical('ThirdBerth59.chalk',pillow*.69,0,.32,.262)
       vertical('ThirdBerth59.buff',pillow*.614,.317,.14,.079)
       vertical('BerthEdge135.deck',0,.296,.33,top+.014)
       for(const i of [-1,1]){
         for(const j of [-1,1])vertical('BerthEdge135.iron',i*.944,j*.288,.2,.092)
         for(const h of [.014,top-.032]){
           const u=i*.886,v=.419
           hit('BerthEdge135.buff',X+dx*u+ds*v,S+ds*u-dx*v,H+h,-ds,dx,0,.1,S)
         }
       }
     }
   }
   for(const [,X,S] of wash){
     const H=floor(X,-S,k)
     if(nav.transverse501.some(([K,u,t])=>K===k&&u===X&&t===S)){
       const sign=nav.stands558.find(row=>row[0]===key)[3]
       hit('WashMount135.deck',X,S-sign*.14,H+1.2,0,sign,0,.027)
       hit('WashMount135.buff',X,S+sign*.205,H+1.23,0,0,-1,.136)
       hit('ThirdWash59.chalk',X+.203,S+sign*.218,H+.91,0,0,-1,.14)
       continue
     }
     hit('WashMount135.deck',X+hand*.14,S,H+1.2,-hand,0,0,.027)
     hit('WashMount135.buff',X-hand*.205,S,H+1.23,0,0,-1,.136)
     hit('ThirdWash59.chalk',X-hand*.218,S+.203,H+.91,0,0,-1,.14)
   }
   // The branches need a turn from the longitudinal passage. Check 558
   // walks each of them both ways, including through the service recess.
   if(key)continue
   for(const speed of [1,3,6]){
     const lane=hand<0?(s<189.21?-3.70:-3.36):3.74
     const p={x:lane,y:-s,level:k}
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
     swing(true)
     go(entry)
     swing(false)
     if(wide){
       for(const [,X,S] of bunks){
         go(X)
         go(X,S+Math.sign(s-S)*.65)
         go(X)
       }
       if(nav.transverse501.some(([K,u,t])=>K===k&&u===wash[0][1]&&t===wash[0][2])){
         go(wash[0][1])
         go(wash[0][1],wash[0][2]+.80)
         go(wash[0][1])
       }else go(wash[0][1]-hand*.72)
     }else{
       for(const sign of [-1,1])go(entry,(a+b)/2+sign*.64)
     }
     go(entry)
     swing(true)
     go(lane)
     swing(false)
   }
 }
}finally{useDoorCollision(null)}
console.log('22 E cabins, 74 tiers and pillow ends, 14 mounted washstands and 33 port returns passed')
