// Project the No. 5 and 6 edges onto D, independently of the atlas.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,name} from './check-250.mjs'
import {nav,clear,q,zone,shortcuts,views,useDoorCollision,walk,travelSpeed,floor} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const near=(a,b,t=.002)=>Math.abs(a-b)<t
const edge=n=>nav.cargo37.find(r=>r[0]===n)
const fore=edge(5)[7],aft=edge(6)[6],centre=(fore+aft)/2
assert(near(centre,193.43))
assert.equal(nav.rooms368.length,4)
assert.equal(nav.fit368.filter(f=>f[1]==='Pair').length,6)
assert.equal(nav.mirrors220.filter(r=>r.owner.includes('.Inboard368.')).length,4)
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=sys.leaves.filter(d=>d.study===368)
assert.equal(leaves.length,4)
const xyz=(x,s,h)=>new Vector3(x,floor(x,-s,'j')+h,s)
let checked=0,pace=0,minimum=Infinity,margin=Infinity,bulkheads=0
useDoorCollision(sys.blocks)
for(const [i,[code,label,x,s]] of nav.starts368.entries()){
 const leaf=leaves.find(d=>d.label===label)
 const [,a,b,l,r]=nav.rooms368[i]
 assert(near(Math.abs(leaf.s-centre),.40))
 assert(a>=fore+.059&&b<=aft-.059&&b-a>=1.98&&clear(x,-s,'j'))
 assert(!clear(leaf.x,-leaf.s,'j'))
 const furniture=nav.fit368.filter(f=>f[0]===label)
 assert.equal(furniture.filter(f=>f[1]==='Pair').length,x<0?2:1)
 assert.equal(furniture.filter(f=>f[1]==='Basin').length,1)
 for(const [index,[,kind,u,v,w,d]] of furniture.entries()){
   assert(l<u-w/2&&u+w/2<r&&a<v-d/2&&v+d/2<b)
   if(kind==='Pair')assert.equal(d,1.944)
   for(const [,,X,S,W,D] of furniture.slice(index+1))
     assert(Math.abs(X-u)>(W+w)/2||Math.abs(S-v)>(D+d)/2)
   // Bound the sweep including the lever handle on each face.
   for(let deg=0;deg<=90;deg++)for(let j=0;j<=70;j++){
     const turn=leaf.turn*deg*Math.PI/180,t=j*.01
     const dx=leaf.hx+t*leaf.ux*Math.cos(turn)-u
     const ds=leaf.hs-t*leaf.ux*Math.sin(turn)-v
     const gap=Math.hypot(Math.max(0,Math.abs(dx)-w/2),Math.max(0,Math.abs(ds)-d/2))
     margin=Math.min(margin,gap-(j>=49&&j<=64?.096:.04))
     assert(margin>0,[code,kind,deg,j])
   }
 }
 for(const side of [-1,1]){
   const eye={x:leaf.x,y:leaf.z+1.5,z:leaf.s+.36*side}
   assert.equal(sys.target(eye,{x:0,z:-side},'j'),leaf)
 }
 sys.set(leaf,true);sys.advance(1)
 const route=nav.routes368[i]
 for(const path of [route,[...route].reverse()])for(const speed of [1,3,6]){
   const [[u,v,level],...rest]=path,pos={x:u,y:-v,level}
   for(const [X,S] of rest){
     const dx=X-pos.x,dy=-S-pos.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
     const n=Math.ceil(time*20)
     for(let j=0;j<n;j++)walk(pos,1,0,Math.atan2(dx,dy),time/n,speed)
     assert(pos.level==='j'&&Math.hypot(pos.x-X,pos.y+S)<.001,[code,speed,X,S,pos.x,-pos.y])
   }
   const steps=rest.map(pt=>[...pt]),guided={x:u,y:-v,level}
   for(let j=0;steps.length&&j<900;j++)assert(!stepRoute(guided,steps,.044,speed).blocked,code)
   assert.equal(steps.length,0)
   pace++
 }
 sys.set(leaf,false);sys.advance(1)
 let n=0
 for(let j=0;j<=14;j++)for(let k=0;k<=14;k++){
   const X=l+.23+(r-l-.46)*j/14,S=a+.23+(b-a-.46)*k/14
   if(!clear(X,-S,'j'))continue
   const down=cast(xyz(X,S,.12),xyz(X,S,-.22)).filter(h=>name(h)==='shell.deck')
   const up=cast(xyz(X,S,.12),xyz(X,S,3.10))[0]
   assert(down.length===2&&near(down[0].distance,.12,.004)&&near(down[1].distance,.24,.004))
   assert(up&&up.distance+.12>2.02,[code,X,S,up&&name(up)])
   minimum=Math.min(minimum,up.distance+.12)
   n++;checked++
 }
 assert(n>=12)
}
useDoorCollision(null)
for(const [s,hand] of [[fore,1],[aft,-1]]){
 for(let i=-11;i<=11;i++){
   const x=i*.228
   assert(!clear(x,-s+.1*hand,'j'))
   for(const h of [.21,1.15,1.65,2.41]){
     const hits=cast(xyz(x,s-.04*hand,h),xyz(x,s+.08*hand,h))
     assert(hits.some(t=>name(t)==='shell.chalk'&&near(t.distance,.04)),[x,s,h])
     bulkheads++
   }
 }
}
// Distinguish the outboard bath end from the inboard third-class hall.
const plate=c=>q.frameZero+(3405.69-c)*.9144/22.08461
const stop=q.wellStairs.aft.stations[0],hall=q.lower.aftRooms[0]
assert(near(stop,edge(6)[7])&&near(stop-plate(828),.172,.003)&&near(hall-plate(790),.879,.003))
for(const k of [-1,1]){
 for(const u of [1.20,2.24,3.65,5.38,7.21,9.75])for(const h of [.36,1.15,1.65,2.04]){
   const x=k*u,hits=cast(xyz(x,stop-.19,h),xyz(x,stop+.17,h))
   assert(hits.some(t=>name(t)==='shell.chalk'&&Math.abs(t.point.z-stop)<.09),[x,h])
   bulkheads++
 }
 assert(!clear(k*3.65,-stop-.18,'j'))
}
console.log('368',pace,'manual and guided paths,',checked,'slab pairs,',bulkheads,'hatch and boundary probes, minimum headroom',minimum.toFixed(3),'swing reserve',margin.toFixed(3))
const reached=new Set(graph.flatMap(([x,s,k],i)=>k==='j'&&Math.hypot(x/10-1.85,s/10-181.72)<.10?[i]:[]))
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
for(const [code,label,x,s] of nav.starts368){
 const room=atlas.spaces.find(o=>o.name===label&&o.deck==='D')
 const entry=atlas.links.find(o=>o.name===label&&o.kind==='door')
 assert(room&&entry&&entry.spaces.includes('D085')&&room.access.includes(entry.id),label)
 assert.equal(views[shortcuts.indexOf(code)][0],zone(x,-s,'j'))
 assert([...reached].some(i=>graph[i][2]==='j'&&Math.hypot(graph[i][0]/10-x,graph[i][1]/10-s)<.2),code)
}
for(const id of ['D054','D086']){
 const room=atlas.spaces.find(o=>o.id===id)
 assert(room.kind==='V'&&room.access.length===1&&room.returnBox)
 const [a,b,l,r]=room.returnBox
 assert(!clear((l+r)/2,-(a+b)/2,'j'))
}
// Count frames in the exported fit instead of deriving capacity from the inquiry.
let doubles=0,fours=0
for(const study of [364,365,367,368]){
 const berths=new Map()
 for(const [room,kind] of nav['fit'+study]){
   if(/pair$/i.test(kind))berths.set(room,(berths.get(room)||0)+2)
 }
 for(const count of berths.values()){
   assert(count===2||count===4)
   if(count===2)doubles++
   else fours++
 }
}
assert.deepEqual([doubles,fours,doubles+fours,2*doubles+4*fours],[22,16,38,108])
console.log(doubles,'two-berth and',fours,'four-berth cabin candidates · model fit only')
