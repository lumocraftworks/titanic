// Study 394. The aft Grand landing, rather than the alley, serves X656.
import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const name='Starboard maids and valets saloon'
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const [door,...duplicates]=system.leaves.filter(d=>d.label===name)
assert.equal(duplicates.length,0)
assert.deepEqual(atlas.links.find(g=>g.id==='X656').spaces.toSorted(),['C044','C318'])
assert(Math.abs(door.x-3.60)<.001&&door.s===129&&door.hx<door.x)
assert(system.blocks(3.60,129,'C'))
for(let i=-4;i<=4;i++)assert(!clear(7.03,-123-i/10,'C'))
const pieces=nav.fit28.filter(f=>f[0]===name)
assert.equal(pieces.filter(p=>p[1]==='Sofa').length,3)
let gap=Infinity
for(let i=0;i<=180;i++)for(let j=0;j<=207;j++){
 const theta=i*Math.PI/360,r=door.w*j/207
 const x=door.hx+r*Math.cos(theta),s=door.hs-r*Math.sin(theta)
 for(const [,,u,v,w,h] of pieces)
  gap=Math.min(gap,Math.hypot(Math.max(0,Math.abs(u-x)-w/2),Math.max(0,Math.abs(v-s)-h/2)))
}
assert(gap>.15,gap)
system.set(door,true)
system.advance(1)
assert(door.ds<-.99&&!system.blocks(3.60,129,'C'))
useDoorCollision(system.blocks)
const [,x,y]=views[shortcuts.indexOf('CSTARBOARDMAIDSANDVALETSSALOON')]
const line=[[7.68,129.7,'C'],[3.60,129.7,'C'],[x,-y,'C'],[6.46,-y,'C'],[6.46,124.36,'C'],[5.58,124.36,'C'],[5.58,121.94,'C'],[6.46,121.94,'C'],[6.46,118.87,'C'],[4.85,118.87,'C'],[4.85,115.8344,'C']]
for(const speed of [1,3,6])for(const path of [line,line.toReversed()]){
 const [[x,t,level],...steps]=path,pos={x,y:-t,level}
 for(let i=0;steps.length&&i<12000;i++)
  assert(!stepRoute(pos,steps,i%2?.016:.08,speed).blocked,JSON.stringify({pos,next:steps[0],speed}))
 assert.equal(steps.length,0)
}
useDoorCollision(null)
console.log('X656 alone, six walks and 181 swing positions, clearance',gap.toFixed(3))
