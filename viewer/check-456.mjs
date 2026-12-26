// Verify separation, fitted occupants and individual rung approaches.
import {nav,clear,walk,travelSpeed,floor,views,useDoorCollision,zone} from './walk.js'
import {doorSystem} from './doors.js'
import assert from 'node:assert/strict'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {readFileSync} from 'node:fs'

const boxes=[],areas=new Map()
for(const key of ['G002','G003','G071','G072','G073','G074']){
 const room=atlas.spaces.find(o=>o.id===key)
 let area=0
 for(const [a,b,l,r] of [room.box,room.returnBox,room.aftBox].filter(Boolean)){
   for(const [other,u,v,L,R] of boxes)
     assert(Math.min(b,v)<=Math.max(a,u)||Math.min(r,R)<=Math.max(l,L),[key,other])
   area+=(b-a)*(r-l)
   boxes.push([key,a,b,l,r])
 }
 areas.set(key,area)
}
assert.deepEqual(['G002','G003'].map(key=>+areas.get(key).toFixed(4)),[27.6905,37.3985])
const locate=(x,s)=>boxes.find(([,a,b,l,r])=>s>a&&s<b&&x>l&&x<r)?.[0]
for(const n of [239,240,252,253])assert(atlas.links[n-1].spaces.includes('G072'))
assert.deepEqual(atlas.links[120].spaces.filter(s=>s.startsWith('G')),['G071'])
const cut=readFileSync('docs/spaces/clearances.csv','utf8').split('\n').filter(r=>r.startsWith('X121,No. 1,G,'))
assert.equal(cut.length,1)
assert.equal(cut[0].split(',')[3],'G071')
for(const [x,s] of [[-.60,-20],[-1,-16.94],[-2.15,-16.65],[0,-13.75]])assert(!clear(x,-s,'g'))
for(const j of [-1,1])assert(clear(j*2.93,16.27,'g'))
assert.equal(locate(-.17,-20.72),'G003')
assert.equal(locate(-1.60,-16.60),'G003')
assert.match(zone(-1.60,16.60,'g'),/Greasers/)
const stacks=[],counts={G002:[0,0],G003:[0,0]}
for(const [k,x,s,w,d,type,facing] of nav.watch179){
 if(k!=='g')continue
 const key=locate(x,s)
 assert(counts[key])
 for(const i of [-1,1])for(const j of [-1,1])assert.equal(locate(x+i*w/2,s+j*d/2),key)
 if(type==='Locker'){counts[key][1]++;continue}
 assert.equal(type,'tiered berth')
 counts[key][0]+=2
 const lane=s> -16.27?Math.sign(x)*3.35:key==='G002'?-2.05:x<1.5?.4325:2.365
 assert.equal(Math.sign(lane-x),facing)
 assert(Math.abs(lane-x)<=1)
 assert.equal(locate(lane,s+.535),key)
 stacks.push([x,s,lane])
}
assert.deepEqual(counts,{G002:[12,3],G003:[20,5]})
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let trips=0
useDoorCollision(sys.blocks)
try{
 for(const j of [-1,1]){
   const link=atlas.links[j<0?1793:1794]
   const [[deck,s,x,k]]=link.points
   assert.deepEqual([deck,s,x,k],['G',-11.73,j*2.93,'g'])
   const door=sys.leaves.find(d=>d.level===k&&Math.hypot(d.x-x,d.s-s)<.001)
   assert.equal(door.w,.825)
   for(const [,station,lane] of stacks.filter(([, ,l])=>Math.sign(l)===j)){
     const turn=j<0?-17.88:-17.24
     const path=station> -16.27?[[x,station+.535],[lane,station+.535]]:[[x,turn],[lane,turn],[lane,station+.535]]
     for(const speed of [1,3,6])for(const hz of [20,30,60])for(const eye of [1.15,1.65]){
       const p={x:0,y:11.29,level:k}
       function move([X,S]){
         const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
         for(let i=0;i<steps;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),time/steps,speed))
         assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,k),[speed,X,S,p.x,-p.y])
       }
       function cross(z){
         assert(!clear(x,-s,k))
         assert.equal(sys.target({x,y:floor(x,p.y,k)+eye,z:-p.y},{x:0,z},k),door)
         assert(Math.hypot(x-door.hx,-p.y-door.hs)>door.w+.21)
         assert(sys.set(door,true))
         sys.advance(1)
         move([x,z<0?-12.94:-10.78])
         assert(sys.set(door,false))
         sys.advance(1)
       }
       move([x,-11.29])
       move([x,-10.78])
       cross(-1)
       path.forEach(move)
       path.slice(0,-1).reverse().forEach(move)
       move([x,-12.94])
       cross(1)
       move([x,-11.29])
       move([0,-11.29])
       trips++
     }
   }
 }
 assert.deepEqual(views.filter(v=>v[5]==='g'&&v[2]>9&&!clear(v[1],v[2],'g')),[])
}finally{useDoorCollision(null)}
console.log(counts,'places and lockers,',trips,'rung-side returns')
