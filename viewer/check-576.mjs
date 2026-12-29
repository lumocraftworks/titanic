// Competing encodings of one file cannot be charged as independent savings.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=n=>readFileSync('docs/spaces/'+n+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const packets=new Map(), masks=new Map()
const rows=read('aft576')
for(const row of rows){
 const [mask,count,raw,cost,file,base,local]=row
 const key=BigInt(mask)
 assert.equal(+count,key.toString(2).replaceAll('0','').length)
 const s=masks.get(key)??{files:new Set(),bytes:+cost,size:+raw}
 assert.equal(s.bytes,+cost)
 assert.equal(s.size,+raw)
 assert(!s.files.has(file))
 s.files.add(file)
 masks.set(key,s)
 const p=packets.get(file)??{original:+base,prior:+base,best:+base}
 assert.equal(p.original,+base)
 p.best=Math.min(p.best,+local,+row[9],+row[10])
 packets.set(file,p)
}
assert.equal(packets.size,5)
for(const s of masks.values())assert.equal(s.files.size,5)
for(let i=0n;i<61n;i++){
 assert(masks.has(1n<<i))
 for(let j=0n;j<7n;j++)assert(masks.has((1n<<j)|(1n<<i)))
}
assert(masks.has((1n<<61n)-1n))
for(const study of ['room538','trim572','combined560','forward566','lower547','mid547','fixed525','dining555']){
 for(const row of read(study)){
   const p=packets.get(row[4])
   if(!p)continue
   assert.equal(+row[5],p.original)
   p.prior=Math.min(p.prior,+row[6],+row[9],+row[10])
 }
}
for(const p of packets.values())p.best=Math.min(p.prior,p.best)
const net=new Map([...masks].map(([key,item])=>[key,-item.bytes]))
for(const [mask,,,,f,,,a,b] of rows){
 const k=BigInt(mask)
 net.set(k,net.get(k)+Math.max(0,packets.get(f).best-Math.min(+a,+b)))
}
const top=[...net].sort((a,b)=>b[1]-a[1])[0]
console.log('576',rows.length,'trials',packets,top)
assert.equal(masks.size,463)
assert.deepEqual(top,[4194320n,170])
assert.equal(packets.get('after-deck-cabins').prior-packets.get('after-deck-cabins').best,1454)
// Use the 560 treatment of dining furniture where it beats this one.
// Both encoders independently check the same 5712 template bytes.
const gains=new Map()
for(const [mask,,size,cost,file,,,a,b] of rows.concat(read('combined560'))){
 if(mask!=='24'||!packets.has(file))continue
 assert.equal(+size,5712)
 assert.equal(+cost,1151)
 gains.set(file,Math.max(gains.get(file)??0,packets.get(file).best-Math.min(+a,+b)))
}
assert.equal([...gains.values()].reduce((a,b)=>a+b,0)-1151,158)
