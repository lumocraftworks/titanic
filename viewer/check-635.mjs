// Price each delivery file once. Account for the best prior embedded
// choice when two trials concern the same file.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=n=>readFileSync('docs/spaces/'+n+'.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const names=['Case130','CabinBunk63']
const whole=read('whole495'), rows=read('bunk635'),files=new Map(),keys=new Map()
for(const [n,f,,,b] of whole)if(names.includes(n))files.set(f,{base:+b,prior:+b,best:+b})
assert.equal(files.size,21)
for(const [n,f,,,b,r,c] of whole){
 const p=files.get(f)
 if(!p)continue
 assert.equal(p.base,+b)
 p.prior=Math.min(p.prior,+r,+c)
}
for(const n of ['lower547','mid547','rail582','aft576','combined560','dining555','trim572','forward566','room538','fixed525','tables515','plant587','cabin592','berth599','firing606','seat614','press619','rim625','case629']){
 for(const [,,,,f,b,l,,,a,c] of read(n)){
   const p=files.get(f)
   if(!p)continue
   assert.equal(p.base,+b)
   p.prior=Math.min(p.prior,+l,...[a,c].filter(Boolean).map(Number))
 }
}
for(const p of files.values())p.best=p.prior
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
console.log('635',rows.length,positive,gain,String(best[0]),best[1].net,best[1].price)


const results=rows.filter(r=>r[0]===String(best[0])).map(([,,,,f,,,a,c])=>{
 const p=files.get(f)
 return [f,p.base,p.prior,p.best,p.prior-p.best,Math.max(0,p.best-Math.min(+a,+c))]
}).sort((a,b)=>b[5]-a[5])
assert.equal(rows.length,18018)
assert.equal(keys.size,858)
assert.equal(all.toString(2).length,213)
const pair=(1n<<14n)|(1n<<69n)
for(const seed of [1n<<14n,1n<<69n,pair])
 for(let bit=1n;bit<=all;bit<<=1n)assert(keys.has(seed^bit))
assert.equal(positive,1)
assert.equal(gain,149)
assert.equal(best[0],pair)
assert.equal(best[1].raw,1104)
assert.equal(best[1].price,268)
assert.equal(best[1].net,45)
assert.deepEqual(results.filter(r=>r[5]),[
 ['bridge-deck-fit-f1',28554,28554,28405,149,188],
 ['bridge-deck-fit-f2',55892,55892,55892,0,125]
])
assert(results.every(r=>r[5]<best[1].price))
