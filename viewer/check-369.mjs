// D104 opens into the starboard alley. D011 has no walkable return.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {nav,floor,clear,zone,useDoorCollision,views,shortcuts,q} from './walk.js'
import {evidence} from './evidence.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {cast,name} from './check-250.mjs'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const room=id=>atlas.spaces.find(r=>r.id===id)
const link=id=>atlas.links.find(r=>r.id===id)
const [label,a,b,l,r]=nav.rooms369[0]
const return369=room('D104'),opening=link('X1644')
assert.equal(return369.name,label)
assert.equal(return369.kind,'S')
assert.deepEqual(return369.box,[a,b,l,r])
assert.deepEqual(opening.spaces,['D104','D008'])
assert.equal(opening.kind,'door')
assert.equal(b,atlas.spaces.find(s=>s.deck==='D'&&s.name==='D-43').box[0])
assert(!room('D084').access.includes(opening.id))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const d=sys.leaves.find(o=>o.study===369)
assert(d&&d.label===label&&d.level==='d')
const near=(u,v)=>Math.abs(u-v)<.002
assert(near(d.x,r)&&near(d.s,opening.points[0][1])&&near(d.x,opening.points[0][2]))
assert(Math.abs(d.s-(74.77324-.01653399*2865.5))<.01)
const [title,x,y,,,level]=views[shortcuts.indexOf('RETURN369')]
assert.equal(level,'d')
assert.equal(zone(x,y,level),'D Deck · '+label)
assert.equal(title,zone(x,y,level))
assert(evidence(title).links.length>=2&&evidence(title,d).items.some(([key])=>key==='Opening'))
// Inspect the static export before the viewer binds the operable leaf.
// Both jambs must be free of leftover alley rails and solid wall panels.
for(const h of [.95,1.15,1.65])for(const shift of [-.24,0,.24]){
 const p=u=>new Vector3(u,d.z+h,d.s+shift)
 for(const k of [-1,1]){
   const hits=cast(p(d.x+k*.31),p(d.x-k*.31))
   assert(hits.length&&hits.every(t=>name(t).includes('BathLeaf363')),[h,k,shift,hits.map(name)])
 }
}

let walks=0,probes=0,minimum=Infinity
useDoorCollision(sys.blocks)
try{
 assert(!clear(d.x,-d.s,'d'))
 for(const k of [-1,1])assert.equal(sys.target({x:d.x+k*.33,y:d.z+1.48,z:d.s},{x:-k,z:0},'d')?.label,label)
 sys.set(d,true)
 sys.advance(1)
 assert(clear(d.x,-d.s,'d')&&!sys.set(d,false,{x:d.x,z:d.s}))
 for(const path of nav.routes369)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
   const [[u,t,level],...steps]=route,p={x:u,y:-t,level}
   for(let j=0;steps.length&&j<300;j++)assert(!stepRoute(p,steps,.044,speed).blocked,JSON.stringify({p,steps}))
   assert.equal(steps.length,0)
   walks++
 }
 for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){
   const x=l+.32+i*(r-l-.64)/10,s=a+.32+j*(b-a-.64)/10
   if(!clear(x,-s,'d'))continue
   const point=h=>new Vector3(x,floor(x,-s,'d')+h,s)
   const down=cast(point(.12),point(-.16))[0],up=cast(point(.12),point(3.6))[0]
   assert(down&&near(down.distance,.12)&&up&&up.distance+.12>2.1,[x,s,down?.distance,up?.distance])
   minimum=Math.min(minimum,up.distance+.12)
   probes++
 }
 assert(probes>=90)
 sys.set(d,false)
 sys.advance(1)
}finally{useDoorCollision(null)}
// The former atlas review point is a continuous wall to the cross passage.
for(const x of [3.3,3.9,4.52,5.08])for(const h of [.27,1.15,1.65,2.25]){
 const y=floor(x,-a,'d')+h
 const hit=cast(new Vector3(x,y,a-.27),new Vector3(x,y,a+.27))[0]
 assert(hit&&name(hit)==='shell.chalk'&&near(hit.distance,.23))
}
assert.equal(walks,6)
const trunk=room('D011')
assert.equal(trunk.kind,'V')
assert.equal(link('X1654').kind,'review')
const [low,high,axis,datum,rx,rs,webs]=nav.uptake369
assert(near(rx,19*.3048/2)&&near(rs,24.5*.3048/2*Math.hypot(1,1/6)))
assert.equal(axis,q.funnels[0])
assert.deepEqual(webs,[-1.82,0,1.82])
const [u,v,g,w]=nav.trunks363
const [,,left,right]=trunk.box
for(const h of [low+.25,high-.25]){
 const s=axis+(h-datum)/6
 assert(s-rs>v+.04&&s+rs<g-.04&&rx<Math.min(right,-left)-.04)
 for(const [X,S] of [[rx,0],[-rx,0],[0,rs],[0,-rs]]){
   const hit=cast(new Vector3(0,h,s),new Vector3(X*1.1,h,s+S*1.1))[0]
   assert(hit&&name(hit).includes('Uptake369')&&near(hit.distance,Math.hypot(X,S)),[X,S,hit&&name(hit)])
 }
}
for(const s of [(u+v)/2,(g+w)/2])for(const x of webs){
 assert(!clear(x,-s,'d'))
 const point=(x,h)=>new Vector3(x,h,s)
 const web=cast(point(x-.2,low+.5),point(x+.2,low+.5))[0]
 assert(web&&name(web)==='shell.chalk'&&near(web.distance,.16))
 const collar=cast(point(x-.2,high-.107),point(x,high-.107))[0]
 assert(collar&&name(collar).includes('Trunks369'))
}
// Keep this envelope at D. A straight continuation to C reaches the
// inner boundary of four cabin boxes, despite clear walking positions.
const conflicts=[]
let sections=0
for(const [k,h] of [['C',high],['d',(low+high)/2],['E',low]]){
 const s=axis+(h-datum)/6
 for(const [room,a,b,l,r,level] of nav.accommodation){
   if(k!==level)continue
   const offset=Math.max(0,a-s,s-b)/rs
   if(offset>=1)continue
   const overlap=rx*Math.sqrt(1-offset*offset)-Math.max(l,-r,0)
   if(overlap>0)conflicts.push([room,Math.round(overlap*1000)])
 }
 for(let i=-29;i<=29;i++)for(let j=-38;j<=38;j++){
   if(Math.hypot(i/10/rx,j/10/rs)>1)continue
   assert(!clear(i/10,-s-j/10,k),[k,i,j])
   sections++
 }
}
assert.deepEqual(conflicts.sort(),[['C-49',89],['C-51',96],['C-56',89],['C-58',96]])
console.log(sections,'C/D/E projected points, C lining conflicts in mm',conflicts)
const reached=new Set(graph.flatMap(([x,s,k],i)=>k==='d'&&Math.hypot(x/10-6.05,s/10-26.38)<.14?[i]:[]))
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
assert([...reached].some(i=>graph[i][2]==='d'&&Math.hypot(graph[i][0]/10-x,graph[i][1]/10+y)<.16))
assert(!graph.some(([x,s,k])=>k==='d'&&x/10>left&&x/10<right&&s/10>u&&s/10<w))
console.log(walks,'D-43 return walks,',probes,'floor and ceiling sections, minimum',minimum.toFixed(3),'m. No D011 passage.')
