import assert from 'node:assert/strict'
import {nav,views,shortcuts,clear,useDoorCollision,q} from './walk.js'
import {checkLink} from './connection-check.mjs'
import {route431A,route431B,route431} from './route410.js'
import {stepRoute} from './promenade.js'
import {cDeckPaths} from './cdeck44.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

// 14b. The straight strokes meet the outboard ends of the two arcs.
const measured=(row,inner)=>8.33+(row-inner)*5.24/219
const cabins=['C-69','C-71','C-73']
for(const [i,name] of cabins.entries()){
 const id='C'+(235+i)
 const room=atlas.spaces.find(o=>o.id===id)
 assert.equal(room.name,name)
 const alley=atlas.links.find(o=>o.id==='X'+(557+i))
 assert(room.access.includes(alley.id))
 assert.deepEqual(alley.points,[['C',[98.66,104.16,107.40][i],8.33]])
 assert.equal(room.access.filter(id=>id==='X1767'||id==='X1768').length,i===1?2:1)
 const beds=nav.fit28.filter(([label,t])=>label===name&&t==='Bed')
 assert.deepEqual(beds.map(r=>r.slice(4,6)),[[1.97,.84],[1.97,.84]])
}
assert.equal(nav.fit28.filter(([name])=>cabins.includes(name)).length,20)
assert.deepEqual(nav.cabinLights.filter(o=>cabins.includes(o.room)).map(o=>o.s),[98.4,100.25,102.1,103.9,105.75,107.55])
await checkLink(431,'X1767',['C235','C236'],cabins.slice(0,2),measured(10093,10004),101.15,route431A)
const {system}=await checkLink(431,'X1768',['C236','C237'],cabins.slice(1),measured(10084,10001),104.8,route431B)
const links=system.leaves.filter(d=>d.study===431)
assert.equal(links.length,2)
let walks=0
function walkBothWays(path){
 for(const speed of [1,3,6])for(const line of [path,path.toReversed()]){
  const [[x,t,level],...steps]=line,pos={x,y:-t,level}
  for(let i=0;steps.length&&i<1500;i++)
   assert(!stepRoute(pos,steps,i%2?.016:.08,speed,system).blocked,JSON.stringify({pos,next:steps[0],speed}))
  assert.equal(steps.length,0)
  walks++
 }
}
useDoorCollision(system.blocks)
try{
 for(const d of links)system.set(d,false)
 system.advance(1)
 for(const [i,d] of links.entries()){
  const view=views[shortcuts.indexOf(i?'CLINK431B':'CLINK431')]
  assert(Math.abs(view[1]-d.x)<.001&&Math.abs(view[2]+d.s-1.05)<.001)
  for(const height of [1.15,1.65])for(const side of [-1,1]){
   const eye={x:d.x,y:d.z+height,z:d.s+1.05*side}
   for(const open of [true,false]){
    assert.equal(system.target(eye,{x:0,z:-side},'C'),d)
    assert(system.set(d,open,eye))
    for(let i=0;i<48;i++){
     system.advance(1/120,eye)
     assert(clear(eye.x,-eye.z,'C'))
    }
    assert.equal(clear(d.x,-d.s,'C'),open)
   }
  }
 }
 for(const d of links)system.set(d,true)
 system.advance(1)
 walkBothWays(route431)
 assert(system.leaves.every(d=>links.includes(d)===d.open))
 for(const d of system.leaves)if(d.kind==='room')system.set(d,true)
 system.advance(1)
 for(const route of [route431A,route431B,route431])
  walkBothWays([[7.68,route[0][1],'C'],...route,[7.68,route.at(-1)[1],'C']])
 const branches=cDeckPaths(nav,q).filter(r=>r[0][0]>0&&[98.66,104.16,107.4].includes(r[0][1]))
 assert.equal(branches.length,7)
 for(const route of branches)walkBothWays(route)
}finally{useDoorCollision(null)}
console.log(walks,'additional return walks, three corridor doors and six original sidelights')
