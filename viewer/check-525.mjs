// Compare like-for-like cold downloads. Never charge a second transfer
// for a template already included in an embedded file.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const rows=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(x=>x.split(','))
const files=rows('whole495').filter(r=>r[0]==='Fixed')
const trials=rows('fixed525')
assert.equal(files.length,5)
assert.equal(trials.length,files.length*2)
let extra=0,embedded=0,cost=0
for(const [,file,,,baseline,,prior] of files){
 const [control,common]=trials.filter(r=>r[4]===file)
 for(const [mask,row] of [control,common].entries()){
   assert.equal(+row[0],mask)
   assert.equal(+row[1],mask)
   assert.equal(row[5],baseline)
   assert.equal(row[6],prior)
   assert(row.slice(5).every(n=>Number.isInteger(+n)&&+n>0))
 }
 assert.deepEqual(control.slice(7,9),control.slice(9))
 assert.equal(control[7],baseline)
 assert.equal(+common[2],840)
 cost ||= +common[3]
 assert.equal(+common[3],cost)
 const local=Math.min(+prior,+control[8])
 extra+=local-Math.min(local,+common[7],+common[8])
 embedded+=local-Math.min(local,+common[9],+common[10])
}
assert(cost>0)
console.log('525 · fixed rail candidates, cold savings in bytes',{shared:extra-cost,embedded,cost})
