// Offline study. Count each delivery file once, including the combined bridge packet.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const bases=new Map()
for(const [family,file,,,size,,local] of read('whole495')){
 if(!['ForwardLeaf','MidLeaf'].includes(family))continue
 const entry=bases.get(file)??{original:+size,control:+size}
 assert.equal(entry.original,+size)
 entry.control=Math.min(entry.control,+local)
 bases.set(file,entry)
}
assert.equal(bases.size,3)
const rows=read('forward566'),groups=new Map()
for(const row of rows){
 const [mask,count,raw,cost,file,size,local,shared,mixed,es,em]=row
 const {original,control}=bases.get(file)
 assert.equal(+size,original)
 assert.equal(+local,control)
 assert.match(mask,/^(0|[1-9][0-9]*)$/)
 assert.equal((+mask).toString(2).replaceAll('0','').length,+count)
 const item=groups.get(mask)??{files:new Set(),raw:+raw,cost:+cost,net:-cost,embedded:-Infinity}
 assert(!item.files.has(file))
 assert.equal(item.cost,+cost)
 assert.equal(item.raw,+raw)
 item.files.add(file)
 item.net+=Math.max(0,control-Math.min(+shared,+mixed))
 item.embedded=Math.max(item.embedded,control-Math.min(+es,+em))
 groups.set(mask,item)
}
assert.equal(groups.size,182)
const forward=[0,1,2,3,4,10,27,11,12,13,14,15,16,17,18,19]
for(const i of forward)for(const j of forward)assert(groups.has(String(2**i|2**j)))
for(let i=0;i<30;i++){
 assert(groups.has(String(2**i)))
 assert(groups.has(String(2097152|2**i)))
}
for(const item of groups.values())assert.equal(item.files.size,3)
const paid=[...groups].filter(([k])=>k!=='0')
const best=paid.sort((a,b)=>b[1].net-a[1].net)[0]
const embed=Math.max(...paid.map(([,r])=>r.embedded))
console.log('566',rows.length,'trials. Best shared mask, net, embedded net',best[0],best[1].net,embed)
assert.equal(best[1].net,-87)
assert.equal(embed,-63)
