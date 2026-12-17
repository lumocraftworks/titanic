import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav} from './walk.js'
const expected=[],baths=[]
for(const [level,items] of [['B',nav.forwardFit],['B',nav.midFit],['C',nav.fit28]]){
 for(const [n,t,x,s,w,h,sign,axis] of items){
   const [l,d]=axis?[w,h]:[h,w]
   if(t==='Basin'&&/^[BC]-\d+$/.test(n)){
     assert(l>=.55&&d>=.43,n)
     expected.push([n,x,s,Math.abs(x)<11.5&&!['B-15','B-16'].includes(n)])
   }
   if(t==='Bath'){
     assert(l>=1.54&&d>=.69,n)
     baths.push([level,n,x,s])
   }
 }
}
assert.deepEqual(expected.sort(),[...nav.washstands67].sort())
assert.deepEqual(baths.sort(),[...nav.baths67].sort())
assert.equal(expected.length,215)
assert.equal(expected.filter(a=>a[3]).length,162)
assert.equal(baths.length,42)
const rows=readFileSync('docs/spaces/cabins67.csv','utf8').trim().split('\n').slice(1)
assert.equal(rows.length,241)
assert.equal(rows.filter(r=>r.includes(',bedroom,')).length,234)
for(const [name,,,back] of expected){
 const row=rows.find(r=>r.startsWith(name+','))
 assert(row.includes(back?',cabinet,':',lower only,'),name)
}
console.log('241 audit entries, 215 washstands, 162 mirror backs, 42 baths checked')
