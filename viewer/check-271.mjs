// Non-destructive B Deck partition trial. Sources and image coordinates in study 271.
// All longitudinal quantities here are positive aft, in metres unless marked pixels.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav} from './walk.js'

const schedule=JSON.parse(readFileSync('exterior/openings.json'))
const links=readFileSync('docs/spaces/bays194.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const mm=v=>Math.round(v*1000)
const metres=v=>+v.toFixed(4)
const close=(a,b)=>Math.abs(a-b)<.00001
const read=(x,f,a)=>79.84+(f-x)*56.36/(f-a)
const readings=[
 {side:'port',hand:-1,pixels:[6681.5,6543,6400,6244,6096.5],fore:[7261,7275],aft:[5115,5126.5]},
 {side:'starboard',hand:1,pixels:[6680.5,6545.5,6395,6243,6093.5],fore:[7259,7274],aft:[5121.5,5130]}
]
const held=[99.3,103,106.6]
const selected=[95.26,98.915,102.57,107,110.68]
const report=[]
for(const {side,hand,pixels,fore,aft} of readings){
 const walls=nav.obstacles.filter(([k,a,b,l,r])=>k==='B'&&a>95&&b<111&&
   Math.max(hand*l,hand*r)>=13.30&&Math.min(hand*l,hand*r)<=13.20).sort((a,b)=>a[1]-b[1])
 const actual=walls.map(([,a,b])=>(a+b)/2)
 assert.deepEqual(actual.map(metres),[95.26,98.918,102.5756,106.2332,109.8908])
 // Replay the original trials with 271's partitions and fixture anchors.
 const current=[95.26,99.115,102.97,106.825,110.68]
 assert(walls.every(([,a,b])=>close(b-a,.1)))
 const marks=schedule[side].bays.filter(([s])=>s>95&&s<111)
 assert.equal(marks.length,9)
 assert(marks.every(([,width])=>width===.5))
 const local=pixels.map(x=>current[0]+(pixels[0]-x)*(current[4]-current[0])/(pixels[0]-pixels[4]))
 const strokeFits=fore.flatMap(f=>aft.map(a=>pixels.map(x=>read(x,f,a))))
 function glazing(bounds){
   // Keep the 60 mm projecting stool. Study 198's stepped reveals are elsewhere.
   return marks.map(([s,width])=>{
     const j=bounds.findIndex(x=>x>s)-1
     const margin=Math.min(...bounds.map(x=>Math.abs(x-s)))-.05-width/2
     return {s,j,margin,clear:margin>.06}
   })
 }
 const present=glazing(current)
 assert.deepEqual(present.filter(o=>!o.clear).map(o=>o.s),held)
 for(const {s,margin,clear} of glazing(actual)){
   const row=links.find(([k,v])=>k===side&&+v===s)
   assert.equal(+row[4],mm(margin))
   assert.equal(row[5]==='through',clear)
 }
 // Endpoint ambiguity and room-divider ink are independent. Enumerate all
 // extreme combinations rather than choosing the registration by its outcome.
 const limits=pixels.map(x=>{
   const samples=[]
   for(const f of fore)for(const a of aft)for(const d of [-2.5,2.5])samples.push(read(x+d,f,a))
   return [Math.min(...samples),Math.max(...samples)]
 })
 console.log(side,'court range',limits.map(pair=>pair.map(metres)),'local',local.map(metres))
 console.log('Unadjusted endpoint trials, all five walls:',strokeFits.map(w=>({
   stations:w.map(metres),held:glazing(w).filter(t=>!t.clear).map(t=>t.s)
 })))
 // A 50 mm perturbation is half a displayed tenth, not a survey error bound.
 const sensitivity=held.map((s,i)=>{
   const [lo,hi]=limits[i+1]
   const slack=Math.max(s-lo,hi-s)-.36
   return [s,mm(slack),mm(slack-.05)]
 })
 console.log('Best individual stool slack in mm, nominal and adverse 50 mm centre shift',sensitivity)
 const maxClear=Math.max(...strokeFits.map(w=>glazing(w).filter(t=>t.clear).length))
 assert.equal(maxClear,7)
 assert(strokeFits.every(w=>!glazing(w).find(t=>t.s===106.6).clear))
 // A single scale ties the two dividers together. Their individual extreme
 // positions are not independent. Use the largest scale and widest spacing.
 const through=marks.find(([s])=>s===103)[1]/2+.05
 const required=through+.06
 const [second,third]=held.slice(1)
 assert(limits[2][1]<second+through-.05&&limits[3][0]>third-through+.05)
 const full=third-second+2*required
 const reach=(pixels[2]-pixels[3]+5)*56.36/(Math.min(...fore)-Math.max(...aft))
 assert(reach<full)
 if(hand>0)assert(reach<full-.10)
 console.log(side,'maximum common-scale separation and full-stool shortfall, mm',mm(reach),mm(full-reach))
 // Keep two other conflicts separate from the four-bedroom fit.
 for(const [s,expected] of [[49.1,-222],[118.5,80]]){
   const width=schedule[side].bays.find(([x])=>x===s)[1]
   const faces=nav.obstacles.filter(([k,a,b,l,r])=>k==='B'&&a>s-1&&b<s+1&&
     Math.max(l*hand,r*hand)>13.30&&Math.min(l*hand,r*hand)<13.20)
   assert.equal(mm(Math.min(...faces.map(([,a,b])=>Math.max(a-s,s-b)-width/2))),expected)
 }
 assert.deepEqual(nav.midRooms.find(([n])=>n==='Narrow compartment · '+side).slice(1,3).map(metres),[117.0704,118.1204])
 const start=hand<0?70:69
 const units=[]
 for(const j of [0,2]){
   const base=start+j*3
   const fore='B-'+base,aft='B-'+(base+2)
   for(const [name,edge,mid,kind] of [[fore,j,j+1,'outer'],[aft,j+2,j+1,'outer'],
     ['Wardrobe '+fore,j,j+1,'press'],['Wardrobe '+aft,j+2,j+1,'press'],
     ['Bath '+base+' / '+(base+2),j,j+1,'bath'],['B-'+(base+4),j+2,j+1,'inner']]){
     const [,a,b]=nav.midRooms.find(r=>r[0]===name)
     const d=Math.sign(mid-edge)
     const leaf=nav.leaves.find(o=>o.family==='MidLeaf'&&o.label===name)
     const doorAt=bounds=>kind==='inner'?(bounds[edge]+bounds[mid]-d*.56)/2:
       kind==='press'?bounds[edge]+d*1.49:bounds[mid]-d*.56
     assert(close(leaf.s,doorAt(actual)),name)
     assert(close(d===1?a:b,actual[edge]))
     assert(close(d===1?b:a,kind==='press'?doorAt(actual):actual[mid]-d*.56))
     const fit=nav.midFit.filter(r=>r[0]===name).map(row=>{
       const copy=row.slice()
       const k=Math.abs(row[3]-actual[edge])<Math.abs(row[3]-actual[mid])?edge:mid
       copy[3]+=current[k]-actual[k]
       return copy
     })
     assert(fit.length>0)
     if(kind==='outer'){
       assert(fit.every(([,t,x,,w])=>Math.abs(x)-w/2>8.85))
       const path=nav.midWalks.find(line=>line.at(-1)[0]===hand*10.18&&close(line[1][1],actual[mid])&&
         close(line.at(-1)[1],actual[mid]-d*1.74))
       assert(path,name)
     }
     units.push({name,kind,edge,mid,d,leaf,doorAt,fit})
   }
 }
 assert.equal(units.length,12)
 assert.equal(units.flatMap(o=>o.fit).length,30)
 // Do the existing footprints still fit if the partitions alone move?
 // Then reattach each piece to its original end as in exterior/mid42.py.
 function trial(label,bounds){
   const fixed=[],pieces=[],leaves=[],turns=[],overlap=[],swing=[]
   let minBedGap=Infinity
   for(const {name,kind,edge,mid,d,leaf,doorAt,fit} of units){
     const e=bounds[edge],m=bounds[mid]
     const end=kind==='outer'?m:kind==='press'?doorAt(bounds):m-d*.56
     const low=Math.min(e,end)+.05,high=Math.max(e,end)-.05
     const shift=doorAt(bounds)-leaf.s
     leaves.push({...leaf,hx:leaf.x-leaf.ux*leaf.w/2,hs:leaf.s+shift-leaf.us*leaf.w/2})
     if(kind==='outer'){
       // Distance from the transverse bedroom walk to the wardrobe face.
       turns.push(Math.abs(m-e)-1.74-1.49-.05)
     }
     const beds=[]
     for(const [,type,x,s,w,h] of fit){
       const anchor=Math.abs(s-current[edge])<Math.abs(s-current[mid])?edge:mid
       const next=s+bounds[anchor]-current[anchor]
       const gap=t=>Math.min(t-h/2-low,high-t-h/2)
       if(gap(s)<0)fixed.push([name,type,mm(-gap(s))])
       if(gap(next)<0)overlap.push([name,type,'wall'])
       if(type==='Bed'&&kind==='outer')beds.push([next,h])
       pieces.push({name,type,x,s:next,w,h})
     }
     if(kind==='outer'){
       const [[x,h],[y,H]]=beds
       minBedGap=Math.min(minBedGap,Math.abs(x-y)-(H+h)/2)
     }
   }
   for(const [i,p] of pieces.entries())for(const q of pieces.slice(i+1))
     if(Math.abs(p.x-q.x)<(p.w+q.w)/2&&Math.abs(p.s-q.s)<(p.h+q.h)/2)
       overlap.push([p.name,p.type,q.name,q.type])
   // Reuse study 42's sampled sweep and 35 mm reserve for all 12 leaves per side.
   for(const {label:door,hx,hs,turn,w,ux,us} of leaves){
     const near=pieces.filter(p=>Math.abs(p.x-hx)<w+p.w/2+.035&&Math.abs(p.s-hs)<w+p.h/2+.035)
     for(let i=0;i<=20;i++){
       const t=turn*i*Math.PI/40,c=Math.cos(t),s=Math.sin(t)
       for(let j=1;j<=20;j++){
         const x=hx+(ux*c+us*s)*w*j/20,v=hs+(us*c-ux*s)*w*j/20
         for(const p of near)if(Math.abs(x-p.x)<=p.w/2+.035&&Math.abs(v-p.s)<=p.h/2+.035)
           swing.push(door+' / '+p.name+' '+p.type)
       }
     }
   }
   const windows=glazing(bounds)
   const residual=Math.sqrt(local.slice(1,4).reduce((v,t,i)=>v+(t-bounds[i+1])**2,0)/3)
   const risks=type=>fixed.filter(t=>t[1]===type).length
   const row={side,label,rms:mm(residual),lit:windows.filter(o=>o.clear).length,
     slack:mm(Math.min(...windows.map(t=>t.margin-.06))),counts:[0,1,2,3].map(i=>windows.filter(t=>t.j===i&&t.clear).length).join('/'),
     fixed:fixed.length,bed:risks('Bed'),basin:risks('Basin'),overlap:overlap.length,swing:new Set(swing).size,
     aisle:mm(minBedGap),turn:mm(Math.min(...turns))}
   report.push(row)
   if(label==='trial')console.log(side,'frozen conflicts in mm',fixed)
   if(overlap.length||swing.length)console.log(side,label,'clashes after relocation',overlap,[...new Set(swing)])
   return row
 }
 const fitted=trial('280',actual)
 assert.deepEqual([fitted.lit,fitted.counts,fitted.overlap,fitted.swing],[9,'2/2/2/2',0,0])
 const revised=trial('276',[...actual.slice(0,4),110.68])
 assert.deepEqual([revised.lit,revised.counts,revised.slack,revised.overlap,revised.swing],[9,'2/2/2/3',7,0,0])
 const baseline=trial('271',current)
 assert.equal(baseline.fixed+baseline.overlap+baseline.swing,0)
 trial('local',local)
 // Test the first divider separately. Other partitions and their unresolved
 // marks stay fixed. A small adverse shift must not clip the first light.
 const firstOnly=current.slice()
 firstOnly[1]=98.88
 const isolated=trial('first',firstOnly)
 assert.deepEqual([isolated.lit,isolated.fixed,isolated.overlap,isolated.swing,isolated.aisle,isolated.turn],[7,0,0,0,1050,340])
 const first=glazing(firstOnly).find(o=>o.s===99.3)
 assert.equal(mm(first.margin-.06-.05),10)
 const candidate=trial('trial',selected)
 assert.equal(candidate.lit,9)
 assert.deepEqual([candidate.fixed,candidate.bed,candidate.basin,candidate.overlap,candidate.swing],[6,3,1,0,0])
 assert.deepEqual([candidate.counts,candidate.slack,candidate.aisle,candidate.turn],['2/2/3/2',20,1085,375])
 const reserve=trial('reserve',[current[0],98.86,102.56,107.04,current[4]])
 assert.equal(reserve.lit,9)
 // For each disputed light, test its divider 400 mm before or after the mark.
 // These are alternatives for screening, not claimed construction dimensions.
 for(let i=0;i<8;i++){
   const delta=held.map((s,j)=>(i&(1<<j)) ? .4 : -.4)
   const tag=delta.map(v=>v>0?'+':'-').join('')
   const variant=trial(tag,[current[0],...held.map((s,j)=>s+delta[j]),current[4]])
   assert.equal(variant.lit,9)
   const short=variant.aisle<420||variant.turn<210||variant.overlap||variant.swing
   assert.equal(Boolean(short),!['---','--+','-++','+++'].includes(tag))
 }
}
console.table(report)
