import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {q,nav,walk,clear,zone,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {routes33} from './routes33.js'
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
for(const [name,ids] of [
 ['Baths',['F032','F033','E055']],
 ['Racquets D',['E088','D066']],
 ['Racquets E',['F078','E088']],
 ['Racquets F',['G012','F018']]
]){
 const matches=links.filter(o=>o.kind==='flight'&&o.name===name)
 assert.equal(matches.length,1,name)
 assert.deepEqual(matches[0].spaces,ids,name)
}
assert.equal(links.filter(o=>o.kind==='inspection'&&o.spaces.includes('F025')).length,2)
assert.equal(links.filter(o=>o.kind==='open edge'&&o.name.startsWith('Cubicle ')).length,13)
for(const [level,x,s,w,name] of nav.leisureDoors){
 const deck=level==='Racquet'?'G':'F'
 const match=links.filter(o=>o.kind===(name?'threshold':'open edge')&&o.width===w&&
   o.points.some(([d,u,v])=>d===deck&&Math.hypot(u-s,v-x)<.001))
 assert.equal(match.length,1,name)
 assert.equal(match[0].spaces.length,2,name)
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
const lamp=doors.leaves.find(d=>d.kind==='lamp')
assert(!clear(lamp.x,-.08,'W')&&!clear(lamp.x,.08,'L'))
for(const side of [-1,1]){
 const eye={x:lamp.x,y:lamp.z+1.6,z:side*.65}
 assert.equal(doors.target(eye,{x:0,z:-side},side>0?'W':'L'),lamp)
}
doors.set(lamp,true)
doors.set(doors.leaves.find(d=>d.gate305==='X154'),true)
doors.set(doors.leaves.find(d=>d.gate327==='X153'),true)
const leisure=doors.leaves.filter(d=>d.kind==='leisure')
assert.equal(leisure.length,5)
for(const d of leisure){
 assert(!clear(d.x,-d.s,d.level))
 for(const side of [-1,1]){
   const eye={x:d.x-side*d.us*.5,y:d.z+1.6,z:d.s+side*d.ux*.5}
   assert.equal(doors.target(eye,{x:side*d.us,z:-side*d.ux},d.level),d)
 }
 doors.set(d,true)
}
for(let frame=0;frame<24;frame++){
 doors.advance(.015)
 for(const d of leisure)for(let n=0;n<=32;n++){
   const x=d.hx+d.dx*d.w*n/32,s=d.hs+d.ds*d.w*n/32
   for(const [level,name,X,S,w,h] of nav.leisureFit){
     if(level===d.level)assert(Math.abs(x-X)>=w/2+.045||Math.abs(s-S)>=h/2+.045,d.label+' meets '+name)
   }
 }
}
for(const [bounds,width] of [[q.basin,14],[q.racquets,20]]){
 assert(Math.abs(bounds[1]-bounds[0]-30*.3048)<1e-6)
 assert(Math.abs((width===14?bounds[3]-bounds[2]:2*bounds[2])-width*.3048)<1e-6)
}
assert(!clear(10,-45,'Bath'))
assert.equal(zone(lamp.x,1,'L'),'C Deck · Lamp room')
const paths=routes33(q)
for(const path of paths)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const pos={x:route[0][0],y:-route[0][1],level:route[0][2]}
 assert(clear(pos.x,pos.y,pos.level))
 for(const [x,s,level] of route.slice(1)){
   const dx=x-pos.x,ds=s+pos.y,len=Math.hypot(dx,ds),n=Math.ceil(len/(.022*speed))
   for(let i=0;i<n;i++)walk(pos,1,0,Math.atan2(dx,-ds),len/(1.4*speed*n),speed)
   assert(Math.hypot(pos.x-x,pos.y+s)<.01&&pos.level===level,JSON.stringify({pos,x,s,level}))
 }
}
console.log(paths.length*6,'directed walks at 1×, 3× and 6× passed')
