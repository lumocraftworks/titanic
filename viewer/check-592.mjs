// Price each delivery file once. Account for the best prior embedded
// choice when two trials concern the same file.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=n=>readFileSync('docs/spaces/'+n+'.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const names=['Accommodation.Basin.B','Accommodation.Bed.B','BasinMirrorWash63']
const whole=read('whole495'), rows=read('cabin592'),files=new Map(),keys=new Map()
for(const [n,f,,,b] of whole)if(names.includes(n))files.set(f,{base:+b,prior:+b,isolated:+b,best:+b})
assert.equal(files.size,38)
for(const [n,f,,,b,r,c] of whole){
 const p=files.get(f)
 // Keep the earlier benchmark independent of the subsequent trial in 599.
 if(!p||['Bed382','Parlour.Bed','Cabin26Bed','ThirdWash59'].includes(n))continue
 assert.equal(p.base,+b)
 const k=names.includes(n)?'isolated':'prior'
 p[k]=Math.min(p[k],+r,+c)
}
for(const n of ['lower547','mid547','rail582','aft576','combined560','dining555','trim572','forward566','room538','fixed525','tables515','plant587']){
 for(const [,,,,f,b,l,,,a,c] of read(n)){
   const p=files.get(f)
   if(!p)continue
   assert.equal(p.base,+b)
   p.prior=Math.min(p.prior,+l,...[a,c].filter(Boolean).map(Number))
 }
}
for(const p of files.values())p.best=Math.min(p.isolated,p.prior)
for(const [k,n,raw,price,f,b,l,a,c,i,j] of rows){
 const m=BigInt(k),p=files.get(f)
 assert.equal(m.toString(2).replaceAll('0','').length,+n)
 assert.equal(p.base,+b)
 const u=keys.get(m)??{n:+n,price:+price,net:-price,raw:+raw,files:new Set()}
 assert(!u.files.has(f))
 assert(u.price===+price&&u.raw===+raw)
 u.files.add(f)
 keys.set(m,u)
 assert([b,l,a,c,i,j].every(x=>Number.isInteger(+x)&&+x>0))
 if(!m)assert.equal(+a,p.base)
 if(Math.min(+i,+j)<p.best){
   p.best=Math.min(+i,+j)
   p.mask=k
 }
}
const all=[...keys.keys()].reduce((a,b)=>a|b)
for(let i=1n;i<=all;i<<=1n)assert(keys.has(i))
assert(keys.has(all))
for(const u of keys.values())assert.equal(u.files.size,files.size)
for(const [k,,,,f,,,a,c] of rows)keys.get(BigInt(k)).net+=Math.max(0,files.get(f).best-Math.min(+a,+c))
const best=[...keys].filter(([k])=>k).sort((a,b)=>b[1].net-a[1].net)[0]
const gain=[...files.values()].reduce((s,p)=>s+p.prior-p.best,0)
const positive=[...files.values()].filter(p=>p.prior>p.best).length
console.log('592',rows.length,positive,gain,String(best[0]),best[1].net,best[1].price)

assert.equal(rows.length,9120)
assert.equal(keys.size,240)
assert.equal(positive,24)
assert.equal(gain,15648)
assert.equal(best[0],78580325848903486032575992n)
assert.equal(best[1].net,3489)
const gains=rows.filter(r=>r[0]===String(best[0])).map(([,,,,f,,,a,c])=>Math.max(0,files.get(f).best-Math.min(+a,+c))).sort((a,b)=>b-a)
assert.equal(gains.filter(Boolean).length,15)
assert(gains.slice(0,4).reduce((a,b)=>a+b)<best[1].price)
assert(gains.slice(0,5).reduce((a,b)=>a+b)>best[1].price)
assert.equal(files.get('amidships-deck-fit-b18').best,77507)
