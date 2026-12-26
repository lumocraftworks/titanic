// Exercise both directions separately with the door shut at the departure end.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const byId=new Map(atlas.spaces.map(o=>[o.id,o]))
const keys=['E002','E003','E004','E113','E114','E115','E116','E117','E118','E119']
const pieces=[]
for(const key of keys){
 const room=byId.get(key)
 for(const field of ['box','returnBox','aftBox','thirdBox']){
   if(!room[field])continue
   const [a,b,l,r]=room[field]
   assert(a<b&&l<r)
   for(const [other,u,v,L,R] of pieces)
     assert(Math.min(b,v)<=Math.max(a,u)||Math.min(r,R)<=Math.max(l,L),[key,other,field])
   pieces.push([key,a,b,l,r])
 }
}
const locate=(x,s)=>pieces.filter(([,a,b,l,r])=>s>a&&s<b&&x>l&&x<r).map(([id])=>id)
const hatch=readFileSync('docs/spaces/clearances.csv','utf8').split('\n').filter(r=>r.startsWith('X121,No. 1,E,'))
assert.equal(hatch.length,1)
assert.equal(hatch[0].split(',')[3],'E113')
assert.deepEqual(atlas.links[120].spaces.filter(k=>k.startsWith('E')),['E113'])
assert.equal(byId.get('E113').kind,'V')
for(const n of [237,238,250,251])assert(atlas.links[n-1].spaces.includes('E117'))
const places=[0,0,0]
for(const [k,x,s,w,d,kind] of nav.watch179){
 if(k!=='E')continue
 const [id]=locate(x,s)
 assert(keys.slice(0,3).includes(id))
 for(const j of [-1,1])for(const i of [-1,1])
   assert.deepEqual(locate(x+j*w/2,s+i*d/2),[id])
 if(kind==='tiered berth')places[keys.indexOf(id)]+=2
}
assert.deepEqual(places,[12,6,6])
assert(!clear(2.93,15.73,'E'))
assert(clear(-2.93,15.73,'E'))
for(const n of [1785,1786,1787]){
 const link=atlas.links[n-1],[[k,s,x]]=link.points
 assert.equal(link.kind,'open edge')
 assert(clear(x,-s,k))
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let trips=0,segments=0
function trial(linkId,before,after){
 const {points:[[level,s,x]],spaces}=atlas.links[linkId-1]
 const found=sys.leaves.filter(t=>t.level===level&&Math.hypot(x-t.x,s-t.s)<.001)
 assert.equal(found.length,1)
 const [door]=found
 assert.equal(door.w,.825)
 for(const path of [before,after])assert(spaces.includes(locate(...path.at(-1))[0]))
 for(const speed of [1,3,6])for(const reverse of [false,true]){
   const start=reverse?after.toReversed():before
   const end=reverse?before.toReversed():after
   const p={x:start[0][0],y:-start[0][1],level}
   function step([X,S]){
     const dx=X-p.x,dy=-S-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(t*30)
     for(let i=0;i<count;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),t/count,speed))
     assert(p.level===level&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,level),[speed,X,S,p.x,-p.y])
     segments++
   }
   assert(clear(p.x,p.y,level)&&!clear(x,-s,level))
   start.slice(1).forEach(step)
   assert(sys.set(door,true))
   sys.advance(1)
   step([x,s])
   step(end[0])
   assert(sys.set(door,false))
   sys.advance(1)
   assert(!clear(x,-s,level))
   end.slice(1).forEach(step)
   trips++
 }
}
useDoorCollision(sys.blocks)
try{
 for(const j of [-1,1]){
   for(const x of [.99,2.20])
     trial(1067,[[0,-11.29],[-2.93,-11.29],[-2.93,-16.09],[0,-16.09],[0,-20.54]],
                [[0,-22.88],[j*x,-22.88],[j*x,-25.82]])
   for(const s of [-18.65,-20])
     trial(j<0?1783:1784,[[0,-11.29],[2.93*j,-11.29],[2.93*j,-12.695],[2.65*j,-12.695]],
           [[4.74*j,-12.695],[4.74*j,-15.55],[3.695*j,-15.55],[3.695*j,-17.55],[2.4*j,-17.55],[2.4*j,s]])
 }
}finally{useDoorCollision(null)}
console.log({places,pieces:pieces.length,trips,segments})
