// Check the two bath returns independently, with every other door closed.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,name} from './check-250.mjs'
import {clear,nav,floor,useDoorCollision,views,zone,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {routes363} from './routes363.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const paths=routes363(),doors=sys.leaves.filter(d=>d.study===363)
assert.equal(paths.length,8)
assert.equal(doors.length,8)
assert.equal(nav.rooms363.length,9)
assert.equal(nav.fit363.length,17)
assert.equal(nav.fit363.filter(r=>r[0]==='Tub').length,4)
assert.equal(nav.fit363.filter(r=>r[0]==='WC').length,5)
let directed=0,margin=Infinity,sections=0,minimum=Infinity
useDoorCollision(sys.blocks)
try{
 for(const [i,d] of doors.entries()){
   assert(!clear(d.x,-d.s,'d'))
   for(const k of [-1,1]){
     const x=d.x+k*d.us*.33,z=d.s-k*d.ux*.33
     assert.equal(sys.target({x,z,y:d.z+1.45},{x:-k*d.us,z:k*d.ux},'d')?.label,d.label)
   }
   for(let j=0;j<=90;j++){
     const a=d.turn*j*Math.PI/180
     const dx=d.ux*Math.cos(a)+d.us*Math.sin(a),ds=d.us*Math.cos(a)-d.ux*Math.sin(a)
     for(let n=0;n<=70;n++){
       const t=d.w*n/70,x=d.hx+t*dx,s=d.hs+t*ds
       for(const [,X,S,w,h] of nav.fit363){
         const r=t>d.w-.22&&t<d.w-.06?.095:.04
         const gap=Math.hypot(Math.max(0,Math.abs(x-X)-w/2),Math.max(0,Math.abs(s-S)-h/2))-r
         assert(gap>0,[d.label,j,n,X,S,gap])
         margin=Math.min(margin,gap)
       }
     }
   }
   sys.set(d,true)
   sys.advance(1)
   assert(clear(d.x,-d.s,'d'))
   assert(!sys.set(d,false,{x:d.x,z:d.s}))
   for(const route of [paths[i],[...paths[i]].reverse()])for(const speed of [1,3,6]){
     const [[x,s,level],...steps]=route,p={x,y:-s,level}
     for(let j=0;steps.length&&j<900;j++)assert(!stepRoute(p,steps,.044,speed).blocked,JSON.stringify([d.label,p,steps]))
     assert.equal(steps.length,0)
     directed++
   }
   sys.set(d,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
for(const [label,a,b,l,r] of nav.rooms363){
 let hits=0
 for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){
   const x=l+.31+(r-l-.62)*i/10,s=a+.31+(b-a-.62)*j/10
   if(!clear(x,-s,'d'))continue
   const y=floor(x,-s,'d'),p=new Vector3(x,y+.12,s)
   const down=cast(p,new Vector3(x,y-.1,s))[0],up=cast(p,new Vector3(x,y+3.5,s))[0]
   assert(down&&Math.abs(down.distance-.12)<.006&&up&&up.distance+.12>2.05,
          JSON.stringify([label,x,s,down?.distance,up?.distance,up&&name(up)]))
   minimum=Math.min(minimum,up.distance+.12)
   hits++;sections++
 }
 assert(hits>=12,[label,hits])
}
for(const s of nav.trunks363)for(const x of [-2.2,-1.1,0,1.1,2.2]){
 const y=floor(x,-s,'d')+1.6
 const wall=cast(new Vector3(x,y,s-.14),new Vector3(x,y,s+.14)).find(t=>name(t)==='shell.chalk')
 assert(wall&&Math.abs(wall.distance-.10)<.002,[x,s,wall?.distance])
}
console.log('D Deck service core ·',directed,'directed returns ·',sections,'clear sections · headroom',minimum.toFixed(3),'m · swing reserve',margin.toFixed(3),'m')
for(const d of doors){
 const gate=atlas.links.find(o=>o.kind==='door'&&o.name===d.label&&o.points[0][0]==='D')
 assert(gate&&Math.hypot(gate.points[0][2]-d.x,gate.points[0][1]-d.s)<.001,d.label)
}
for(const [i,[label,a,b,l,r]] of nav.rooms363.entries()){
 const room=atlas.spaces.find(o=>o.id==='D'+(160+i))
 assert(room.name===label&&room.access.length&&[a,b,l,r].every((x,n)=>room.box[n]===x),label)
}
for(const code of ['DBATH363','LADIES363']){
 const [,x,y,,,level]=views[shortcuts.indexOf(code)]
 assert(clear(x,y,level)&&zone(x,y,level).includes(code==='DBATH363'?'Port bath passage':'Ladies’ lavatory'))
}
