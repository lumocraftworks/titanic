// Price one copy of each cabin file. A visitor need not visit all regions.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const packets=new Map()
for(const [family,file,,,size,,local] of read('whole495')){
 if(!['PassageTrim','RoomLeaf'].includes(family))continue
 const entry=packets.get(file)??{original:+size,local:+size}
 assert.equal(entry.original,+size)
 entry.local=Math.min(entry.local,+local)
 packets.set(file,entry)
}
assert.equal(packets.size,3)
const rows=read('trim572'),groups=new Map()
for(const row of rows){
 const [mask,count,raw,cost,file,size,local,shared,mixed,es,em]=row
 const packet=packets.get(file)
 assert.equal(packet.original,+size)
 assert.equal(packet.local,+local)
 const key=BigInt(mask)
 assert.equal(key.toString(2).replaceAll('0','').length,+count)
 const item=groups.get(key)??{files:new Set(),raw:+raw,cost:+cost}
 assert(!item.files.has(file))
 assert.equal(item.cost,+cost)
 assert.equal(item.raw,+raw)
 item.files.add(file)
 groups.set(key,item)
 if(!key){
  assert.equal(cost,'0')
  assert.equal(mixed,em)
  packet.joint=Math.min(+local,+mixed)
 }
}
for(const item of groups.values())assert.equal(item.files.size,3)
for(let i=0n;i<54n;i++)for(const mask of [0n,32768n,2199023255552n]){
 assert(groups.has(mask|(1n<<i)))
}
assert(groups.has((1n<<54n)-1n))
assert.equal(groups.size,162)
// Include the separate door trials before pricing the joint version.
const separate=read('room538'),choices=separate.concat(rows)
for(const [f,p] of packets){
 const eligible=choices.filter(row=>row[4]===f)
 p.prior=Math.min(p.local,...separate.filter(row=>row[4]===f).map(row=>Math.min(+row[9],+row[10])))
 p.best=Math.min(p.prior,...eligible.map(row=>Math.min(+row[9],+row[10])))
 p.winner=eligible.find(row=>Math.min(+row[9],+row[10])===p.best)?.[0]
}
function net(mask){
 let change=-groups.get(mask).cost
 for(const [, , , ,f,,,a,b] of rows.filter(row=>BigInt(row[0])===mask)){
   const p=packets.get(f)
   change+=Math.max(0,p.best-Math.min(+a,+b))
 }
 return change
}
const best=[...groups.keys()].filter(k=>k!==0n).map(k=>[net(k),k]).sort(([a],[b])=>b-a)
console.log('572',rows.length,'trials',packets,best[0])
assert.deepEqual(best[0],[88,32770n])
const change=[...packets.values()].reduce((total,p)=>total+p.prior-p.best,0)
assert.equal(change,6445)
assert.equal(packets.get('bridge-deck-cabins').winner,'2199023255553')
assert.equal(packets.get('amidships-deck-cabins').winner,'32770')
