// Offline section trials. No openings, terrain changes or graph links.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,hull,P,storeEnd,vertical} from './check-335.mjs'
import {clear,escapes,floor,nav,q,zone} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const N=nav.plantGates[8][2],O=nav.plantGates[9][2]
const fmt=n=>Number(n.toFixed(3))
// Swiss comparison, page 1 at 13,000 px, bow right. Never apply the
// raw horizontal coordinate from one strip to another.
for(const [deck,n,o,wall,fore,aft] of [
  ['E',2422,1612,559,1514.5,1368.5],
  ['F',2552,1759,727,1669,1523.5],
  ['G',2323.5,1517,456,1418.5,1275.5],
  ['Orlop',2387,1589,744,1497.5,1350]
]){
 const scale=(n-o)/(O-N)
 const station=x=>O+(o-x)/scale
 const [,,,,,,u,v]=q.cargo37[5]
 assert(Math.abs(station(fore)-u)<.20&&Math.abs(station(aft)-v)<.12)
 assert(Math.abs(station(wall)-(deck==='Orlop'?P:215.6))<.2)
 if(deck==='Orlop')assert(Math.abs(station(816)-storeEnd)<.12)
 console.log(deck,'px/m',fmt(scale),'aft line',fmt(station(wall)),
   'projected P column',fmt(o-scale*(P-O)),'No. 6',fmt(station(fore)),fmt(station(aft)))
}
const [,,,,,,foreEdge,aftEdge]=q.cargo37[5]
const cScale=(1827.5-1679.5)/(aftEdge-foreEdge)
const steering=aftEdge+(1679.5-927.5)/cScale
assert(Math.abs(steering-q.thirdPublic[1])<.25)
console.log('Steering partition, C via No. 6',fmt(steering),'model',q.thirdPublic[1])
const datum=P-20*.3048
const end=P-(1057.5-750)*(P-O)/(1604.5-750)
assert(Math.abs(end-datum)<.2)
console.log('Tank top return',fmt(end),'reported full-width limit',fmt(datum))

// The Shipbuilder gives separation at the *after brackets*. Finding
// the same spacing on the fitted lines cannot locate the brackets.
const [[x0,y0],[x1,y1]]=nav.runs51.find(([[x]])=>x>0)
const separation=39*.3048
const match=-y0+(y0-y1)*(separation/2-x0)/(x1-x0)
console.log('Wing spacing control',fmt(separation),'m reached at',fmt(match),
  'fitted end spacing',fmt(2*x1),'at',-y1)
assert(match>O&&match<datum&&2*x1>separation)

const tank=q.keel+63*.0254,base=q.levels.ER
const riser=(base-tank)/8
assert(Math.abs(base-tank-1.474)<.001)
const ht=run=>tank+riser*Math.max(0,Math.min(8,Math.ceil((run-1e-8)/.22)))
const fits=[],turns=[]
let sweeps=0
function trial(station,turn=false){
 let below=Infinity,head=Infinity,old=0,n=0,minSkin=Infinity,lanes=true,obstruction
 // Includes a 1.20 m wide lower passage and the projected stairs.
 // Ignore only the existing ER floor slab. Keep all bearing beds,
 // handrails, gates and the 340 plank, even if they ruin a test.
 function sample(x,s,h){
   const ray=vertical(x,s,q.keel-.1,base+2.84)
   const skin=ray.find(hull)
   assert(skin)
   minSkin=Math.min(minSkin,tank-skin.p.y)
   below=Math.min(below,h-skin.p.y)
   let slab=false
   for(const o of ray){
     if(o.id==='shell.MachineryRoom.port'&&o.p.y>base-.13&&o.p.y<base+.001){
       slab=true
       continue
     }
     if(hull(o))continue
     if(o.p.y-h<head){head=o.p.y-h;obstruction=o.id}
   }
   if(slab)old++
   n++
 }
 if(turn){
   for(let j=-12;j<=49;j++){
     const s=station+j*.05
     for(let i=-27;i<=27;i++){
       if(j>12&&Math.abs(i)<11)continue
       sample(i*.05,s,ht(j*.05-.60))
     }
   }
   for(const x of [-.95,.95])if(!clear(x,-station-2.45,'ER'))lanes=false
 }else{
   for(let j=-6;j<=6;j++){
     const s=station+j/10
     for(const x of [-2.65,2.65])if(!clear(x,-s,'ER'))lanes=false
     for(let i=-53;i<=53;i++)sample(i/20,s,ht(Math.abs(i/20)-.65))
   }
 }
 const conflict=graph.filter(([x,s,k])=>k==='ER'&&s/10>=station-.60&&
   s/10<=station+(turn?2.36:.60)&&Math.abs(x/10)<(turn?1.35:2.41))
 if(lanes&&head>1.82&&below>.1){
   assert(old===n&&conflict.length>0)
   if(turn)turns.push(station)
   else fits.push(station)
 }
 sweeps+=n
 console.log(turn?'Return':'Across',station,'to hull',fmt(below),'level datum',fmt(minSkin),'head',fmt(head),
   obstruction,'old plates',old+'/'+n,'approaches',lanes,'overlapping nodes',conflict.length)
}
for(const station of [178.68,182.65,185.4,188.52,193.02,195.10,196.20,198.80])trial(station)
for(const station of [195.10,196.20,198.80])trial(station,true)
assert.deepEqual(fits,[178.68,182.65,188.52,193.02])
assert.deepEqual(turns,[195.1,196.2])
console.log(sweeps,'section samples. Existing deck interrupts every viable trial.')

// From the 340 waypoint to the steering inspection point. Compare the
// vertical, diagonal and upper offset, including absent floor support.
const [x,s,k]=nav.plantWalks.find(row=>row.at(-1)[1]>storeEnd).at(-1)
const start=new Vector3(x,floor(x,-s,k),s)
const top=escapes.find(e=>e.id==='TAILEXIT').top
const destination=new Vector3(top.x,floor(top.x,top.y,'C'),-top.y)
const line=cast(start,destination)
const peak=start.clone().lerp(destination,(P-s)/(destination.z-s))
const cargo=line.find(o=>o.id==='shell.Hold6.deck')
const depth=floor(peak.x,-P,'i')-peak.y
assert(cargo&&cargo.p.z>storeEnd&&cargo.p.z<P&&depth>1.6)
console.log('No. 6 flat intersection',fmt(cargo.p.z),'at P below fitted G by',fmt(depth))
let probes=0
for(const hand of [-1,1]){
 for(let n=0;n<20;n++){
   const u=storeEnd+.06+(P-storeEnd-.12)*n/19
   const hits=vertical(hand*x,u,start.y,-3)
   assert(hits.some(h=>h.id==='shell.Hold6.deck'))
   for(const deck of ['N','C']){
     assert(hits.some(h=>h.id==='shell.deck'&&Math.abs(h.p.y-floor(hand*x,-u,deck))<.01))
   }
   assert.match(zone(hand*x,-u,'C'),hand<0?/smoking room/:/general room/)
   probes++
 }
}
console.log(probes,'vertical tests at the cargo return')
let supported=0,blocked=0
for(const offset of [-.77,0,.77,1.8])for(let i=0;i<=100;i++){
 const u=210.35+i*.05
 const h=floor(offset,-u,'V') // D support added in study 349
 const v=vertical(offset,u,h-.15,h+1.82)
 if(v.some(o=>Math.abs(o.p.y-h)<.03))supported++
 if(v.some(o=>o.p.y>h+.03))blocked++
}
console.log('D offset samples of 404, within 30 mm of support',supported,'head obstructions',blocked)
// Study 349 fills the old support gap. Obstructions still matter.
assert.equal(supported,404,'Check the D surface fitted in study 349')
