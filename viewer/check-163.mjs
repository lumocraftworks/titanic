import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const bytes=readFileSync('dist/form/well.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh||!o.userData.name?.startsWith('well.Forward'))return
 o.material.side=DoubleSide
 parts.set(o.userData.name,o)
})
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.level==='E'&&['E Deck · Crew washrooms','E Deck · Forward lavatories'].includes(d.label))
assert.equal(leaves.length,5)
for(const [kind,count] of [['Basin',9],['Screen',17],['Closet',14]])
 assert.equal(nav.wash163.filter(r=>r[5]===kind).length,count)
for(const [k,X,S,W,L,kind] of nav.wash163){
 const H=floor(X,-S,k)
 const dx=kind==='Basin'?(S<5?0:1):S<5.3?1:-1,ds=dx?0:-1
 function probe(mat,u,v,h,top){
   const part=parts.get('well.Forward'+kind+'163.'+mat)
   assert(part,kind+mat)
   const ray=new Raycaster(new Vector3(X+u*dx+v*ds,H+h,S+u*ds-v*dx),new Vector3(0,-1,0),0,.46)
   const d=ray.intersectObject(part,false)[0]?.distance
   assert(Math.abs(d-(h-top))<.005,[kind,X,S,u,v,mat,d,h-top])
 }
 assert(!clear(X,-S,k))
 for(const [,x,s,w,l] of nav.wash163){
   if(x===X&&s===S)continue
   assert(Math.abs(x-X)>(W+w)/2||Math.abs(s-S)>(L+l)/2)
 }
 if(kind==='Basin'){
   probe('chalk',.19,.044,1.08,.938)
   probe('buff',0,.044,1.02,.841)
   for(const u of [-.123,.123])probe('buff',u,-.171,1.25,1.092)
   for(const u of [-.225,.225])probe('iron',u,.10,.87,.778)
 }else if(kind==='Closet'){
   probe('chalk',0,-.28,1.96,1.828)
   probe('deck',.193,.05,.57,.434)
   probe('chalk',0,.05,.36,.145)
   probe('iron',0,-.326,1.36,1.277)
 }else probe('deck',0,0,1.97,1.834)
}
useDoorCollision(doors.blocks)
try{
 for(const door of leaves){
   const {x,s,level:k}=door,hand=Math.sign(x)
   const fittings=nav.wash163.filter(([,X,S])=>X*hand>0&&(s<5?S<5.27:s<7?S>5.35&&S<7.32:S>7.32))
   for(const [,X,S,W,L] of fittings)
     assert(Math.hypot(Math.max(0,Math.abs(door.hx-X)-W/2),Math.max(0,Math.abs(door.hs-S)-L/2))>door.w+.035)
   for(const speed of [1,3,6]){
     const p={level:k,x:hand*4.43,y:-9.55}
     function go(offset,station){
       const X=hand*offset,dx=X-p.x,dy=-station-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
       for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+station)<.001&&clear(p.x,p.y,k),[s,X,station,p.x,-p.y])
     }
     function swing(open){
       if(open){
         assert(!clear(x,-s,k))
         assert.equal(doors.target({x:p.x,y:floor(p.x,p.y,k)+1.52,z:s},{x:Math.sign(x-p.x),z:0},k),door)
       }
       doors.set(door,open)
       doors.advance(1)
     }
     go(4.43,s)
     swing(true)
     go(6.07,s)
     swing(false)
     for(const [,X,S,,,kind] of fittings){
       if(kind==='Screen')continue
       if(kind==='Basin'&&s<5){
         go(6.07,S)
         go(7.69,S)
         go(6.07,S)
       }else{
         const aisle=s<5?3.77:s<7?6.78:7.94
         go(6.07,aisle)
         go(Math.abs(X),aisle)
         go(6.07,aisle)
       }
     }
     go(6.07,s)
     swing(true)
     go(4.43,s)
     swing(false)
     go(4.43,9.55)
   }
 }
}finally{useDoorCollision(null)}
console.log('Nine basins, 14 closets, 17 screens, 69 approaches and 15 passage returns passed')

import {inspectBank} from './bank116.mjs'
// Study 460 checks the stepped seamen’s room separately.
await inspectBank('E',[210,211,212,213,214],['well'])
