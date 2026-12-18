// B Deck. Register court exhibit 14b to its own section before testing windows.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,q,forwardRoom,clear} from './walk.js'

const mean=rows=>rows.reduce((a,b)=>a+b,0)/rows.length
const near=(u,v,e=.00001)=>assert(Math.abs(u-v)<e,[u,v])
const mm=x=>Math.round(x*1000)
// Aft frames positive. Pixel columns decrease aft. 1A and 1F are adjacent.
const ticks=[[36,5500],[32,5648.5],[28,5797.5],[24,5948.5],[20,6096.5],
 [16,6244],[12,6401.5],[8,6548.5],[4,6689],[1,6796],[-1,6832],
 [-4,6942],[-8,7097],[-12,7243],[-16,7393.5]]
function fit(offset){
 const indices=ticks.map(([f])=>f-offset*Math.sign(f))
 const cols=ticks.map(([,c])=>c)
 const x=mean(indices),y=mean(cols)
 const pitch=mean(cols.map((v,i)=>(v-y)*(x-indices[i])))/mean(indices.map(t=>(t-x)**2))
 const centre=y+x*pitch
 const rms=Math.sqrt(mean(cols.map((v,i)=>(v-centre+indices[i]*pitch)**2)))
 return {centre,pitch,rms}
}
const midpoint=fit(.5),other=fit(0)
console.log('Court frames, 1A to 1F separated by one pitch vs two',midpoint,other)
assert(midpoint.rms<other.rms)
const station=n=>q.frameZero+(n-.5)*3*.3048
const tick=n=>ticks.find(([f])=>f===n)[1]
// Matching casing edges on the longitudinal section and on the B plan.
// Test the entire range of *observed* column drift, plus ink uncertainty.
const drift=[[5866.5,5870],[5933,5932],[6343,6349],[6435,6440.5],
 [7296.5,7287],[7391.5,7380]].map(([a,b])=>b-a)
const edges=[Math.min(...drift)-2.5,Math.max(...drift)+2.5]
const schedule=JSON.parse(readFileSync('exterior/openings.json'))
const register=readFileSync('docs/spaces/bays194.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const marks=[99.3,103,106.6]
const data=[
 {side:'port',hand:-1,cols:[6681.5,6543,6400,6244,6096.5,5945.5,5800],first:2959.90,datum:2889},
 {side:'starboard',hand:1,cols:[6680.5,6545.5,6395,6243,6093.5,5944,5802],first:2989.45,datum:3060.5}
]
for(const {side,hand,cols,first,datum} of data){
 const residual=cols.map((c,i)=>c-tick(4*(i+1)))
 const worst=residual.map(v=>Math.max(...edges.map(d=>Math.abs(v-d))))
 console.log(side,'frame offsets and adverse shift in px',residual,worst)
 for(const i of [1,2,3]){
   // Compare the actual neighbouring ticks as their spacing varies on paper.
   const f=4*(i+1)
   const adjacent={8:[6582,6513],12:[6432.5,6366],16:[6284.5,6209.5]}[f]
   for(const d of edges)for(const c of adjacent)
     assert(Math.abs(cols[i]-d-tick(f))<Math.abs(cols[i]-d-c),[side,f,d,c])
 }
 const bays=schedule[side].bays.filter(([s])=>s>95&&s<111)
 assert.equal(bays.length,9)
 const centres=bays.map((_,i)=>q.frameZero+(hand*(datum-first)+36*i)/19.685)
 const deltas=bays.map(([s],i)=>mm(centres[i]-s))
 assert(deltas.every(x=>Math.abs(x)<=50))
 const partitions=nav.obstacles.filter(([k,a,b,l,r])=>k==='B'&&a>95&&b<111&&
   Math.min(hand*l,hand*r)<13.20&&Math.max(hand*l,hand*r)>13.30).map(([,a,b])=>(a+b)/2).sort((a,b)=>a-b)
 assert.equal(partitions.length,5)
 near(partitions[0],95.26)
 near(partitions[4],110.68)
 const slack=[]
 for(const [i,s] of marks.entries()){
   const f=(i+2)*4,t=station(f)
   near(partitions[i+1],t)
   if(f!==12)assert(nav.midOpenings.some(([label,u,x,w])=>label==='Cabin vestibule'&&Math.abs(u-t)<.00001&&x===hand*4.62&&w===1.12))
   const index=bays.findIndex(([u])=>u===s)
   const required=.05+bays[index][1]/2+.06
   const std=s-t-required,profile=centres[index]-t-required
   assert(std>0&&profile>0)
   const name='B-'+([71,75,77][i]+(hand<0?1:0))
   const row=register.find(([k,v])=>k===side&&+v===s)
   assert.deepEqual([row[2],+row[4],row[5]],[name,mm(std+.06),'through'])
   // Query the actual room near each light. Two centres fall within the
   // outboard extensions beyond the vestibule returns.
   assert.equal(forwardRoom(hand*13.12,s)?.[0],name)
   assert(!clear(hand*13.36,-s,'B'))
   slack.push([mm(std),mm(profile),mm(std-.05)])
 }
 console.log(side,'schedule, profile and adverse 50 mm stool clearance, mm',slack)
 assert.deepEqual(slack.map(r=>r[0]),[22,64,7])
 // A further shift of 20A to 28A would transfer another light to B-81/82
 // and crowd the full stool at 24A on port. Keep this downstream test separate.
 const next=schedule[side].bays.find(([s])=>s>113&&s<115)[0]
 assert.equal(mm(next-station(24)-.36),hand<0?-8:92)
}
