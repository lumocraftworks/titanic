import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inspect} from './check-74.mjs'
import {nav} from './walk.js'
const rows=readFileSync('docs/spaces/cabins28.csv','utf8').trim().split('\n').slice(1)
const next=rows.slice(18,31)
assert.deepEqual(next.map(r=>r.split(',')[0]),Array.from({length:13},(_,i)=>'C-'+(20+i)))
const passages=nav.cabinLights.filter(o=>['Port branch 24','Starboard branch 25'].includes(o.room))
assert.equal(passages.length,2)
const result=inspect(next,passages)
assert.deepEqual(result,{lights:15,fixtures:55,count:15749})

import {doorSystem} from './doors.js'
import {clear,useDoorCollision} from './walk.js'
import {writeFileSync} from 'node:fs'
// Find actual approaches from the Grand on the visitor collision map.
// Keep the other room doors shut and both press leaves in their normal state.
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const ledger=['room,atlas_id,entrance,threshold_x_m,threshold_station_m,grand_grid_m,front_samples,unconfirmed_fronts,upper_berth,number']
useDoorCollision(sys.blocks)
try {
 for(const line of rows.slice(0,18)){
   const [room,id,,,,link,,places,extra,,,qualification]=line.split(',')
   const items=nav.fit28.filter(r=>r[0]===room)
   const twin=Number(places)===2
   assert.deepEqual(items.map(r=>r[1]).sort(),['C-7','C-8','C-9','C-10'].includes(room)?['Basin','Bed','Bed','Desk','Press','Seat']:twin?['Basin','Bed','Bed','Desk','Press']:['Basin','Bed','Bed','Press','Seat'])
   assert.equal(nav.pullman.includes(room),extra==='1')
   assert.equal(nav.upper29.includes(room),!twin)
   assert.equal(nav.washstands67.filter(r=>r[0]===room).length,1)
   assert.equal(sys.leaves.filter(d=>d.label===room+' wardrobe').length,2)
   const door=sys.leaves.find(d=>d.label===room&&d.kind==='room')
   const [,u,v]=nav.cabinStarts.find(r=>r[0]===room)
   const stride=300,cell=(x,s)=>Math.round(s*10)*stride+150+Math.round(10*x)
   // Each four-neighbour path can be followed backwards on the same static map.
   const start=cell(Math.sign(door.x)*4.1,53.2),target=cell(u,v)
   assert(!clear(door.x,-door.s,'C'))
   sys.set(door,true)
   sys.advance(1)
   const q=[start],distance=new Int32Array(550*stride).fill(-1)
   distance[start]=0
   for(let i=0;i<q.length;i++){
     const k=q[i]
     for(const j of [k-1,k+1,k-stride,k+stride]){
       if(distance[j]!==-1||j<150*stride||j>=540*stride)continue
       const x=(j%stride-150)/10,s=Math.floor(j/stride)/10
       if(clear(x,-s,'C')){distance[j]=distance[k]+1;q.push(j)}
       else distance[j]=-2
     }
   }
   assert(distance[target]>0,room)
   const missed=[]
   for(const [,kind,x,s,w,h,sign,axis] of items){
     const reach=axis?h:w
     const sample=cell(axis?x:x+sign*(reach/2+.35),axis?s-sign*(reach/2+.35):s)
     if(distance[sample]<0)missed.push(kind)
   }
   ledger.push([room,id,link,door.x.toFixed(4),door.s.toFixed(4),distance[target]/10,items.length-missed.length,missed.join(' '),twin?'optional':'hinged',qualification==='number uncertain'?'uncertain':'registered'].join(','))
   sys.set(door,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
const csv=ledger.join('\n')+'\n'
if(process.argv.includes('--write78'))writeFileSync('docs/spaces/approaches78.csv',csv)
assert.equal(readFileSync('docs/spaces/approaches78.csv','utf8'),csv)
console.log('18 Grand approaches, 94 furniture positions, 36 press leaves and 18 washstands checked')
