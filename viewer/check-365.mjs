import assert from 'node:assert/strict'
import {nav,clear,zone,shortcuts,views,useDoorCollision,walk,travelSpeed,floor} from './walk.js'
import {doorSystem} from './doors.js'
import {Vector3} from 'three'
import {cast,name,rows} from './check-250.mjs'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import {evidence} from './evidence.js'
import {stepRoute} from './promenade.js'
const reached=new Set(graph.flatMap(([x,t,k],i)=>k==='j'&&Math.hypot(x/10-1.85,t/10-181.72)<.10?[i]:[]))
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=sys.leaves.filter(d=>d.study===365)
assert.equal(leaves.length,20)
assert.equal(nav.starts365.length,20)
assert.equal(nav.mirrors220.filter(d=>d.owner.includes('.Second365Basin.')&&d.family==='Second-class D washstand').length,20)
for(const [kind,n] of [['Pair',20],['Bath',4],['Basin',20]])assert.equal(nav.fit365.filter(f=>f[1]===kind).length,n)
useDoorCollision(sys.blocks)
let count=0,margin=Infinity
for(const [i,[code,label,x,s]] of nav.starts365.entries()){
 const door=leaves.find(d=>d.label===label)
 const [title]=views[shortcuts.indexOf(code)]
 assert.equal(zone(x,-s,'j'),title)
 assert(evidence(title).links.length>=2&&evidence(title,door).items.some(([key])=>key==='Opening'))
 assert(clear(x,-s,'j'),code)
 assert(!clear(door.x,-door.s,'j'),label)
 const room=atlas.spaces.find(o=>o.name===label&&o.deck==='D')
 const gate=atlas.links.find(o=>o.name===label&&o.kind==='door')
 assert(gate.spaces.includes(room.id)&&room.access.includes(gate.id),code)
 assert(Math.hypot(gate.points[0][1]-door.s,gate.points[0][2]-door.x)<.001)
 assert([...reached].some(i=>graph[i][2]==='j'&&Math.hypot(graph[i][0]/10-x,graph[i][1]/10-s)<.2),code)
 for(const hand of [-1,1]){
   const vx=hand*door.us,vz=-hand*door.ux
   const eye={x:door.x-vx*.36,y:door.z+1.5,z:door.s-vz*.36}
   assert.equal(sys.target(eye,{x:vx,z:vz},'j')?.label,label)
 }
 const fixtures=nav.fit365.filter(([n])=>n===label)
 for(const [index,[,kind,u,t,w,d]] of fixtures.entries()){
   assert(!clear(u,-t,'j'),[label,kind])
   for(const [,,X,T,W,D] of fixtures.slice(index+1))assert(Math.abs(X-u)>(w+W)/2||Math.abs(T-t)>(D+d)/2,[label,kind])
   for(let a=0;a<=90;a++)for(let j=0;j<=80;j++){
     const ang=door.turn*a*Math.PI/180,len=j/80*door.w
     const X=door.hx+len*(door.ux*Math.cos(ang)+door.us*Math.sin(ang))
     const T=door.hs+len*(door.us*Math.cos(ang)-door.ux*Math.sin(ang))
     const gap=Math.hypot(Math.max(0,Math.abs(X-u)-w/2),Math.max(0,Math.abs(T-t)-d/2))
     margin=Math.min(margin,gap-(len>=.49&&len<=.636?.096:.04))
     assert(margin>0,[label,kind,margin])
   }
 }
 sys.set(door,true);sys.advance(1)
 const route=[...nav.routes365[i]]
 // Walk around both stacks to each L-shaped return, not just through the door.
 if(code.includes('B')){
   const t=code[1]==='2'?191.62:192.34
   route.push([x,t,'j'],[Math.sign(x)*10.01,t,'j'])
 }
 for(const line of [route,[...route].reverse()])for(const speed of [1,3,6]){
  const [[x,s,level],...tail]=line,p={x,y:-s,level}
  for(const [u,v] of tail){
   const dx=u-p.x,dy=-v-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*20)
   for(let z=0;z<steps;z++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
   assert(p.level==='j'&&Math.hypot(p.x-u,p.y+v)<.001,JSON.stringify([code,u,v,p]))
  }
  const guides=line.slice(1).map(o=>[...o]),pos={x,y:-s,level}
  for(let j=0;guides.length&&j<900;j++)assert(!stepRoute(pos,guides,.044,speed).blocked,JSON.stringify([code,pos,guides]))
  assert(!guides.length,code)
  count++
 }
 sys.set(door,false);sys.advance(1)
}
console.log('D after rooms',count,'walks, minimum swept margin',margin.toFixed(3))
useDoorCollision(null)
let rays=0
for(const [d,side,S,X,Z,,,,mesh] of rows){
 if(d!=='D'||mesh!=='shell.Lights.glass'||+S<189||+S>198||+S===196)continue
 const x=Math.sign(X)*(+S>196?9.54:10.01),s=+S
 assert(clear(x,-s,'j'),[side,s])
 for(const h of [1.15,1.65]){
   const a=new Vector3(x,floor(x,-s,'j')+h,s),b=a.clone().lerp(new Vector3(+X,+Z,s),1.1)
   for(const hits of [cast(a,b),cast(b,a)]){
     assert(hits.some(t=>name(t)===mesh)&&hits.every(t=>t.object.material.transparent),[side,s,h,hits.map(name)])
     rays++
   }
 }
}
assert.equal(rays,40)
console.log(rays,'D after cabin sightlines')

let probes=0,minimum=Infinity,hull=Infinity
for(const [label,a,b,l,r] of nav.rooms365){
 let samples=0
 for(let i=0;i<10;i++)for(let j=0;j<10;j++){
   const x=l+(.5+i)*(r-l)/10,s=a+(.5+j)*(b-a)/10
   if(!clear(x,-s,'j'))continue
   const p=new Vector3(x,floor(x,-s,'j')+.12,s)
   const down=cast(p,p.clone().add(new Vector3(0,-.30,0))).filter(hit=>name(hit)==='shell.deck')
   const up=cast(p,p.clone().add(new Vector3(0,3,0)))[0]
   assert(down.length===2&&Math.abs(down[0].distance-.12)<.006&&Math.abs(down[1].distance-.24)<.006,
     [label,x,s,down.map(t=>t.distance)])
   assert(up&&up.distance+.12>2.01,[label,x,s,up?.distance,up&&name(up)])
   samples++;probes++;minimum=Math.min(minimum,up.distance+.12)
 }
 assert(samples>2,label)
}
for(const k of [-1,1])for(const [a,b,limit] of [[188.555,195.495,10.96],[196.505,198.96,10.39]]){
 for(let j=0;j<100;j++){
   const s=a+(b-a)*(.5+j)/100,x=k*limit
   const p=new Vector3(x,floor(x,-s,'j')-.12,s)
   const hit=cast(p,p.clone().add(new Vector3(2*k,0,0))).find(t=>name(t)==='Hull | station loft')
   assert(hit&&hit.distance>.07,[x,s,hit?.distance])
   hull=Math.min(hull,hit.distance)
 }
}
console.log('D after rooms',probes,'floor pairs and overheads · minimum headroom',minimum.toFixed(3),'m · minimum underside clearance',hull.toFixed(3),'m')
