// Independent E / F registration. Study 317. No edits to exported doors.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,q,clear,useDoorCollision} from './walk.js'
const read=p=>readFileSync(p,'utf8')
const csv=p=>read('docs/spaces/'+p+'.csv').trim().split('\n').slice(1).map(line=>line.split(','))
const marks=JSON.parse(read('exterior/ports244.json'))
const atlas=JSON.parse(read('docs/spaces/manifest.json'))
const room=id=>atlas.spaces.find(o=>o.id===id)
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
function fit(pairs){
 const x=mean(pairs.map(([u])=>u)),y=mean(pairs.map(([,s])=>s))
 const m=mean(pairs.map(([u,s])=>(u-x)*(s-y)))/mean(pairs.map(([u])=>(u-x)**2))
 const at=u=>y+(u-x)*m
 const rms=Math.sqrt(mean(pairs.map(([u,s])=>(at(u)-s)**2)))
 return {at,rms,m}
}
const data=csv('ports317')
const profile=(d,a,b)=>marks.filter(([k,s,,,label])=>k===1&&label===d&&s>=a&&s<=b).map(([,s])=>s).sort((a,b)=>a-b)
const lights=profile('E',42.7,66.6)
assert.deepEqual(lights,data.filter(([,k])=>k!=='unpaired').map(([,k,s])=>Number(s)))
const pairs=key=>data.filter(([,k])=>k===key).map(([u,,s])=>[+u,+s])
const E=fit(pairs('fit')),errors=pairs('hold').map(([u,s])=>Math.abs(E.at(u)-s))
const modelF=profile('F',37.01,75.25)
const plates=csv('ports310').filter(([side,,k])=>side==='S'&&k==='fit')
assert.equal(plates.length,modelF.length)
const F=fit(plates.map(([,u],i)=>[+u,modelF[i]]))
console.log('E and F fits',E,F,'held errors',errors)
assert(E.rms<.03&&F.rms<.03&&errors.length===3&&Math.max(...errors)<.06)
for(const [u] of pairs('unpaired'))assert(lights.every(s=>Math.abs(E.at(u)-s)>.8))
const [inner,axis]=q.passage.bathPassage
const line=q.passage.bathUpperF
assert(Math.abs(F.at(649)-line)<.01)
const e25=[E.at(765),E.at(725)]
const centre=E.at(745)
const e24=[E.at(725),E.at(552)]
const lift=E.at(704),after=E.at(250)
assert(line>e24[0]&&line<e24[1]&&line-e25[1]>.95)
assert(lift-q.liftFront>.24&&after-62.80>.43)
for(const u of [725,765]){
 // For comparison, the gate/wall registration of study 303.
 const where=53.4+(704-u)*(62.8-53.4)/(704-250)
 assert(where<line-.70)
}
assert(line>room('E044').box[0]&&line<room('E044').box[1])
console.log('E lift and aft wall',lift,after,'E-25',e25,'E-24 span',e24,'offset',line-centre)
const row=(x,half)=>202+x*(860-202)/half
// Study 327. Even at Harder's larger 12 in estimate, the entire circle
// sits inside the E cabin bay if raised directly over the model spindle.
const slide=nav.leaves.find(o=>o.gate327==='X153')
const spindle={x:slide.x+slide.w/2+.048,s:line-.244}
const radius=.3048/2
assert(spindle.s-radius>e24[0]&&spindle.s+radius<e24[1])
assert(spindle.s-radius-e25[1]>.55)
for(const half of [13.75,14.02])assert(row(spindle.x-radius,half)>653)
console.log('Spindle projection',spindle,'12 in plate edge to E-25 passage',spindle.s-radius-e25[1])
const projected=[]
for(const half of [13.75,14.02]){
 const rows=[-.429,0,.429].map(dx=>row(axis+dx,half))
 assert(rows[0]>530&&rows[0]<653&&rows[2]>653&&rows[2]<846)
 projected.push(rows)
}
assert(projected[0][1]>653&&projected[1][1]<653)
console.log('Figure 5 E-24 / E-23 partition at row 653, candidate projections',projected)
const foot=.3048
const pitch=foot*3
const length=(a,b)=>F.at(b)-F.at(a)
const dimensions=[[649,569,9],[569,516,6],[516,421,10.5],[421,327,10.5],[649,327,35.5]]
for(const [a,b,feet] of dimensions){
 const d=length(a,b)
 assert(Math.abs(d-feet*foot)<.16)
 console.log('F columns',a,b,'from',F.at(a),'to',F.at(b),'length',d,'versus',feet*foot)
}
const width=3.5*foot
const left=axis-width/2,right=axis+width/2
const start=line,end=F.at(327)
const watertight=[axis-1.25*foot,axis+1.25*foot]
assert(left<watertight[0]&&right>watertight[1])
const casing=room('F031').box
assert(casing[0]<F.at(407)&&casing[3]>left-17*foot)
const fittings=nav.leisureFit.filter(([k,label,x,s,w,h])=>k==='Bath'&&x-w/2<right&&x+w/2>left&&s-h/2<end&&s+h/2>start)
assert.deepEqual(fittings,[])
const walls=nav.obstacles.filter(([k,a,b,l,r])=>k==='Bath'&&a<end&&b>start&&l<right&&r>left&&b-a<.11)
assert.equal(walls.length,4)
assert(walls.every(([,a,b])=>a<start||b>end))
console.log('Proposed passage',left,right,'existing conflicts',fittings.map(r=>r[1]),walls.map(([,a,b])=>(a+b)/2))
// Evaluate a full-scale trial on the available slab. Count surviving
// conflicts separately. No collision geometry is removed in the viewer.
useDoorCollision()
let points=0,conflicts=0
for(let i=0;i<=440;i++){
 const s=start+(end-start)*i/440
 for(const dx of [-.12,0,.12]){
  const x=axis+dx
  assert(nav.areas.some(([k,a,b,l,r])=>k==='Bath'&&a<=s&&s<=b&&l<x&&x<r))
  assert(x-.21>watertight[0]&&x+.21<watertight[1])
  if(!clear(x,-s,'Bath'))conflicts++
  points++
 }
}
assert.equal(conflicts,0)
assert(clear(axis,-start,'Bath')&&clear(inner,-start,'Bath'))
const spare=6*foot-1.82
assert(spare>0&&spare<.01&&spare-.035<0)
const eBay=F.at(569)-F.at(649)
const ash=F.at(516)-F.at(569)
assert(eBay+ash>4.5&&Math.abs(ash-2*pitch)<.03)
console.log('Floor samples',points,'with present collisions',conflicts)
