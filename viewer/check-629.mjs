// Price each delivery file once. Account for the best prior embedded
// choice when two trials concern the same file.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=n=>readFileSync('docs/spaces/'+n+'.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const names=['Case130','PermanentBerth496','PermanentEdge496']
const whole=read('whole495'), rows=read('case629'),files=new Map(),keys=new Map()
for(const [n,f,,,b] of whole)if(names.includes(n))files.set(f,{base:+b,prior:+b,isolated:+b,best:+b})
assert.equal(files.size,15)
for(const [n,f,,,b,r,c] of whole){
 const p=files.get(f)
 if(!p)continue
 assert.equal(p.base,+b)
 const k=names.includes(n)?'isolated':'prior'
 p[k]=Math.min(p[k],+r,+c)
}
for(const n of ['lower547','mid547','rail582','aft576','combined560','dining555','trim572','forward566','room538','fixed525','tables515','plant587','cabin592','berth599','firing606','seat614','press619','rim625']){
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
console.log('629',rows.length,positive,gain,String(best[0]),best[1].net,best[1].price)


const results=rows.filter(r=>r[0]===String(best[0])).map(([,,,,f,,,a,c])=>{
 const p=files.get(f)
 return [f,p.base,p.prior,p.best,p.prior-p.best,Math.max(0,p.best-Math.min(+a,+c))]
}).sort((a,b)=>b[5]-a[5])
console.log(best[1].n,best[1].raw,JSON.stringify(results))


assert.equal(rows.length,5265)
assert.equal(keys.size,351)
assert.equal(all.toString(2).length,70)
for(const mask of [8388607n,4194303n,4161535n,4161407n])
 for(let bit=1n;bit<=all;bit<<=1n)assert(keys.has(mask^bit))
assert.equal(positive,2)
assert.equal(gain,361)
assert.equal(best[0],4161407n)
assert.equal(best[1].raw,11040)
assert.equal(best[1].price,1379)
assert.equal(best[1].net,1029)
const gross=results.map(r=>r[5]).filter(Boolean)
assert.deepEqual(gross,[607,502,306,258,257,242,236])
assert(gross[0]+gross[1]<best[1].price)
assert(gross[0]+gross[1]+gross[2]>best[1].price)
