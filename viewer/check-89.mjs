// A fitted threshold can serve a planning volume without validating its midpoint.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {clear,nav,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
const read=f=>readFileSync('docs/spaces/'+f,'utf8')
const atlas=JSON.parse(read('manifest.json'))
const pending=new Set(read('markers35.csv').trim().split('\n').filter(r=>r.split(',')[5]==='no').map(r=>r.split(',')[0]))
const spaces=new Map(atlas.spaces.map(r=>[r.id,r]))
const inside=([a,b,l,r],x,s)=>a<s&&s<b&&l<x&&x<r
const rooms=read('rooms36.csv').trim().split('\n').slice(1).map(r=>r.split(','))
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const uses={844:['Aft service compartment return'],846:['Medical service'],
 851:['Second class'],854:['Second class'],855:['Second class'],864:['After starboard cabin bay'],
 892:['Vegetables'],893:['Ice and ice cream','Eggs']}
// Keep the 24 direct-group inspection cohort after the representative
// markers move. Publish alternatives only for unresolved markers.
const cohort=new Set([829,830,831,832,833,834,835,836,837,838,840,842,844,846,847,
 851,854,855,864,892,893,894,897,898].map(n=>'X'+n))
const data=['marker,room,level,door_x_m,station_m,approach_x_m,offset_m,use']
const seen=new Set()
useDoorCollision(doors.blocks)
try{
 for(const link of atlas.links){
   if(!cohort.has(link.id)||link.kind!=='door'||link.spaces.length!==2||link.points.length!==1)continue
   const [[deck,station,x]]=link.points,[room,hall]=link.spaces.map(id=>spaces.get(id))
   if(!['E','G'].includes(deck)||room.deck!==deck||hall.deck!==deck)continue
   for(const [id,d,k,use,a,b,l,r,S,X,W] of rooms){
     const s=+S
     if(deck!==d||Math.abs(+X-x)>.001||!(uses[+link.id.slice(1)]||[link.name]).includes(use))continue
     const sign=+X===+l?1:-1,approach=x-.95*sign
     if(!inside(room.box,x+.52*sign,s)||!inside(hall.box,approach,s))continue
     const matches=doors.leaves.filter(v=>v.family==='LowerLeaf'&&v.level===k&&Math.abs(v.x-x)<.001&&Math.abs(v.s-s)<.001)
     assert.equal(matches.length,1,id)
     const [leaf]=matches
     assert.equal(leaf.label,d+' Deck · '+use)
     assert(!seen.has(id)&&Math.abs(leaf.w-W)<.001,id)
     seen.add(id)
     // Leave room to see the panel from the inspection jump.
     const view={x:approach,z:s,y:leaf.z+1.4}
     assert(clear(approach,-s,k)&&doors.target(view,{x:sign,z:0},k)===leaf,id)
     for(const side of [-1,1]){
       const eye={x:x-side*.52,z:s,y:leaf.z+1.4}
       assert(clear(eye.x,-s,k)&&doors.target(eye,{x:side,z:0},k)===leaf,id)
     }
     assert(!clear(x,-s,k),id)
     doors.set(leaf,true)
     doors.advance(1)
     for(const speed of [1,3,6])for(const side of [-1,1]){
       const p={x:x-.52*side,y:-s,level:k}
       const n=Math.ceil(1.04/travelSpeed(speed)*30)
       for(let i=0;i<n;i++)walk(p,1,0,side*Math.PI/2,1.04/n/travelSpeed(speed),speed)
       assert(p.level===k&&Math.hypot(p.x-x-.52*side,p.y+s)<.001,id)
     }
     doors.set(leaf,false)
     doors.advance(1)
     assert(!clear(x,-s,k),id)
     data.push([link.id+'/1',id,k,x,s,+approach.toFixed(4),+(s-station).toFixed(4),use].join(','))
   }
 }
}finally{useDoorCollision(null)}
// Study 438. Group 25 now has an open branch and four cabin doors.
// X864 now serves A1 directly. Ten branch doors use the 558 route checks.
assert.deepEqual(data.filter(line=>line.startsWith('X864/')).map(line=>line.split(',')[1]),['R36-160'])
assert.equal(seen.size,48)
assert.deepEqual(spaces.get('E043').access,['X848','X1770','X1771','X1772','X1773'])
assert.equal(atlas.links[847].kind,'open edge')
assert.equal(atlas.links[847].width,.726)
assert.deepEqual(new Set(data.slice(1).map(line=>line.split('/')[0])),cohort)
const file='entrances89.csv',csv=data.filter((line,i)=>!i||pending.has(line.split('/')[0])).join('\n')+'\n'
if(process.argv.includes('--write89'))writeFileSync('docs/spaces/'+file,csv)
assert.equal(read(file),csv)
console.log(seen.size,'entrances and',seen.size*6,'crossings at three speeds')
