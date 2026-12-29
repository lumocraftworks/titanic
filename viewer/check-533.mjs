// Full delivery sizes after room-specific fixture selection.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const csv=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const files=csv('whole495').filter(r=>r[0]==='Dresser392')
const trials=csv('dresser533')
assert.equal(files.length,4)
const masks=new Set([0,2**26-1])
for(let i=0;i<26;i++){
 masks.add(1<<i)
 masks.add(192|(1<<i))
 for(let j=0;j<i;j++)masks.add((1<<i)|(1<<j))
}
assert.equal(masks.size,377)
assert.equal(trials.length,files.length*masks.size)
const scores=[]
for(const mask of masks){
 const rows=trials.filter(r=>+r[0]===mask)
 const cost=+rows[0][3]
 let net=-cost,embedded=0
 for(const [,file,,,base,,prior] of files){
   const [row,other]=rows.filter(r=>r[4]===file)
   assert(row&&!other)
   assert.equal(+row[1],mask.toString(2).replaceAll('0','').length)
   assert.equal(+row[3],cost)
   assert.deepEqual(row.slice(5,7),[base,prior])
   assert(row.slice(5).every(x=>Number.isInteger(+x)&&+x>0))
   const control=trials.find(r=>+r[0]===0&&r[4]===file)
   assert.equal(control[7],base)
   const local=Math.min(+base,+prior,+control[8])
   net+=local-Math.min(local,+row[7],+row[8])
   embedded+=local-Math.min(local,+row[9],+row[10])
 }
 scores.push({mask,cost,net,embedded})
}
scores.sort((a,b)=>b.net-a.net)
assert.deepEqual(scores[0],{mask:192,cost:481,net:901,embedded:3})
console.log('533 · dressing tables',scores.length,'sets',scores[0])
