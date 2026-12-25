// Verify both ends of the new stern corridors. Do not connect them to the peak ladder.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,hull,vertical} from './check-335.mjs'
import {nav,floor,walk,travelSpeed,clear,useDoorCollision,views,zone,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.study===370)
assert.equal(leaves.length,2)
assert.equal(nav.mirrors220.filter(d=>d.owner.includes('BasinMirror370')).length,2)
const station=x=>198.96+(1675-x)*7.79/401
assert(Math.abs(station(750)-217)<.08)
assert(Math.abs(station(590)-220)<.08)
const at=(x,s,h)=>new Vector3(x,floor(x,-s,'V')+h,s)
let walks=0,sections=0,head=Infinity,margin=Infinity,sweep=Infinity
useDoorCollision(doors.blocks)
for(const [i,[key,label,x,t]] of nav.starts370.entries()){
 const k=Math.sign(x)
 const d=leaves.find(o=>o.label===label)
 const [title]=views[shortcuts.indexOf(key)]
 assert.equal(zone(x,-t,'V'),title)
 assert(evidence(title,d).links.length>=3)
 assert(clear(x,-t,'V')&&!clear(x,-d.s,'V'))
 for(const h of [-1,1]){
   assert.equal(doors.target({x,y:d.z+1.45,z:d.s-.41*h},{x:0,z:h},'V'),d)
 }
 const furniture=nav.fit370.filter(([n])=>n===label)
 assert.equal(furniture.length,3)
 for(const [,kind,u,s,w,b] of furniture){
   assert(!clear(u,-s,'V'),kind)
   for(let n=0;n<=90;n++)for(let j=0;j<=70;j++){
     const angle=n*d.turn*Math.PI/180,r=j*d.w/70
     const dx=d.hx+d.ux*r*Math.cos(angle)-u,ds=d.hs-d.ux*r*Math.sin(angle)-s
     const gap=Math.hypot(Math.max(0,Math.abs(dx)-w/2),Math.max(0,Math.abs(ds)-b/2))
     sweep=Math.min(sweep,gap-(r>=.48&&r<=.65?.096:.04))
   }
 }
 assert(sweep>0,[label,sweep])
 doors.set(d,true)
 doors.advance(1)
 const path=nav.routes370[i]
 for(const line of [path,[...path].reverse()])for(const speed of [1,3,6]){
   const [[u,s,level],...marks]=line,p={x:u,y:-s,level}
   for(const [X,S] of marks){
     const dx=X-p.x,dy=-S-p.y,length=Math.hypot(dx,dy),n=Math.ceil(length/(travelSpeed(speed)*.05))
     for(let j=0;j<n;j++)walk(p,1,0,Math.atan2(dx,dy),length/n/travelSpeed(speed),speed)
     assert(Math.hypot(X-p.x,S+p.y)<.001&&p.level===level,JSON.stringify({label,X,S,p}))
   }
   walks++
 }
 doors.set(d,false)
 doors.advance(1)
 // Include both steps of the taper, at the outer face of the lining.
 for(let n=0;n<=170;n++){
   const s=215.75+n*.025,u=k*(s<=219.34?3.60:3.06)
   const z=floor(u,-s,'V')-.115
   const skin=cast(new Vector3(0,z,s),new Vector3(10*k,z,s)).find(hull)
   assert(skin)
   margin=Math.min(margin,Math.abs(skin.p.x)-Math.abs(u))
   for(const v of [1.46,1.82,2.1,2.29,2.56,2.86,3.22]){
     if(!clear(v*k,-s,'V'))continue
     const X=k*v,H=floor(X,-s,'V')
     const hits=vertical(X,s,H-.14,H+3)
     for(const h of [0,-.115])assert(hits.some(o=>o.id==='shell.deck'&&Math.abs(o.p.y-H-h)<.006),[X,s,h])
     const up=hits.find(o=>o.p.y>H+.065)
     assert(up&&up.p.y-H>1.91,[X,s,up?.id])
     head=Math.min(head,up.p.y-H)
     sections++
   }
 }
 for(const s of [216.35,216.6,217.5,218.5,219.5]){
   assert(!clear(k*.45,-s,'V'))
   assert(cast(at(k*1.32,s,1.4),at(k*.92,s,1.4)).some(o=>o.id==='shell.chalk'))
 }
}
useDoorCollision(null)
assert(margin>.12&&sections>400,[margin,sections])
console.log('Stern D',walks,'walks',sections,'sections', {margin,sweep,head})
const link=id=>atlas.links.find(o=>o.id===id)
for(const id of ['X202','X203','X1066'])assert.equal(link(id).kind,'review')
assert.deepEqual(link('X1538').points.map(p=>p[0]),['E','C'])
const connected=new Set([graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)])
for(const i of connected)for(const j of graph[i].slice(4))connected.add(j)
const reached=[...connected].map(i=>graph[i])
let cabins=0,places=0,two=0
for(const study of [364,365,367,368,369,370]){
 for(const [code,label,x,s] of nav['starts'+study]){
   const [title,,,,,k]=views[shortcuts.indexOf(code)]
   const door=nav.leaves.find(d=>d.study===study&&d.label===label)
   assert(door&&evidence(title,door).items.some(([name])=>name==='Opening'),code)
   assert(reached.some(([u,t,l])=>l===k&&Math.hypot(u/10-x,t/10-s)<.22),code)
   if(!label.startsWith('Second-class cabin'))continue
   const pairs=nav['fit'+study].filter(([n,kind])=>n===label&&/pair/i.test(kind)).length
   assert(pairs===1||pairs===2)
   cabins++
   places+=pairs*2
   if(pairs===1)two++
 }
}
assert.deepEqual([cabins,two,places],[38,21,110])
assert(!reached.some(([u,s,k])=>k==='V'&&s>=2161&&Math.abs(u)<10))
console.log(cabins,'candidate cabins with',places,'modeled places. No D ladder shortcut.')

// Keep the four inferred boundaries distinct from registered moving doors.
// A nearby sample alone cannot tell an open crossing from a fitted door.
const assemblies=new Set((await import('node:fs')).readFileSync('docs/spaces/doors32.csv','utf8').match(/\bX\d+(?=,)/g))
const gateMarks=atlas.links.filter(o=>o.kind==='door'&&o.points.some(([k])=>k==='D'))
assert.deepEqual(gateMarks.filter(o=>!assemblies.has(o.id)),[])
const inferred=['X815','X816','X817','X818'].map(link)
for(const o of inferred){
 const [,s,x]=o.points[0]
 const z=floor(x,-s,'d')
 assert.equal(o.kind,'open edge')
 assert(!assemblies.has(o.id))
 for(const offset of [-.4,0,.4])assert(clear(x,-s+offset,'d'))
 for(const h of [.18,1.15,1.65,1.94]){
   const p=t=>new Vector3(x,z+h,t)
   assert.equal(cast(p(s-.46),p(s+.46)).length,0,o.id)
 }
}
console.log(gateMarks.length,'D door marks,',inferred.length,'open reception and dining crossings')
