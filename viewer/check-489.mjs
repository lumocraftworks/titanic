// Reconcile the archived 489 walks and splayed bores with the unchanged
// hull. Study 497 tests the installed lining and routes on today's meshes.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {marks489} from './marks489.mjs'
import {marks497} from './marks497.mjs'

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const panes=csv('windows28'),old=csv('lining433'),past=csv('sightlines489')
const spurs=[24.9196,30.406,35.8924]
assert.equal(past.length,17)
let angled=0
for(const [i,[id,k,s,D,face,atlas,n,offset,high,low]] of marks489.entries()){
 const [deck,side,S,X,,,,d]=panes[id-1],room=n?'R36-'+n:''
 const before=old.find(a=>+a[0]===id)
 assert.deepEqual([deck,side,+S,+d*1000],['F',k<0?'port':'starboard',s,D])
 assert.deepEqual([before[6],before[11]],[(k*(face+.074)).toFixed(3),room])
 assert.deepEqual(marks497[i].slice(0,4),[id,k,s,D])
 if(!n){
   const lane=spurs.find(t=>Math.abs(t-s)<.56)
   const reach=.56-.037-1.14*.383*D/1000
   const clearance=reach-Math.abs(s+offset-lane)
   assert(clearance>.019&&clearance<.029&&Math.abs(s-lane)>reach,id)
   angled++
 }else assert.equal(offset,0)
 const row=past[i]
 assert.deepEqual(row.slice(0,10),[id,side,s.toFixed(2),atlas,room,D,k*face,X,Math.round(offset*1000),'standing'].map(String))
 for(const [index,mode] of [[10,high],[15,low]]){
   if(!mode){assert(row.slice(index).every(value=>!value));continue}
   const [x,...rest]=mode
   assert.deepEqual(row.slice(index,index+4).map(Number),[k*x,...rest])
   assert(+row[index+4]>=5)
 }
}
assert.equal(angled,6)
console.log('489 archive: 17 shell lights unchanged, six former angled mouths superseded in 497.')
