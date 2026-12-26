// Run in an isolated process. Replace only the outer F trial on the
// child's in-memory routes before walk.js indexes walls and door sweeps.
import nav from '../dist/form/routes.json' with {type:'json'}
import {doorSystem} from '../viewer/doors.js'
import assert from 'node:assert/strict'
const wall=(a,b,l,r)=>nav.obstacles.push(['f',a,b,l,r])
const end=(s,l,r)=>wall(s-.037,s+.037,l,r)
const side=(x,a,b)=>wall(a,b,x-.037,x+.037)
const slab=(a,b,l,r)=>nav.areas.push(['f',a,b,l,r])
const model=nav.leaves.find(x=>x.level==='f'&&Math.abs(x.s-24.0052)<.001&&x.x>6.9&&x.x<7.2)
nav.obstacles=nav.obstacles.filter(([k,a,b,l,r])=>!(k==='f'&&a>=22.13&&b<38.68&&(l>=5.69||r<=-5.69)))
nav.leaves=nav.leaves.filter(d=>!(d.level==='f'&&d.s>=22.13&&d.s<38.68&&Math.abs(d.x)>5.7))
assert(model)
const tests=[],beds=[]
for(const j of [-1,1]){
 const E=(s,l,r)=>end(s,...(j>0?[l,r]:[-r,-l]))
 slab(22.1764,27.6628,...(j>0?[5.75,11.47]:[-11.47,-5.75]))
 slab(27.6628,38.6356,...(j>0?[5.75,12.34]:[-12.34,-5.75]))
 side(j*11.47,22.1764,27.6628)
 E(27.6628,11.47,12.34)
 side(j*12.34,27.6628,38.6356)
 E(38.6356,6.07,12.34)
 E(23.0908,6.07,11.47)
 E(25.834,6.07,8.17)
 E(30.406,6.07,12.34)
 E(34.978,6.07,12.34)
 for(let [a,b] of [[24.0052,27.6628],[28.5772,32.2348],[33.1492,37.7212]]){
   side(j*8.17,a,b)
   side(j*6.07,a,b)
 }
 function berth(x,s,along=false){
   const hx=along?.295:.975,hs=along?.975:.295
   for(const [u,t,w,h] of beds)assert(Math.abs(j*x-u)>hx+w||Math.abs(s-t)>hs+h)
   beds.push([j*x,s,hx,hs])
   wall(s-hs,s+hs,j*x-hx,j*x+hx)
 }
 function door(name,u,s,dir,l,r,d,route=[]){
   const label='F trial '+j+name
   E(s,l,u-.355);E(s,u+.355,r)
   nav.leaves.push({...model,x:j*u,s,ux:j,w:.675,turn:-j*dir,label})
   tests.push({u,s,dir,j,label,d,route})
 }
 for(const [i,s,dir] of [[1,24.0052,1],[2,27.6628,-1],[3,28.5772,1],[4,32.2348,-1],[5,33.1492,1]]){
   door('M'+i,7.12,s,dir,6.07,8.17,s+dir*.97)
   berth(7.12,s+dir*1.485)
 }
 // Temporary turn in the 914.4 mm between upper E and the fixed bath end.
 door('M6',7.12,37.7212,-1,6.07,8.17,36.68)
 berth(7.12,35.33)
 if(j>0){
   door('B4',8.94,37.7212,-1,8.17,12.34,36.50,[[10.97,36.50]])
   berth(9.22,35.33)
   berth(11.27,35.33)
   berth(11.27,37.37)
 }else door('B4',8.94,37.7212,-1,8.17,12.34,36.5)
 // Five stacks in the large forward room.
 door('A',8.88,27.6628,-1,8.17,11.47,26.3,[[9.12,26.3],[9.12,24.65]])
 berth(8.52,25.045,true)
 for(let u of [24.36,25.59,26.21,27.31])berth(10.40,u)
 // The narrower two-frame bays take transverse stacks only.
 for(const [i,s,dir] of [[1,28.5772,1],[2,32.2348,-1],[3,33.1492,1]]){
   door('B'+i,8.94,s,dir,8.17,12.34,s+dir*.91,[[10.97,s+dir*.91]])
   berth(9.22,s+dir*1.48)
   berth(11.27,s+dir*1.48)
   if(i!==2||j<0)berth(11.27,s+dir*.35)
 }
}

const {clear,walk,travelSpeed,floor,useDoorCollision}=await import('./walk.js')
for(const d of nav.leaves.filter(d=>d.label?.startsWith('F trial ')))d.z=floor(d.x,-d.s,'f')
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
let trips=0,targets=0,swings=0
assert.equal(tests.length,22)
assert.equal(beds.length,42)
for(const {u,s,j,dir,label,d,route} of tests){
 const door=sys.leaves.find(o=>o.label===label),approach=s-dir*.4572
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const h of [1.15,1.65]){
   const p={x:j*5.35,y:-23.548,level:'f'}
   function go(x,t){
     const dx=x*j-p.x,dy=-t-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*hz)
     for(let i=0;i<n;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),time/n,speed))
     assert(p.level==='f'&&Math.hypot(p.x-x*j,p.y+t)<.001&&clear(p.x,p.y,'f'),[label,speed,x,t,p.x,-p.y,p.level])
   }
   function swing(open){
     const e={x:p.x,z:-p.y,y:floor(p.x,p.y,'f')+h}
     const distance=Math.hypot(door.x-e.x,s-e.z)
     assert(sys.target(e,{x:(door.x-e.x)/distance,z:(s-e.z)/distance},'f')===door,[label,h,'target',open,p.x,-p.y])
     targets++
     assert(sys.set(door,open,e),[label,h,'swing'])
     for(let i=0;i<40;i++){
       sys.advance(1/90,e)
       assert(clear(p.x,p.y,'f'),[label,h,i,'occupied'])
       swings++
     }
     assert.equal(door.progress,+open,label)
   }
   go(5.35,approach)
   go(u,approach)
   swing(true)
   go(u,d)
   swing(false)
   for(const q of route)go(...q)
   for(const q of route.slice().reverse())go(...q)
   go(u,d)
   swing(true)
   go(u,approach)
   swing(false)
   go(5.35,approach)
   go(5.35,23.548)
   trips++
 }
}
assert.deepEqual([trips,targets,swings],[396,1584,63360])
console.log('493 isolated trial: 22 temporary doors, 42 stack footprints, 396 returns, 1584 targets and 63360 occupied-floor samples')
// Only the existing hull is authoritative in this experiment. Sample
// the two proposed lining depths, allowing 51 mm beyond each axis.
const {meshes,name}=await import('./sightlines457.mjs')
const {Vector3}=await import('three')
const cast=await meshes([],39)
let fallback=0,minimum=Infinity,count=0
for(const k of [-1,1])for(const [a,b,axis,n] of [[22.1764,27.6628,11.47,56],[27.6628,38.6356,12.34,112]]){
 const u=axis+.051
 for(let i=0;i<=n;i++)for(const h of [-.085,.01,.5,1,1.5,2.18,2.23]){
   const s=a-.037+(b-a+.074)*i/n,z=floor(k*u,-s,'f')+h
   const hits=cast(new Vector3(0,z,s),new Vector3(k*15,z,s))
   const shell=hits.find(t=>name(t)==='Hull | station loft'||t.object.parent.userData.name==='Hull | station loft')
   const glass=hits.find(t=>name(t)==='shell.Lights.glass')
   if(!shell){
     assert(glass,[s,h])
     fallback++
   }
   const gap=(shell?.distance??glass.distance-.032)-u
   assert(gap>.2,[s,h,gap])
   minimum=Math.min(minimum,gap)
   count++
 }
}
assert.equal(count,2380)
console.log(count,'hull samples,',fallback,'using the pane allowance. Minimum trial hull clearance mm',Math.round(1000*minimum))
