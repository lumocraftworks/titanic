// Compare two photographs of the same plan. Only a ratio within a single
// photograph enters the test. The metre estimates inherit the model scale.
import {nav,q,grandCurve} from './walk.js'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const entries=readFileSync('docs/spaces/grand292.csv','utf8').trim().split('\n').slice(1)
const rows=entries.map(line=>{
 const [deck,...values]=line.split(',')
 const [y,g,b,t,f,e,w,h,x0,y0,G,B,T,F,lo,hi,j]=values.map(Number)
 assert(g>b&&b>t&&t>e&&e>=f)
 assert(G>B&&B>T&&T>F&&hi>j&&j>lo)
 assert(y+260<=3934&&x0+840<=w&&y0+475<=h)
 const level=deck==='D'?'d':deck==='E'?'e':deck
 const [,,turn,centre,foot]=nav.stairs.find(([n,k])=>n==='Grand forward'&&k===level)
 const bank=nav.obstacles.find(([k,a,,l,r])=>k===level&&l<0&&r>0&&Math.abs(a-q.liftFront)<.01)
 assert(bank&&nav.wells.some(([k,s])=>k===level&&s===bank[2])===(deck!=='E'))
 const width=hi-lo
 return {deck,span:g-f,turn:g-t,bow:e-f,ratio:(G-F)/width,offset:(j-(hi+lo)/2)/width,
  model:foot+grandCurve('forward',level).bow-bank[1],centre,divided:nav.divided.some(i=>nav.stairs[i][1]===level)}
})
assert.equal(rows.map(r=>r.deck).join(''),'ABCDE')
const [a,b,c,d,e]=rows
// Even at ±3 pixels per mark the D centre projects past all four others.
const others=[a,b,c,e]
assert(d.span-6>Math.max(...others.map(r=>r.span))+6)
assert(Math.max(...rows.map(r=>r.turn))-Math.min(...rows.map(r=>r.turn))<=5)
assert(d.ratio>Math.max(...others.map(r=>r.ratio))*1.07)
assert(d.bow>a.bow&&e.bow===0&&e.offset<-.14)
assert(rows.slice(0,4).every(r=>Math.abs(r.offset)<.02))
const mean=key=>(a[key]+b[key]+c[key])/3
for(const r of rows){
 const delta=mean('model')*r.span/mean('span')-r.model
 console.log(r.deck,'gate–turn',r.turn,'gate–foot',r.span,'detail ratio',r.ratio.toFixed(3),'relative shift m',delta.toFixed(2))
}
assert(rows.every(r=>r.centre===0))
assert(a.model===b.model&&b.model===c.model)
assert(e.model<a.model&&d.model>a.model)
assert(!e.divided&&d.divided)
