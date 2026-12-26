// Every paired stack has a walking approach to the side carrying its rungs.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const boxes=[]
for(const key of ['F002','F084','F085','F086','F087','F088']){
 const room=atlas.spaces.find(o=>o.id===key)
 for(const [a,b,l,r] of [room.box,room.returnBox].filter(Boolean)){
   for(const [other,u,v,L,R] of boxes)
     assert(Math.min(b,v)<=Math.max(a,u)||Math.min(r,R)<=Math.max(l,L),[key,other])
   boxes.push([key,a,b,l,r])
 }
}
assert.equal(boxes.length,9)
const locate=(x,s)=>boxes.find(([,a,b,l,r])=>s>a&&s<b&&x>l&&x<r)?.[0]
for(const n of [238,239,251,252])assert(atlas.links[n-1].spaces.includes('F085'))
assert.deepEqual(atlas.links[120].spaces.filter(s=>s.startsWith('F')),['F084'])
const projection=readFileSync('docs/spaces/clearances.csv','utf8').split('\n').filter(r=>r.startsWith('X121,No. 1,F,'))
assert.equal(projection.length,1)
assert.equal(projection[0].split(',')[3],'F084')
assert(clear(-2.93,16.27,'f')&&!clear(2.93,16.27,'f'))
assert(!clear(0,13.75,'f'))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const stacks=nav.watch179.filter(([k,,,,,kind])=>k==='f'&&kind==='tiered berth')
assert.equal(stacks.length,14)
let directions=0
const targets=new Set()
function roundTrip(n,path){
 const {points:[[ ,s,x,k]],spaces}=atlas.links[n-1]
 const doors=sys.leaves.filter(d=>d.level===k&&Math.hypot(d.x-x,d.s-s)<.001)
 assert.equal(doors.length,1)
 const [door]=doors
 assert.equal(door.w,.825)
 assert.equal(locate(...path.at(-1)),spaces[0])
 assert.equal(locate(x,-10.78),'F085')
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const eye of [1.15,1.65]){
   const p={level:k,x:0,y:11.29}
   function move([u,v]){
     const dx=u-p.x,dy=-v-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(hz*t)
     for(let i=0;i<steps;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),t/steps,speed))
     assert(p.level===k&&Math.hypot(p.x-u,p.y+v)<.001&&clear(p.x,p.y,k),[n,hz,speed,u,v,p.x,-p.y])
   }
   function cross(z){
     assert(!clear(x,-s,k))
     assert(Math.hypot(p.x-door.hx,-p.y-door.hs)>door.w+.21)
     assert.equal(sys.target({x:p.x,y:floor(p.x,p.y,k)+eye,z:-p.y},{x:0,z},k),door)
     assert(sys.set(door,true))
     sys.advance(1)
     move([x,z<0?-12.94:-10.78])
     assert(sys.set(door,false))
     sys.advance(1)
     assert(!clear(x,-s,k))
     directions++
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
 }
}
useDoorCollision(sys.blocks)
try{
 for(const [,x,s,w,d,,facing] of stacks){
   for(const j of [-1,1])for(const i of [-1,1])
     assert.equal(locate(x+j*w/2,s+i*d/2),'F002')
   const side=s> -16.27
   const lane=side?-3.35:Math.sign(x)*(Math.abs(x)>2?2.66:1.285)
   const target=[lane,s+.535]
   assert.equal(Math.sign(lane-x),facing)
   assert(Math.abs(lane-x)<.85)
   targets.add(target.join(','))
   roundTrip(1790,side?[[-2.93,target[1]],target]:[[-2.93,-17.24],[lane,-17.24],target])
 }
 roundTrip(1791,[[2.93,-15.40],[3.85,-15.40]])
}finally{useDoorCollision(null)}
// The inner and middle stacks face the same walking lane.
assert.equal(targets.size,10)
console.log(stacks.length,'tiered stacks,',targets.size,'rung approaches,',directions,'direction trials including annex')
