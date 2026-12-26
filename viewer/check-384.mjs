// Study 384. Two capacity schedules and a trial behind the final D partition.
// This is a measurement of the model, not a room, floor or crew route.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,hull} from './check-335.mjs'
import {nav,floor} from './walk.js'

// The Shipbuilder, Table VI. Columns are 2, 4, 6, 8 and 10 places.
const ship=[[4,0,7,0,0],[26,40,8,0,0],[31,59,18,5,2],[5,13,4,0,0]]
const sum=xs=>xs.reduce((a,b)=>a+b,0)
const rooms=ship.map(sum)
const earlier=ship.map(row=>sum(row.map((n,i)=>2*(i+1)*n)))
assert.deepEqual(rooms,[11,74,115,22])
assert.equal(sum(rooms),222)
assert.equal(sum(earlier),862)
earlier[3]+=164 // open berths
// Eaton and Haas, third-class allocation. Include 108 alternate places.
const later=[50,74+172,366+110,150+72+108]
assert.equal(sum(earlier),1026)
assert.equal(sum(later),1102)
assert.deepEqual(later.map((p,i)=>p-earlier[i]),[0,-14,10,80])
assert.equal(137-127+1,rooms[0])
assert.equal(later[0],earlier[0])
const inner=new Set(nav.rooms374.map(r=>r[0]))
const stern=new Set(nav.rooms370.map(r=>r[0]))
assert.equal(inner.size,4)
assert.equal(stern.size,2)
const trials=stern.size+4 // four assumed outer rooms from study 380
assert.equal(rooms[0]-inner.size-trials,1)
assert.equal(later[0]-inner.size*2-trials*6,6)
const mixes=[]
for(let i=0;i<=trials;i++)for(let j=0;j<=trials-i;j++){
 const k=trials-i-j
 if(inner.size*2+i*6+j*8+k*10===later[0])mixes.push([i,j,k])
}
assert.deepEqual(mixes,[[3,3,0],[4,1,1]])
console.log('384 D–G schedules',earlier,later,'ten-room alternatives at 6/8/10',mixes)

const rear=Math.max(...nav.rooms370.map(r=>r[2]))
assert.equal(rear,220)
const slab=.115,face=rear+.04
const [[,, , ,w,l]]=nav.fit370.filter(r=>r[1]==='Berth')
assert.deepEqual([l,w],[1.95,.64])
function breadth(s,h){
 return [-1,1].map(sign=>{
   let x=0
   for(let i=0;i<12;i++){
     const y=floor(x,-s,'V')+h
     const hit=cast(new Vector3(0,y,s),new Vector3(sign*14,y,s)).find(hull)
     assert(hit,'No shell at '+[sign,s,h])
     if(Math.abs(x-hit.p.x)<1e-5)return Math.abs(hit.p.x)
     x=hit.p.x
   }
   assert.fail('Camber failed to converge')
 })
}
// Two transverse stacks beside a centred entry and one across the far end.
// No allowance for lining or a basin. A corner test cannot certify a room.
const rounded=a=>a.map(x=>x.toFixed(3))
function test(length,width,aisle){
 const near=breadth(face+width,-slab)
 assert(Math.min(...near)>length+.35)
 const end=face+2*width+aisle
 const under=breadth(end,-slab),low=breadth(end,.33)
 assert(Math.min(...low)>length/2)
 console.log('384',length,width,aisle,'end',end.toFixed(3),'slab',rounded(under),'lower frame',rounded(low))
 return Math.min(...under)-length/2
}
assert(test(l,w,.7)<-.35)
assert(test(l,w,.50)>0)
assert(test(6*.3048,2*.3048,.7)<0)
assert(test(6*.3048,2*.3048,.60)>0)
let lo=.50,hi=.70
for(let i=0;i<15;i++){
 const mid=(lo+hi)/2
 if(Math.min(...breadth(face+2*w+mid,-slab))>=l/2)lo=mid
 else hi=mid
}
assert(lo>.51&&hi<.52)
console.log('384 upper limit at slab under centred rear frame',lo.toFixed(4),'m')

// Compare the approach with the actual flooring in the adjacent cabins.
function support(x,s){
 const y=floor(x,-s,'V')
 return cast(new Vector3(x,y-.15,s),new Vector3(x,y+.10,s)).some(r=>r.id==='shell.deck')
}
for(const x of [-2.29,2.29])assert(support(x,218))
let probes=0
for(let i=-3;i<=3;i++){
 const x=i*.1,y=floor(x,-216,'V')+1
 assert(cast(new Vector3(x,y,215.8),new Vector3(x,y,216.25)).some(r=>r.id==='shell.chalk'))
 for(let j=0;j<58;j++){
   const s=216.1+j*.1
   assert(!support(x,s))
   assert(!nav.areas.some(([key,a,b,u,v])=>key==='V'&&s>=a&&s<=b&&x>=u&&x<=v))
   probes++
 }
}
console.log('384 seven screen probes and',probes,'unsupported approach samples')

// Regenerate the annotated section against the delivery shape.
const {readFileSync,writeFileSync}=await import('node:fs')
let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="692" viewBox="0 0 1080 692" role="img" aria-labelledby="title desc">
<title id="title">Section O · a seventh six-berth room behind the last partition?</title>
<desc id="desc">Three trial pairs of berths at full width. The deck narrows faster than the hull above. The final pair extends outside the deck footprint on both sides and the approach is unbuilt.</desc>
<rect width="1080" height="692" fill="#fbf8f0"/>
<g font-family="Arial,sans-serif" fill="#173f4b" font-size="18">
<text x="40" y="49" font-size="29" font-weight="bold">Section O · testing a room behind the last partition</text>
<text x="40" y="85">D Deck, looking down. Bow above, aft below. The three paired berths are a trial only.</text>
<text x="40" y="135" font-weight="bold">Port</text>
<text x="661" y="135" font-weight="bold">Starboard</text>
<text x="390" y="136" text-anchor="middle" fill="#a04127">No supported approach</text>
<path d="M390 145v39" stroke="#a04127" stroke-width="2" stroke-dasharray="5 3"/>
`
const X=x=>(390+105*x).toFixed(1),Y=s=>(190+105*(s-face)).toFixed(1)
const points=Array.from({length:100},(_,i)=>face+i*.02)
const arcs=h=>points.map(s=>breadth(s,h))
const slabArc=arcs(-slab),berthArc=arcs(.33)
const side=(set,i,start)=>points.slice(start).map((s,j)=>X((i?1:-1)*set[j+start][i])+','+Y(s))
svg+=`<polygon points="${side(slabArc,0,0).concat(side(slabArc,1,0).reverse()).join(' ')}" fill="#dcece6" stroke="#20695f" stroke-width="2"/>
<path d="M45 190H353M427 190H736" stroke="#163f4d" stroke-width="4"/>
<text x="45" y="176">220.04 m</text>
<text x="390" y="215" text-anchor="middle">0.70</text>
<text x="390" y="303" text-anchor="middle">700 mm trial aisle</text>
`
for(const k of [0,1])svg+=`<polyline points="${side(berthArc,k,45).join(' ')}" fill="none" stroke="#666074" stroke-width="3" stroke-dasharray="6 5"/>
<rect x="${X(k?.35:-.35-l)}" y="190" width="204.75" height="67.2" fill="#235a68"/>
<text x="${X((k?1:-1)*1.325)}" y="230" text-anchor="middle" fill="white">2 places</text>
`
svg+=`<rect x="${X(-l/2)}" y="${Y(face+w+.70)}" width="204.75" height="67.2" fill="#b64624" fill-opacity=".18" stroke="#a04127" stroke-width="3"/>
<text x="390" y="371" text-anchor="middle" fill="#8a341f">2 places</text>
<text x="48" y="403">222.02 m</text>
<path d="M288 403v17h204v-17" fill="none" stroke="#a04127" stroke-width="2"/>
<text x="390" y="446" text-anchor="middle">Rear stack 1.950 m</text>
<path d="M45 489h58" stroke="#20695f" stroke-width="3"/>
<text x="116" y="496">Hull at slab underside, −115 mm</text>
<path d="M45 526h58" stroke="#666074" stroke-width="3" stroke-dasharray="6 5"/>
<text x="116" y="533">Hull at lower frame, +330 mm</text>
<path d="M45 577h105" stroke="#173f4b" stroke-width="5"/><text x="163" y="583">1 m</text>
<path d="M766 120V584" stroke="#bac8c4"/>
<g transform="translate(787,154)">
<text font-size="21" font-weight="bold">At the aft edge</text>
<text y="45">Slab span</text><text y="76" font-size="26" font-weight="bold">1.222 m</text>
<text y="119">Lower frame span</text><text y="150" font-size="26" font-weight="bold">4.092 m</text>
<text y="202">The upper outline hides</text><text y="226">a shortfall of 728 mm</text><text y="250">at the slab.</text>
<text y="310">Reducing the aisle to</text><text y="334">500 mm just clears</text><text y="358">the bare corners. No</text><text y="382">lining or basin allowed.</text>
</g>
<path d="M40 612H1040" stroke="#bac8c4"/>
<text x="40" y="652">Study 384 · Model sections sampled at 20 mm intervals. The existing two stern cabins lie forward.</text>
</g></svg>\n`
const path='docs/plan-384.svg'
if(process.argv.includes('--write'))writeFileSync(path,svg)
else assert.equal(readFileSync(path,'utf8'),svg)
