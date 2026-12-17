import assert from 'node:assert/strict'
import {nav,forwardOutline,forwardRoom} from './walk.js'

// Count the sitting rooms once and exclude the suites' subsidiary wardrobes.
const numbered=[...nav.forwardCabins,...nav.parlours,...nav.midRooms]
 .map(([name])=>/^B-(\d+)(?: sitting room| bedroom)?$/.exec(name))
 .filter(Boolean).map(match=>Number(match[1])).sort((a,b)=>a-b)
assert.deepEqual(numbered,Array.from({length:102},(_,i)=>i+1).filter(n=>n!==13))

const wardrobes=nav.midRooms.filter(([name])=>name.startsWith('Wardrobe B-'))
assert.equal(wardrobes.length,24)
for(const [name,a,b,l,r] of wardrobes){
 const cabin=name.slice('Wardrobe '.length)
 const host=nav.midRooms.find(([n])=>n===cabin)
 assert.equal(forwardOutline(host).length,8)
 const entry=a===host[1]?host[2]:host[1],sign=a===host[1]?1:-1
 const hand=Math.sign(l+r)
 // The recess is open toward the alley and closed at its outboard end.
 assert.equal(forwardRoom(8.07*hand,entry+sign*.28),undefined)
 assert.equal(forwardRoom(11.3*hand,entry+sign*.28)?.[0],cabin)
 assert.notEqual(forwardRoom(11.3*hand,entry+sign*.65)?.[0],cabin)
 const x=(l+r)/2
 assert.equal(forwardRoom(x,(a+b)/2)?.[0],name)
 assert.equal(forwardRoom(x,a===host[1]?b+.15:a-.15)?.[0],cabin)
}
for(let n=93;n<=102;n++){
 const beds=nav.midFit.filter(([name,type])=>name==='B-'+n&&type==='Bed')
 assert.equal(beds.length,2)
 for(const [,,x,s,w,h] of beds){
  assert.equal(Math.max(w,h),1.97)
  assert.equal(forwardRoom(x,s)?.[0],'B-'+n)
 }
}
for(const [i,[name,,x,s,w,h]] of nav.midFit.entries()){
 for(const [other,,u,v,p,q] of nav.midFit.slice(i+1))
  assert(Math.abs(x-u)>=(w+p)/2-1e-6||Math.abs(s-v)>=(h+q)/2-1e-6,name+' overlaps '+other)
}
console.log(numbered.length,'B Deck numbers, 24 wardrobe boundaries and all middle and after fitting footprints checked')
