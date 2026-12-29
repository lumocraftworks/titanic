// Compare the joint cost with the best self-contained choice already tested.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=n=>readFileSync('docs/spaces/'+n+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const rows=read('rail582'),masks=new Map(),files=new Map()
for(const row of rows){
 const [mask,count,raw,cost,file,size,local,, ,a,b]=row
 const k=BigInt(mask)
 assert.equal(k.toString(2).replaceAll('0','').length,+count)
 const m=masks.get(k)??{raw:+raw,cost:+cost,files:new Set()}
 assert.equal(m.raw,+raw)
 assert.equal(m.cost,+cost)
 assert(!m.files.has(file))
 m.files.add(file)
 masks.set(k,m)
 const p=files.get(file)??{base:+size,prior:+size,best:+size}
 assert.equal(p.base,+size)
 p.best=Math.min(p.best,+local,+a,+b)
 files.set(file,p)
}
assert.equal(files.size,8)
for(const m of masks.values())assert.equal(m.files.size,8)
assert.equal(masks.get(1n).raw,840)
assert.equal(masks.get(1n).cost,242)
const all=[...masks.keys()].reduce((a,b)=>a|b,0n)
assert(masks.has(all))
for(let bit=1n;bit<=all;bit<<=1n){
 assert(masks.has(bit))
 assert(masks.has(bit|1n))
}
const separate=read('lower547').concat(read('fixed525'),read('combined560'),read('aft576'))
for(const [,,,,file,size,local,,,a,b] of separate){
 const p=files.get(file)
 if(!p)continue
 assert.equal(p.base,+size)
 p.prior=Math.min(p.prior,+local,+a,+b)
}
let gain=0
for(const p of files.values()){
 p.best=Math.min(p.best,p.prior)
 gain+=p.prior-p.best
}
const shared=new Map([...masks].map(([k,m])=>[k,-m.cost]))
for(const [mask,,,,file,,,a,b] of rows){
 const k=BigInt(mask)
 shared.set(k,shared.get(k)+Math.max(0,files.get(file).best-Math.min(+a,+b)))
}
const best=[...shared].sort((a,b)=>b[1]-a[1])[0]
console.log('582',rows.length,files,gain,best)
assert.equal(rows.length,904)
assert.equal(gain,170)
assert.equal(files.get('bow').best,1207832)
assert.deepEqual(best,[9007199254740993n,361])
assert.equal(shared.get(1n),337)
assert.equal(shared.get(2251799813685249n),236)
