// Price from the safest per-file result, including the unchanged GLB.
// A shared template is paid once. Embedded templates are already charged.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=n=>readFileSync('docs/spaces/'+n+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
for(const [name,file,count] of [['MidLeaf','mid547',3],['LowerLeaf','lower547',6]]){
 const files=new Map(read('whole495').filter(r=>r[0]===name).map(r=>[r[1],r]))
 assert.equal(files.size,count)
 const rows=read(file)
 const local=new Map(),cost=new Map(),gains=new Map(),best=new Map(),seen=new Set()
 for(const [mask,templates,raw,br,f,b,p,a,m,c,d] of rows){
   const k=BigInt(mask),id=mask+'/'+f
   assert(!seen.has(id)&&k>=0n)
   seen.add(id)
   assert.equal(k.toString(2).split('1').length-1,+templates)
   assert.equal(files.get(f)[4],b)
   assert.equal(files.get(f)[6],p)
   assert([b,p,a,m,c,d].every(n=>+n>0&&Number.isInteger(+n)))
   if(!k){
     assert.equal(+raw,0)
     assert.equal(a,b)
     assert.equal(c,a)
     assert.equal(d,m)
     local.set(f,Math.min(+p,+b,+m))
   }
   if(!cost.has(k))cost.set(k,br)
   assert.equal(cost.get(k),br)
   const base=local.get(f)
   assert(base)
   const gain=base-Math.min(base,+a,+m)
   gains.set(k,(gains.get(k)??(k?-Number(br):0))+gain)
   best.set(f,Math.max(best.get(f)??0,base-Math.min(+c,+d)))
 }
 assert.equal(rows.length,count*cost.size)
 const all=[...cost.keys()].reduce((a,b)=>a|b,0n)
 assert(all>0n&&cost.has(all)&&cost.has(0n))
 for(let bit=1n;bit<=all;bit<<=1n)assert(cost.has(bit))
 console.log(name,rows.length,'trials, incremental bytes saved',Math.max(...gains.values()),'shared', [...best.values()].reduce((a,b)=>a+b,0),'embedded')
}
