// Reconstruct the registration before touching the existing 489 assignments.
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {marks489} from './marks489.mjs'

const read=name=>readFileSync('docs/spaces/'+name,'utf8')
const csv=name=>read(name+'.csv').trim().split('\n').slice(1).map(s=>s.split(','))
const {bulkheads:lower}=JSON.parse(read('manifest.json'))
const frames=Object.fromEntries(csv('frames310').map(([letter,,,,f])=>[letter,+f]))
const pitch=.9144
// Upper E is one pitch forward of the lower atlas. Reuse 310's frame
// differences independently of any marks in the rooms being tested.
const upper=k=>lower.E-pitch+(frames.E-frames[k])*pitch
const E=upper('E'),F=upper('F'),D=upper('D')
assert.deepEqual([D,E,F].map(z=>+z.toFixed(4)),[22.1764,37.7212,54.1804])
const fixed=n=>+n.toFixed(4)
const mouths=[15.5,10.5,5.5].map(n=>fixed(E-n*pitch))
assert.deepEqual(mouths,[23.548,28.12,32.692])
// x in pixels from the left edge of the 1550 px crop, 6600 px original.
// These are independent readings of each side at the passage ends.
const sides=[[[947,972],[839,858],[729,751]],[[949,969],[842,861],[729,751]]]
const cols=sides[0].map(([a,b],i)=>(a+b+sides[1][i][0]+sides[1][i][1])/4)
const current=[24.9196,30.406,35.8924]
const registration=['control,px_per_m,fore_s,middle_s,aft_s,fore_change_m,middle_change_m,aft_change_m']
for(const [key,a,u,b,v] of [
 ['489 lower estimate',lower.E,614,lower.F,218],
 ['EF lower',lower.E,616,lower.F,220],['EF upper',E,616,F,220],
 ['DE lower',lower.E,616,lower.D,1020],['DE upper',E,616,D,1020],
 ['DE upper return',E,616,D,994],['CE lower',lower.E,616,lower.C,1390]
]){
 const scale=(u-v)/(b-a),at=x=>a+(u-x)/scale
 const s=(key.startsWith('489')?[959,847,738]:cols).map(at)
 const delta=s.map((t,i)=>t-current[i])
 assert(delta.every(n=>n<0))
 if(key==='EF upper'){
   assert.equal(fixed(scale*pitch),22)
   for(const bank of sides)for(const [i,pair] of bank.entries()){
     // Each face rounds to the same frame for ±3 px reading error.
     for(const [j,x] of pair.entries())for(const err of [-3,3]){
       const n=Math.round((E-at(x+err))/pitch)
       assert.equal(fixed(E-n*pitch),fixed(mouths[i]+(j?-.5:.5)*pitch))
     }
   }
 }
 registration.push([key,...[scale,...s,...delta].map(fixed)].join(','))
}
const limits=[17,16,15,11,10,8,6,5,3,0].map(n=>fixed(E-n*pitch))
const lights=['id,station_m,side,current_room,trial_destination,axis_m,residual_mm,nearest_wall_s,rim_margin_mm']
const panes=csv('windows28'),seen=[],margin=[]
for(const [id,k,t,d,,,room] of marks489){
 const [deck,side,s,,,w,h,D]=panes[id-1]
 assert.deepEqual([deck,side,+s,+D*1000],['F',k<0?'port':'starboard',t,d])
 const nearest=limits.reduce((a,b)=>Math.abs(t-a)<Math.abs(t-b)?a:b)
 const axis=mouths.find(m=>Math.abs(t-m)<pitch/2)
 const m=Math.abs(t-nearest)-.037-1.14*.383*d/1000
 assert(m>.246,id)
 margin.push(m)
 if(axis){
   assert(Math.abs(t-axis)<.043&&room,id)
   seen.push(id)
 }
 lights.push([id,s,side,room?'R36-'+room:'passage',axis?'passage':'room',axis,axis?Math.round((t-axis)*1000):'',nearest,Math.round(m*1000)].join(','))
}
assert.deepEqual(seen,[318,319,353,354,398,400])
function record(name,rows){
 const data=rows.join('\n')+'\n'
 if(process.argv.includes('--write493'))writeFileSync('docs/spaces/'+name+'.csv',data)
 assert.equal(read(name+'.csv'),data)
}
record('controls493',registration)
record('placement493',lights)
console.log('17 existing shell marks, 6 proposed passage lights, minimum rim margin mm',Math.round(1000*Math.min(...margin)))
// The walk controller indexes obstacle arrays at import. A separate
// process keeps the hypothetical layout out of other checks and the site.
console.log(execFileSync(process.execPath,['viewer/trial493.mjs'],{encoding:'utf8'}).trim())
