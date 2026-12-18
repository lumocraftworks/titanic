// P4 and S4, threshold reservations, the D-40 door and furnishings.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {cast,name} from './check-250.mjs'
import {nav,zone,guidance,shortcuts,views,clear,useDoorCollision,floor,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {routes353} from './routes353.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const space=id=>atlas.spaces.find(o=>o.id===id)
const link=id=>atlas.links.find(o=>o.id===id)

const rows=readFileSync('docs/spaces/d291.csv','utf8').split('\n').map(r=>r.split(','))
const room=atlas.spaces.find(o=>o.name==='D-40'&&o.deck==='D')
const [label,,out,back,a,b,entry]=nav.room353
const door=atlas.links.find(v=>v.kind==='door'&&v.name===label&&v.spaces.includes(room.id))
assert.deepEqual(room.box,[a,b,out,back])
assert.deepEqual(door.points,[['D',entry,out,'d']])
assert(door.spaces.includes('D007'))
const mark=rows.find(r=>r[0]===label)
const station=u=>75.00149-.01664439*u
assert(Math.abs(station(mark[7])-entry)<.001)
assert.deepEqual(mark.slice(9,12),['1','2','inboard'])
assert.equal(nav.mirrors220.filter(o=>o.family==='D-40 washstand').length,1)
assert.equal(link('X1086').kind,'review')
assert.deepEqual(link('X1086').spaces,['D065'])
assert.equal(link('X1664').kind,'open edge')
const hint=(x,s)=>guidance({x,y:-s,level:'d'})
assert.match(hint(4.8,26.47),/Forward down to E/)
assert.match(hint(6.05,26.38),/Port for the racquets/)
assert.match(hint(-6.125,22.5),/Aft past D-40/)
assert.match(hint(6.05,22.5),/Aft past D-41/)
const mouths=atlas.links.filter(o=>o.name==='Forward crossway · alley junction')
assert.equal(mouths.length,4)
for(const {points:[[,s,x]],spaces,width} of mouths){
 assert(clear(x,-s,'d')&&spaces.every(id=>space(id).access.length>1))
 assert(Math.abs(width-.845)<.001)
}
const reviews=atlas.links.filter(o=>o.name.endsWith(' · printed entrance only')&&o.points[0][0]==='D')
// Study 357 fits the last two entrances to the same centre crossing.
assert.equal(reviews.length,0)
const paired=atlas.links.filter(o=>o.points[0][0]==='D'&&['D-38','D-39'].includes(o.name))
assert.equal(paired.length,2)
for(const door of paired){
 assert.equal(door.kind,'door')
 assert.equal(space(door.spaces[0]).name,'Forward crossway between alleys')
}
for(const {name,kind,spaces,points:[[,s,x]]} of atlas.links.filter(o=>/^X(167[89]|168[0-5])$/.test(o.id))){
 const ref=rows.find(r=>name===r[0])
 const metres=ref[2]==='P'?station(ref[7]):74.77324-.01653399*ref[7]
 assert(Math.abs(metres-s)<.20,[name,s,metres])
 assert.equal(kind,'door')
 assert(clear(x,-s,'d')&&spaces.length===2,name)
 for(const id of spaces){
   const [u,v,l,r]=space(id).box
   assert(l<x&&x<r&&(s===u||s===v),[name,id,x,s])
 }
}
const forward=atlas.spaces.filter(o=>o.deck==='D'&&o.kind!=='V'&&o.box[0]<24&&o.box[1]>15.24)
for(const [i,u] of forward.entries())for(const v of forward.slice(i+1)){
 for(const [a,b,l,r] of [u.box,u.returnBox,u.aftBox].filter(Boolean))
 for(const [t,s,x,y] of [v.box,v.returnBox,v.aftBox].filter(Boolean))
   assert(Math.min(b,s)-Math.max(a,t)<.0001||Math.min(r,y)-Math.max(l,x)<.0001,[u.id,v.id])
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const leaves=sys.leaves.filter(d=>d.study===353)
assert.equal(leaves.length,1)
const d=leaves[0]
assert.equal(label,d.label)
assert.equal(door.width,d.w)
assert.equal(nav.fit353.length,5)
for(const [i,[,kind,X,S,w,l]] of nav.fit353.entries()){
 assert(!clear(X,-S,'d'))
 for(const [,,u,v,width,depth] of nav.fit353.slice(i+1))assert(Math.abs(X-u)>(w+width)/2||Math.abs(S-v)>(l+depth)/2,kind)
 const point=h=>new Vector3(X,floor(X,-S,'d')+h,S)
 const objects=cast(point(2.15),point(.06)).map(name)
 assert(objects.some(v=>v?.includes('.D353'+kind.replace(' ',''))),[kind,objects])
 for(const u of [-1,1])for(const v of [-1,1]){
   const dx=(X+u*w/2-d.hx)*d.us*d.turn,ds=(S+v*l/2-d.hs)*d.us
   assert(dx<-.07||ds<-.07||Math.hypot(dx,ds)>d.w+.045,kind)
 }
}
const [,X,Y,,,k]=views[shortcuts.indexOf('D40')]
assert(zone(X,Y,k).includes(label)&&clear(X,Y,k))
let walks=0
useDoorCollision(sys.blocks)
try{
 assert(!clear(out,-entry,'d'))
 sys.set(d,true)
 sys.advance(1)
 assert(clear(out,-entry,'d'))
 for(const path of routes353(nav))for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
   const [[u,s,level],...steps]=route.map(p=>[...p])
   const p={x:u,y:-s,level},m={...p}
   for(const [a,b] of steps){
     const dx=a-m.x,ds=b+m.y,dist=Math.hypot(dx,ds),count=Math.ceil(dist/travelSpeed(speed)/.05)
     for(let i=0;i<count;i++)walk(m,1,0,Math.atan2(dx,-ds),dist/count/travelSpeed(speed),speed)
     assert(Math.hypot(m.x-a,m.y+b)<.001&&m.level===level,JSON.stringify({m,a,b}))
   }
   for(let j=0;steps.length&&j<900;j++)assert(!stepRoute(p,steps,.044,speed).blocked,JSON.stringify([d.label,p,steps]))
   assert(!steps.length)
   walks+=2
 }
}finally{useDoorCollision(null)}
console.log(walks,'directed crossway and D-40 walks')
let samples=0,minimum=Infinity
function probe(X,S,y){
 const p=h=>new Vector3(X,y+h,S)
 const down=cast(p(.07),p(-.07))[0],up=cast(p(.07),p(7))[0]
 assert(down&&Math.abs(down.distance-.07)<.004,[X,S,y,down?.distance,down&&name(down)])
 assert(up&&up.distance+.07>2.00,[X,S,y,up?.distance,up&&name(up)])
 minimum=Math.min(minimum,up.distance+.07)
 samples++
}

for(let X=out+.23;X<back-.23;X+=.12)for(let S=a+.23;S<b-.23;S+=.12){
 if(clear(X,-S,'d'))probe(X,S,floor(X,-S,'d'))
}
for(let X=-12.05;X<12.06;X+=.1)for(const S of [19.69,19.9,20.11]){
 assert(clear(X,-S,'d'),[X,S])
 probe(X,S,floor(X,-S,'d'))
}
const windows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').map(r=>r.split(','))
let rays=0,margin=Infinity
for(const [key,wall,s,eye] of nav.cross353){
 const k=Math.sign(eye)
 const [,x,y,,,level]=views[shortcuts.indexOf('CROSS353'+key)]
 assert(x===eye&&-y===s&&zone(x,y,level).includes(key))
 const [,,,X,Z]=windows.find(([band,side,t])=>band==='D'&&side===(k<0?'port':'starboard')&&+t===s)
 for(const h of [1.15,1.65])for(const du of [-.08,0,.08])for(const dv of [-.06,0,.06]){
   const a=new Vector3(eye,floor(eye,-s,'d')+h,s)
   const b=a.clone().lerp(new Vector3(+X,+Z+dv,s+du),1.15)
   for(const hits of [cast(a,b),cast(b,a)]){
     assert(hits.some(v=>name(v)==='shell.Lights.glass')&&hits.every(v=>v.object.material.transparent),[key,h,du,dv,hits.map(name)])
     rays++
   }
 }
 for(let i=0;i<=32;i++){
   const t=19.44+(a-19.44)*i/32,f=eye+k*.98
   const start=new Vector3(f,floor(f,-t,'d')-.12,t)
   const steel=cast(start,start.clone().add(new Vector3(k,0,0))).find(o=>name(o)==='Hull | station loft')
   assert(steel&&steel.distance>.10,[key,t,steel?.distance])
   margin=Math.min(margin,steel.distance)
 }
}
console.log(samples,'supports and overheads, least headroom',minimum,rays,'sight lines, underside margin',margin)
// Walkable sample points matter only if the route graph actually
// connects them to the landings after the survey is regenerated.
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json','utf8'))
const nearNodes=(x,s,k='d',radius=.25)=>graph.flatMap(([u,v,z],i)=>z===k&&Math.hypot(x-u/10,s-v/10)<radius?[i]:[])
const [source]=nearNodes(-6.125,26.38)
assert(Number.isInteger(source))
const reached=new Set([source])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
for(const key of ['D40','D41','RACKETS','CROSS353P4','CROSS353S4','DARCH337']){
 const [,x,y,,,k]=views[shortcuts.indexOf(key)]
 // The arch lies between the two approach samples, 0.5 m from each.
 const nodes=nearNodes(x,-y,k,key==='DARCH337'?1.25:.25)
 assert(nodes.length&&nodes.every(i=>reached.has(i)),key)
}
