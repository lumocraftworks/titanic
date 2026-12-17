import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,floor,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
assert.deepEqual(nav.bathReserve115,['C',95.76,97.36,3.05,5.26])
const linen='Starboard linen press'
const storage=nav.fit28.filter(([n])=>n===linen)
assert.deepEqual(storage.map(o=>o[1]),['Press','Shelf'])
for(const [,,x,s,w,h] of storage){
 assert(x-w/2>5.31&&x+w/2<6.98&&s-h/2>95.81&&s+h/2<97.31)
}
for(let i=0;i<12;i++)assert(!clear(5.26,-95.86-i*.125,'C'))
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
try{
 for(const [name,id,s,key] of [['C-115','X646',93.13,'C307'],[linen,'X647',96.55,'C309']]){
   const link=atlas.links.find(o=>o.id===id)
   assert.deepEqual(link.points,[['C',s,7.03]])
   assert.deepEqual(link.spaces,['C023',key])
   const d=sys.leaves.find(o=>o.label===name)
   assert(d&&d.us===1&&Math.abs(d.s-s)<.001)
   for(const speed of [1,3,6]){
     const p={x:7.63,y:-s,level:'C'}
     assert(!clear(7.03,-s,'C'))
     assert.equal(sys.target({x:p.x,z:s,y:floor(p.x,p.y,'C')+1.6},{x:-1,z:0},'C'),d)
     assert(sys.set(d,true))
     sys.advance(1)
     for(const dir of [-1,1]){
       for(let i=0;i<16;i++)walk(p,dir,0,Math.PI/2,.08/(1.4*speed),speed)
       assert(Math.abs(p.x-(dir<0?6.35:7.63))<.001&&Math.abs(p.y+s)<.001,name)
     }
     assert(sys.set(d,false))
     sys.advance(1)
   }
 }
}finally{useDoorCollision(null)}
console.log('X646, X647, six return walks, linen furniture and separate bath reserve checked')
