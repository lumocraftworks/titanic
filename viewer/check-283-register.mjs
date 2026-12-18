// A width-dependent alternative to the full-beam chain in study 275.
// All candidate rectangles stay local to this diagnostic.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,q} from './walk.js'
const ft=.3048,pitch=3*ft/22.08461
const plate=col=>q.frameZero+(3405.690-col)*pitch
const court=col=>156.30+(4204-col)*(156.30-18.12)/(9770-4204)
const near=(a,b,t=.001)=>Math.abs(a-b)<t
const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1)
 .map(r=>r.split(',')).filter(r=>r[0]==='D'&&r[8]==='shell.Lights.glass')
const margin=(s,half)=>Math.min(...rows.map(r=>Math.abs(+r[2]-s)-r[7]/2-half))
const marks=rows.filter(r=>near(+r[2],107.55))
assert.equal(marks.length,4)
const [front,end]=q.passenger.dining
assert(near(end-front,112*ft)&&margin(end,.05)<0)
const steward=q.stewards[3]+(2832-3000)*pitch
assert(near(steward,108.878)&&near(plate(3000),108.857))
const dining=108.8,pantry=dining+56*ft,kitchen=pantry+45*ft
assert([dining,pantry,kitchen].every(s=>margin(s,.05)>.1))
const start=plate(1852),step=1370-1329
const center=start+70*ft,wing=center-step*pitch,after=wing+88*ft
const [currentStart,currentWing]=q.secondClass.saloon
assert(near(start,156.390)&&near(wing,currentWing,.003)&&start-currentStart>1.6)
assert(near((start-kitchen)/ft,55.13,.01))
assert(margin(start,.06)>.1&&margin(center,.06)<-.030&&margin(wing,.06)>.36)
assert(margin(after,.05)>.006&&margin(after,.05)<.015&&margin(after-pitch,.05)<0)
console.log('D trial',{dining,pantry,kitchen,start,center,wing,after})
console.log('Aft margin and one-pixel sensitivity in metres',margin(after,.05),margin(after-pitch,.05))

// Use a common test line within all proposed widths. Preserve the weather
// hatch size as a separate sensitivity case on each centre.
const B=[court(3487),court(3392)],C=[court(3482),court(3375)],D=[plate(1438),plate(1370)]
const outer=8.5
for(const sign of [-1,1]){
 const x=outer*sign
 const contains=([k,a,b,l,r],s)=>s>a&&s<b&&x>l&&x<r
 for(const deck of ['B','C'])assert(nav.obstacles.some(row=>row[0]===deck&&
   near(row[1],q.hatchStations[3])&&near(row[2]-row[1],6.5*ft)&&near(row[4]-row[3],9*ft)&&contains(row,176)))
 const table=nav.obstacles.find(row=>row[0]==='j'&&contains(row,174.32)&&near(row[2]-row[1],1.86))
 assert(table)
 for(const [a,b] of [B,C,D]){
   const middle=(a+b)/2,span=6.5*ft/2
   assert(b>a&&q.hatchStations[3]-a>1.6)
   for(const [u,v] of [[a,b],[middle-span,middle+span]]){
     assert(Math.min(v,table[2])-Math.max(u,table[1])>.60)
   }
 }
}
console.log('Both after table groups conflict at |x| = 8.5 m for all six proposed longitudinal fits.',{B,C,D})
