// Forward of branch 1 the stepped berths must clear both cargo projections.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {nav,clear,zone,shortcuts,views,useDoorCollision,walk,travelSpeed,floor} from './walk.js'
import {evidence} from './evidence.js'
import {doorSystem} from './doors.js'
import {cast,name,rows} from './check-250.mjs'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import {stepRoute} from './promenade.js'

const gate=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=gate.leaves.filter(d=>d.study===367)
assert.equal(leaves.length,4)
assert.equal(nav.starts367.length,4)
assert.equal(nav.mirrors220.filter(d=>d.owner.includes('.Second367Basin.')).length,4)
const at=(x,s,h)=>new Vector3(x,floor(x,-s,'j')+h,s)
let walks=0,sections=0,rays=0,minimum=Infinity,margin=Infinity
const reached=new Set(graph.flatMap(([x,t,k],i)=>k==='j'&&Math.hypot(x/10-1.85,t/10-181.72)<.10?[i]:[]))
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
useDoorCollision(gate.blocks)
for(const [i,[code,label,x,s]] of nav.starts367.entries()){
 const door=leaves.find(d=>d.label===label),k=Math.sign(x)
 const inside=label.endsWith('1A')
 const furniture=nav.fit367.filter(([n])=>n===label)
 assert.equal(furniture.filter(([,kind])=>/pair/i.test(kind)).length,inside?1:2)
 for(const kind of ['Basin','Wardrobe'])assert.equal(furniture.filter(a=>a[1]===kind).length,1)
 for(const [index,[,kind,u,t,w,d]] of furniture.entries()){
   assert(!clear(u,-t,'j'),[label,kind])
   for(const [,,X,T,W,D] of furniture.slice(index+1))assert(Math.abs(X-u)>(w+W)/2||Math.abs(T-t)>(D+d)/2,[label,kind])
   for(let a=0;a<=90;a++)for(let j=0;j<=80;j++){
     const angle=door.turn*a*Math.PI/180,len=j/80*door.w
     const X=door.hx+len*door.ux*Math.cos(angle),T=door.hs-len*door.ux*Math.sin(angle)
     const gap=Math.hypot(Math.max(0,Math.abs(X-u)-w/2),Math.max(0,Math.abs(T-t)-d/2))
     margin=Math.min(margin,gap-(len>=.49&&len<=.636?.096:.04))
     assert(margin>0,[label,kind,margin])
   }
 }
 assert(clear(x,-s,'j')&&!clear(door.x,-door.s,'j'),code)
 for(const sign of [-1,1]){
   const eye={x:door.x,y:door.z+1.50,z:door.s-sign*.36}
   assert.equal(gate.target(eye,{x:0,z:sign},'j')?.label,label)
 }
 gate.set(door,true)
 gate.advance(1)
 // Leave the three other doors shut throughout the entire approach.
 const route=[[1.85*k,181.72,'j'],[1.85*k,178.85,'j'],[3.65*k,178.85,'j'],...nav.routes367[i]]
 for(const speed of [1,3,6])for(const path of [route,[...route].reverse()]){
   const [[u,t,level],...steps]=path,p={x:u,y:-t,level}
   for(const [X,S] of steps){
     const dx=X-p.x,dy=-S-p.y,T=Math.hypot(dx,dy)/travelSpeed(speed)
     for(let j=0,n=Math.ceil(T*20);j<n;j++)walk(p,1,0,Math.atan2(dx,dy),T/n,speed)
     assert(p.level==='j'&&Math.hypot(p.x-X,p.y+S)<.001,JSON.stringify([label,p,X,S]))
   }
   const actor={x:u,y:-t,level}
   for(let n=0;steps.length&&n<1800;n++)assert(!stepRoute(actor,steps,.046,speed).blocked,label)
   assert(!steps.length,label)
   walks+=2
 }
 gate.set(door,false)
 gate.advance(1)
}
useDoorCollision(null)
for(const [label,a,b,l,r] of nav.rooms367){
 let probes=0
 for(let i=0;i<10;i++)for(let j=0;j<10;j++){
   const x=l+(.5+i)*(r-l)/10,s=a+(.5+j)*(b-a)/10
   if(!clear(x,-s,'j'))continue
   const low=cast(at(x,s,.12),at(x,s,-.18)).filter(h=>name(h)==='shell.deck')
   const high=cast(at(x,s,.12),at(x,s,3.1))[0]
   assert(low.length===2&&Math.abs(low[0].distance-.12)<.006&&Math.abs(low[1].distance-.24)<.006,[label,x,s,low.map(t=>t.distance)])
   assert(high&&high.distance+.12>2.01,[label,x,s,high&&name(high)])
   minimum=Math.min(minimum,high.distance+.12)
   probes++;sections++
 }
 assert(probes>3,label)
}
for(const [d,side,S,X,Z,,,,mesh] of rows){
 if(d!=='D'||mesh!=='shell.Lights.glass'||+S!==177.95)continue
 for(const u of [10.43,11.66])for(const h of [1.15,1.65]){
   const x=Math.sign(X)*u
   const a=at(x,+S,h),b=a.clone().lerp(new Vector3(+X,+Z,+S),1.1)
   for(const hits of [cast(a,b),cast(b,a)]){
     assert(hits.some(t=>name(t)===mesh)&&hits.every(t=>t.object.material.transparent),[side,h,hits.map(name)])
     rays++
   }
 }
}
assert.equal(rays,16)
for(const k of [-1,1]){
 for(let j=0;j<=100;j++){
   const s=176.03+(179.295-176.03)*j/100
   const p=at(12.75*k,s,-.12)
   const hit=cast(p,p.clone().add(new Vector3(1.8*k,0,0))).find(t=>name(t)==='Hull | station loft')
   assert(hit&&hit.distance>.23,[k,s,hit?.distance])
 }
 for(const s of [176.35,176.89,177.50]){
   assert(!clear(k*7.49,-s,'j'))
   for(const x of [6.08,8.9032]){
     const hits=cast(at(k*(x-.12),s,1.46),at(k*(x+.12),s,1.46))
     assert.equal(hits.filter(t=>name(t)==='shell.chalk').length,2,[s,k,x,hits.map(name)])
   }
 }
 for(const x of [6.35,7.49,8.67]){
   const hits=cast(at(k*x,177.72,1.42),at(k*x,178.06,1.42))
   assert.equal(hits.filter(t=>name(t)==='shell.chalk').length,2,[k,x,hits.map(name)])
 }
}
console.log('No. 4',walks,'manual and guided walks,',rays,'two-way port rays,',sections,'supported sections, headroom',minimum.toFixed(3),'sweep reserve',margin.toFixed(3))
for(const [code,label,x,s] of nav.starts367){
 const [title,X,Y,,,level]=views[shortcuts.indexOf(code)]
 assert(X===x&&Y===-s&&level==='j'&&zone(x,-s,level)===title,code)
 const room=atlas.spaces.find(o=>o.name===label&&o.deck==='D')
 const link=atlas.links.find(o=>o.name===label&&o.kind==='door')
 const door=leaves.find(o=>o.label===label)
 assert(evidence(title).links.length>=2&&evidence(title,door).items.some(([key])=>key==='Opening'))
 assert(room.kind==='C'&&link.spaces.includes(room.id)&&room.access.includes(link.id),code)
 assert(Math.hypot(link.points[0][1]-door.s,link.points[0][2]-door.x)<.001)
 assert([...reached].some(i=>graph[i][2]==='j'&&Math.hypot(graph[i][0]/10-x,graph[i][1]/10-s)<.2),code)
}
