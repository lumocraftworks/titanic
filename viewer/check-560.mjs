// Joint trial. Choose complete files and charge a shared dictionary once.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const source=read('whole495').filter(r=>['Dining25','Second.LongTable','PassengerTable'].includes(r[0]))
const files=new Set(source.map(r=>r[1]))
assert.equal(source.length,5)
assert.equal(files.size,4)
const control=new Map()
const rows=read('combined560')
assert.equal(rows.length,128*4)
const ranking=[],embedded=new Map()
const byCount=Array(4).fill(-Infinity)
let localGain=0
for(let i=0;i<128;i++){
 const group=rows.filter(r=>Number(r[0])===i)
 assert.deepEqual(group.map(r=>r[4]),[...files])
 const price=+group[0][3]
 let net=-price
 const savings=[]
 for(const row of group){
   const f=row[4],base=source.filter(r=>r[1]===f)
   const [mask,count,raw,br,,original,prior,shared,mixed,inline,hybrid]=row.map(Number)
   assert.equal(count,mask.toString(2).split('1').length-1)
   assert.equal(br,price)
   assert.equal(raw>0,mask>0)
   assert(base.every(r=>Number(r[4])===original))
   assert.equal(prior,Math.min(...base.map(r=>Number(r[6]))))
   assert([shared,mixed,inline,hybrid].every(v=>v>0&&Number.isInteger(v)))
   if(!mask){
     assert.equal(shared,original)
     assert.equal(mixed,hybrid)
     const independent=read('dining555').filter(r=>r[4]===f).map(r=>Number(r[8]))
     const best=Math.min(original,prior,...independent)
     control.set(f,Math.min(best,mixed))
     localGain+=best-control.get(f)
     console.log(f,original,best,mixed,best-control.get(f))
   }
   const start=control.get(f)
   savings.push(start-Math.min(start,shared,mixed))
   net+=savings.at(-1)
   embedded.set(f,Math.max(embedded.get(f)??0,start-Math.min(inline,hybrid)))
 }
 if(i){
   ranking.push([net,i,price])
   // The largest n gains bound every purchase of n distinct files.
   savings.sort((a,b)=>b-a)
   let subtotal=-price
   for(const [j,v] of savings.entries()){
     subtotal+=v
     byCount[j]=Math.max(byCount[j],subtotal)
   }
 }
}
ranking.sort((a,b)=>b[0]-a[0])
assert.equal(localGain,5082)
assert.deepEqual(byCount,[-254,-125,-15,-15])
assert.deepEqual(ranking[0],[-15,24,1151])
assert([...embedded.values()].every(v=>v===0))
console.log('560 · joint dining trial, best shared net bytes / mask / price',ranking[0], 'embedded', [...embedded.values()])
