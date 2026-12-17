import {inspectBank} from './bank116.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const ids=[227,228,229,230,231,240,241,242,243,244]
await inspectBank('l',ids,['amidships','after'])
const parts=new Map()
for(const region of ['amidships','after']){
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
 const d=ray.intersectObject(parts.get((origin<128?'amidships.':'after.')+name),false)[0]?.distance
 assert(Math.abs(d-expected)<.004,[name,X,S,H,d,expected])
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const rows=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n')
useDoorCollision(doors.blocks)
try{
 for(const id of ids){
   const [,,k,,...vals]=rows.find(t=>t.startsWith('R36-'+id+',')).split(',')
   const [a,b,l,r,s,x]=vals.map(Number),hand=Math.sign(x)
   // Leave the whole 40 mm overhead below the underside of E Deck.
   for(let j=0;j<=32;j++){
     const station=a+(b-a)*j/32
     assert(floor(x,-station,'E')-floor(x,-station,k)>=2.15+.04+.085,id)
   }
   const door=doors.leaves.find(t=>t.level===k&&Math.hypot(t.x-x,t.s-s)<.001)
   assert.equal(door.label,hand<0?'F Deck · Engineering officers':'F Deck · Assistant engineers')
   const fitted=nav.engineers143.filter(([K,X,S])=>K===k&&X>l&&X<r&&S>a&&S<b)
   assert.deepEqual(fitted.map(t=>t[5]),['Berth','Locker'])
   assert(fitted[1][2]-fitted[1][4]/2>fitted[0][2]+fitted[0][4]/2)
   for(const [,X,S,W,L,kind] of fitted){
     assert(X-W/2>l+.05&&X+W/2<r-.05&&S-L/2>a+.05&&S+L/2<b-.05)
     assert(!clear(X,-S,k))
     const H=floor(X,-S,k),part='Engineer'+kind+'143.'
     if(kind==='Berth'){
       hit(part+'chalk',X,S,H+.7,0,0,-1,.198)
       hit(part+'chalk',X,S-.663,H+.7,0,0,-1,.112,S)
       hit(part+'deck',X-hand*.294,S,H+.63,0,0,-1,.159)
       for(const i of [-1,1]){
         hit(part+'buff',X-hand*.413,S+i*.453,H+.205,hand,0,0,.094,S)
         for(const j of [-1,1]){
           hit(part+'deck',X-hand*j*.283,S+i*.947,H+.85,0,0,-1,.113,S)
         }
       }
     }else{
       hit(part+'deck',X,S,H+.86,0,0,-1,.153)
       hit(part+'buff',X-hand*.346,S-hand*.157,H+.425,hand,0,0,.092,S)
     }
   }
   for(const speed of [1,3,6]){
     const lane=hand*11.09,landing=121.05
     const p={x:lane,y:-landing,level:k}
     function go(X,S=s){
       const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[id,X,S,p.x,-p.y])
     }
     function swing(open){
       if(open){
         assert(!clear(x,-s,k))
         const aim=doors.target({x:p.x,y:floor(p.x,p.y,k)+1.52,z:-p.y},{x:(x-p.x)/Math.hypot(x-p.x,s+p.y),z:(s+p.y)/Math.hypot(x-p.x,s+p.y)},k)
         assert.equal(aim,door)
       }
       doors.set(door,open)
       doors.advance(1)
     }
     const entry=hand*12.30
     go(lane)
     swing(true)
     go(entry)
     // Step past the swept arc before closing or opening the leaf.
     const away=s+Math.sign(s-door.hs)*.80
     go(entry,away)
     assert(Math.hypot(p.x-door.hx,-p.y-door.hs)>door.w+.21)
     swing(false)
     go(entry,fitted[0][2]-.663)
     go(entry,fitted[1][2])
     go(entry,away)
     swing(true)
     go(entry)
     go(lane)
     swing(false)
     go(lane,landing)
   }
 }
}finally{useDoorCollision(null)}
console.log('Ten engineer bays, berth and locker fittings, 30 landing returns passed')
