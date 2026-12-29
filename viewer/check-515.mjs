// Validate the offline comparison against today's encoded whole-file register.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const rows=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const base=new Map(rows('whole495').filter(r=>r[0]==='PassengerTable').map(r=>[r[1],[+r[4],+r[6]]]))
const trials=rows('tables515')
assert.equal(base.size,3)
assert.equal(trials.length,128*base.size)
const ranked=[]
for(let mask=0;mask<128;mask++){
 const subset=trials.filter(row=>+row[0]===mask)
 assert.deepEqual(subset.map(r=>r[4]),[...base.keys()])
 const cost=+subset[0][3]
 let recoverable=0
 for(const row of subset){
   const [id,count,raw,encoded,,original,local,external,mixed]=row.map(Number)
   assert.equal(count,id.toString(2).replaceAll('0','').length)
   assert.equal(encoded,cost)
   assert.equal(raw>0,mask>0)
   assert.deepEqual([original,local],base.get(row[4]))
   assert(external>0&&mixed>0)
   if(!mask)assert.equal(external,original)
   recoverable+=local-Math.min(local,external,mixed)
 }
 if(mask)ranked.push([cost-recoverable,mask,cost,recoverable])
}
ranked.sort((a,b)=>a[0]-b[0])
assert.deepEqual(ranked[0],[-10,24,1151,1161])
console.log('515 ·',ranked.length,'table dictionaries. Best cold deficit in bytes',ranked[0][0])
