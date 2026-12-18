import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav} from './walk.js'
const rows=readFileSync('docs/spaces/cabins67.csv','utf8').trim().split('\n').slice(1)
const expected=[],baths=[]
for(const [level,items] of [['B',nav.forwardFit],['B',nav.midFit],['C',nav.fit28]]){
 for(const [n,t,x,s,w,h,sign,axis] of items){
   const [l,d]=axis?[w,h]:[h,w]
   if(t==='Basin'&&/^[BC]-\d+$/.test(n)){
     // A basin mounted close to a room boundary should present its taps
     // and cabinet to the room. Check both possible mounting axes.
     const [,,a,b,left,right]=rows.find(row=>row.startsWith(n+',')).split(',').map(Number)
     const front=axis?(sign>0?s-a:b-s):(sign>0?right-x:x-left)
     assert(front-d/2>.30,n+' basin faces a nearby room boundary')
     assert(l>=.55&&d>=.43,n)
     expected.push([n,x,s,(Math.abs(x)<11.5||n==='C-38')&&!['B-15','B-16'].includes(n)])
   }
   if(t==='Bath'){
     assert(l>=1.54&&d>=.69,n)
     baths.push([level,n,x,s])
   }
 }
}
assert.deepEqual(expected.sort(),[...nav.washstands67].sort())
assert.deepEqual(baths.sort(),[...nav.baths67].sort())
assert.equal(expected.length,216)
assert.equal(expected.filter(a=>a[3]).length,173)
for(const cabin of ['C-24','C-25'])assert(expected.some(([n,x,s,back])=>n===cabin&&back&&Math.abs(Math.abs(x)-11.31)<.001&&Math.abs(s-37.85)<.001))
assert.equal(baths.length,45)
assert.equal(rows.length,241)
assert.equal(rows.filter(r=>r.includes(',bedroom,')).length,234)
for(const [name,,,back] of expected){
 const row=rows.find(r=>r.startsWith(name+','))
 assert(row.includes(back?',cabinet,':',lower only,'),name)
}
console.log('241 audit entries, 216 washstands, 173 mirror backs, 45 baths checked')
