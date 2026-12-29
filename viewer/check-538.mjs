// Compare independent per-region choices with the cost of one shared
// dictionary. A shape paid for once may benefit only a single region.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const rooms=read('whole495').filter(r=>r[0]==='RoomLeaf')
const rows=read('room538')
assert.equal(rooms.length,3)
const masks=new Set(rows.map(r=>+r[0]))
assert.equal(masks.size,96)
assert.equal(rows.length,masks.size*rooms.length)
const pairs=new Set(),local=new Map(),embedded=new Map()
for(const [,file,,,base,,prior] of rooms){
 const [r]=rows.filter(r=>r[4]===file&&r[0]==='0')
 assert.equal(+r[7],+base)
 local.set(file,Math.min(+base,+prior,+r[8]))
}
const results=[]
for(const mask of masks){
 assert(Number.isSafeInteger(mask)&&mask>=0&&mask<2**47)
 let pay=0,gross=0,used=0
 const selection=rows.filter(r=>+r[0]===mask)
 assert.equal(selection.length,3)
 for(const [,count,raw,cost,file,base,prior,shared,mixed,alone,combination] of selection){
   assert.equal(+count,mask.toString(2).replaceAll('0','').length)
   assert(!pairs.has(file+'/'+mask))
   pairs.add(file+'/'+mask)
   const original=rooms.find(r=>r[1]===file)
   assert.equal(base,original[4])
   assert.equal(prior,original[6])
   assert.equal(+cost,+selection[0][3])
   assert.equal(raw,selection[0][2])
   assert([base,prior,shared,mixed,alone,combination].every(v=>Number.isInteger(+v)&&+v>0))
   pay=+cost
   const before=local.get(file),gain=before-Math.min(before,+shared,+mixed)
   gross+=gain
   if(gain)used++
   const saved=before-Math.min(before,+alone,+combination)
   if(!embedded.has(file)||embedded.get(file).saved<saved)embedded.set(file,{mask,saved})
 }
 results.push({mask,net:gross-pay,used})
}
for(let i=0;i<47;i++){
 assert(masks.has(2**i))
 if(i!==34)assert(masks.has(2**34+2**i))
}
results.sort((a,b)=>b.net-a.net||a.mask-b.mask)
const saving=[...embedded.values()].reduce((v,r)=>v+r.saved,0)
assert.deepEqual(results[0],{mask:2**34+32,net:4151,used:2})
assert.equal(saving,4418)
console.log('Room door trials',results.slice(0,2),embedded,saving)
