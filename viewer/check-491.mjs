// Keep the two family trials distinct, with stable object names.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {clear,zone,views,shortcuts} from './walk.js'
import {eye488} from './headroom488.js'
const read=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const before=read('reuse414')
const names=new Set(before.map(r=>r[0]))
const ranked=read('compressed491')
assert.equal(before.length,ranked.length)
let previous=Infinity
for(const [name,...fields] of ranked){
 assert(names.delete(name),name)
 assert.equal(fields.length,3)
 const [base,local,across]=fields.map(Number)
 assert(fields.every(n=>Number.isSafeInteger(+n)))
 assert(base>0&&local<=previous&&local<base&&across<base,name)
 previous=local
}
assert.equal(names.size,0)
for(const [key,part] of [['CPORT488','Bulkhead C door'],['FSPUR489','Third-class side passage'],['DGRIP490','Forward port alley']]){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level),key)
 assert(zone(x,y,level).includes(part),key)
}
for(const x of [-4.02,-3.7846,-3.55]){
 let prev=1.41
 for(let i=0;i<=100;i++){
   const a={x,level:'f',y:-6.6316+i/100}
   const b={...a,y:-6.6316-i/100}
   const h=eye488(a,1.65)
   assert(h>=prev&&h-prev<.008&&Math.abs(h-eye488(b,1.65))<1e-9)
   if(i<=18)assert.equal(h,1.41)
   if(i>=70)assert.equal(h,1.65)
   assert.equal(eye488(a,1.15),1.15)
   assert.equal(eye488({...a,level:'g'},1.65),1.65)
   assert.equal(eye488({...a,x:-4.6},1.65),1.65)
   prev=h
 }
}
console.log(ranked.length,'ranked families and 303 paired headroom samples')
