import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,nav,q,walk,zone,views,shortcuts} from './walk.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
assert.equal(nav.suiteRooms.length,9)
assert.equal(nav.suiteDoors.length,12)
for(const [name,a,b,l,r] of nav.suiteRooms){
 const match=atlas.spaces.find(o=>o.deck==='C'&&o.name===name)
 assert.deepEqual(match.box,[a,b,l,r])
 assert(match.access.length)
 assert(zone((l+r)/2,-(a+b)/2,'C').includes(name))
}
for(const [level,s,x,w,label,axis] of nav.suiteDoors){
 const ref=atlas.links.find(o=>o.name===label&&o.grade.includes('court plan'))
 assert.deepEqual(ref.points,[[level,s,x]])
 assert.equal(ref.spaces.length,2)
 const dx=+(axis==='x'),ds=1-dx
 for(const speed of [1,3,6])for(const dir of [-1,1]){
   const pos={x:x-dx*.36*dir,y:-s+ds*.36*dir,level}
   for(let i=0;i<8;i++)walk(pos,dir,0,dx?Math.PI/2:Math.PI,.09/(1.4*speed),speed)
   assert(Math.abs((pos.x-x)*dx-(pos.y+s)*ds-dir*.36)<.003,label)
 }
}
for(const key of ['C74','C76','CBATH','C78','C80']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level))
}
console.log('Nine C spaces and 12 paired thresholds passed at three speeds both ways')
