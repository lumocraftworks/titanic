// Charge the complete delivered files, including unchanged parts in each.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const families=new Set(['Dining25','Second.LongTable'])
const before=read('whole495').filter(r=>families.has(r[0]))
const rows=read('dining555')
assert.equal(before.length,2)
assert.equal(rows.length,2)
let saved=0,extra=0
for(const [family,file,,,original,,local] of before){
 const [row]=rows.filter(r=>r[4]===file)
 const [mask,count,raw,encoded,,base,packed,shared,mixed,embed,inline]=row
 assert.deepEqual([mask,count,raw,encoded],['0','0','0','0'])
 assert.deepEqual([base,packed,shared,embed,inline],[original,local,base,base,mixed])
 assert(+mixed>0&&+local>0&&+original>0)
 const choice=Math.min(+original,+local,+mixed)
 saved+=original-choice
 extra+=Math.min(+original,+local)-choice
 assert(families.delete(family))
}
assert.equal(families.size,0)
assert.deepEqual([saved,extra],[17902,3])
console.log('555 · local dining reuse, bytes saved relative to delivery and to previous local trial',saved,extra)
