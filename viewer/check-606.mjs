// Price each delivery file once. Account for the best prior embedded
// choice when two trials concern the same file.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=n=>readFileSync('docs/spaces/'+n+'.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const names=['Pressure96', 'Level96', 'Smokebox92', 'Order96']
const whole=read('whole495'), rows=read('firing606'),files=new Map(),keys=new Map()
for(const [n,f,,,b] of whole)if(names.includes(n))files.set(f,{base:+b,prior:+b,isolated:+b,best:+b})
assert.equal(files.size,8)
for(const [n,f,,,b,r,c] of whole){
 const p=files.get(f)
 if(!p)continue
 assert.equal(p.base,+b)
 const k=names.includes(n)?'isolated':'prior'
 p[k]=Math.min(p[k],+r,+c)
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
console.log('606',rows.length,positive,gain,String(best[0]),best[1].net,best[1].price)


const results=rows.filter(r=>r[0]===String(best[0])).map(([,,,,f,,,a,c])=>{
 const p=files.get(f)
 return [f,p.base,p.prior,p.best,p.prior-p.best,Math.max(0,p.best-Math.min(+a,+c))]
}).sort((a,b)=>b[5]-a[5])
console.log(best[1].n,best[1].raw,JSON.stringify(results))

assert.equal(rows.length,1192)
assert.equal(keys.size,149)
assert.equal(all.toString(2).length,142)
assert.equal(positive,5)
assert.equal(gain,6348)
assert.equal(best[0],73786976294838206464n)
assert.equal(best[1].price,297)
assert.equal(best[1].raw,1128)
assert.equal(best[1].net,514)
assert.deepEqual(results.map(r=>r[5]),[279,269,263,0,0,0,0,0])
