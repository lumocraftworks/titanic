import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {q,nav,walk,clear,zone,views,shortcuts,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const {links,spaces}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const {lane,breaks,electric,wash,arch}=q.turkish
const [left,right]=lane,mid=(left+right)/2
assert(Math.abs(right-left-3.5*.3048)<1e-6)
assert.equal(mid,q.passage.bathPassage[1])
const system=doorSystem(nav.leaves,[],nav.obstacles)
const check=(a,b,s,x)=>{
 const doors=links.filter(o=>o.spaces.length===2&&o.spaces.includes(a)&&o.spaces.includes(b))
 assert.equal(doors.length,1,a+' to '+b)
 assert.deepEqual(doors[0].points,[['F',s,x]])
}
check('F035','F080',arch,left)
check('F080','F081',electric,right)
check('F080','F036',wash[0],right)
check('F080','F083',wash[1],right)
assert.deepEqual(spaces.find(o=>o.id==='F082').access,['X997'])
for(const [id,space] of [['X997','F082'],['X998','F037']]){
 const port=links.find(o=>o.id===id)
 assert.equal(port.kind,'shell')
 assert.deepEqual(port.spaces,[space])
}
const [name,x,y,,,level]=views[shortcuts.indexOf('ELECTRIC322')]
assert.equal(name,'F Deck · Electric bath')
assert.equal(zone(x,y,level),name)
const cabinet=nav.leisureFit.filter(([,n])=>n==='Electric bath')
assert.equal(cabinet.length,1)
const [,,cx,cs,cw,cl]=cabinet[0]
assert(cx-cw/2>right&&cx+cw/2<13.52)
assert(cs-cl/2>q.passage.bathUpperF+.08&&cs+cl/2<breaks[0]-.045)
assert(!clear(cx,-cs,'Bath'))
assert(!clear(cx,-(breaks[0]+breaks[1])/2,'Bath'))
useDoorCollision(system.blocks)
try{
 assert(clear(x,y,level))
 assert(!clear(mid,-q.passage.bathUpperF,'Bath'))
 for(const [i,s] of wash.entries()){
   const title=(i?'Aft':'Forward')+' shampoo room'
   const d=system.leaves.find(o=>o.kind==='leisure'&&o.label===title)
   assert.equal(d.us,1)
   assert(Math.abs(d.x-right)<.00001)
   assert(Math.abs(d.s-s)<.00001)
   assert(!clear(right,-s,'Bath'))
   system.set(d,true)
   for(let k=0;k<24;k++)system.advance(.015)
   assert(clear(right,-s,'Bath'))
   assert.equal(zone(10.71,-s,'Bath'),'F Deck · '+title)
   for(const speed of [1,3,6])for(const sign of [-1,1]){
     const pos={x:sign>0?mid:10.71,y:-s,level:'Bath'}
     const n=Math.ceil((10.71-mid)/(.022*speed))
     for(let j=0;j<n;j++)walk(pos,1,0,sign*Math.PI/2,(10.71-mid)/(1.4*speed*n),speed)
     assert(Math.hypot(pos.x-(sign>0?10.71:mid),pos.y+s)<.01)
     assert.equal(pos.level,'Bath')
   }
   system.set(d,false)
   for(let k=0;k<24;k++)system.advance(.015)
   assert(!clear(right,-s,'Bath'))
 }
}finally{useDoorCollision()}
console.log('322 · electric cabinet, side passage, four openings, two shuttered coal ports and 12 shampoo crossings')
