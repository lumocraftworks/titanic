// Compare alternatives for a region only once, even when several families recur.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=n=>readFileSync('docs/spaces/'+n+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const names=new Set(['Duplex578','AshEjector','BunkerLeaf','PlantGate','PlantTurbine','PlantMain','PlantPlatforms','PlantFrames'])
const files=new Map(), masks=new Map(), rows=read('plant587')
const allRows=read('whole495')
const isolated=allRows.filter(([name])=>names.has(name))
assert.deepEqual(new Set(isolated.map(r=>r[0])),names)
for(const [,f,,,base,a,b] of isolated){
 const data=files.get(f)??{base:+base,best:+base}
 assert.equal(data.base,+base)
 data.best=Math.min(data.best,+a,+b)
 data.prior=data.best
 files.set(f,data)
}
assert.equal(files.size,5)
// Credit other eligible self-contained encodings before adding machinery.
// Avoid selling the same bytes twice on the stern and after main deck.
for(const [,f,,,b,a,c] of allRows){
 const p=files.get(f)
 if(!p)continue
 assert.equal(p.base,+b)
 p.prior=p.best=Math.min(p.best,+a,+c)
}
for(const n of ['fixed525','rail582','lower547']){
 for(const [,,,,f,b,l,,,a,c] of read(n)){
   const p=files.get(f)
   if(!p)continue
   assert.equal(p.base,+b)
   p.prior=p.best=Math.min(p.best,+l,...[a,c].filter(Boolean).map(Number))
 }
}
for(const [mask,n,raw,cost,file,b,l,s,m,i,j] of rows){
 const key=BigInt(mask)
 const state=masks.get(key)??{cost:+cost,net:-cost,raw:+raw,seen:new Set()}
 assert(!state.seen.has(file))
 assert.equal(state.cost,+cost)
 assert.equal(state.raw,+raw)
 assert.equal(+n,key.toString(2).replaceAll('0','').length)
 state.seen.add(file)
 masks.set(key,state)
 const p=files.get(file)
 assert.equal(+b,p.base)
 assert([l,s,m,i,j].every(v=>Number.isInteger(+v)&&+v>0))
 if(!key)assert.equal(+s,p.base)
 p.best=Math.min(p.best,+i,+j)
}
const all=[...masks.keys()].reduce((a,b)=>a|b)
assert(masks.has(all))
for(let bit=1n;bit<=all;bit<<=1n){
 assert(masks.has(bit))
 for(let k=1n;k<bit;k<<=1n)assert(masks.has(k|bit))
}
for(const state of masks.values())assert.equal(state.seen.size,files.size)
for(const [mask,,,,f,,,s,m] of rows)
 masks.get(BigInt(mask)).net+=Math.max(0,files.get(f).best-Math.min(+s,+m))
const ranked=[...masks].filter(([k])=>k).sort((a,b)=>b[1].net-a[1].net)
const gain=[...files.values()].reduce((n,p)=>n+p.prior-p.best,0)
console.log('587',rows.length,'complete files',files,'local gain',gain,'shared gain',ranked[0])
assert.equal(rows.length,1275)
assert.equal(gain,2845)
assert.equal(ranked[0][0],256n)
assert.equal(ranked[0][1].net,-93)
assert.equal(files.get('bridge-deck-hold').best,192992)
