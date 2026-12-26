import assert from 'node:assert/strict'
import {q,nav,useDoorCollision,clear} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {cDeckPaths} from './cdeck44.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const station=px=>136.2+(5046-px)*13/490
const cols=[5046,4905,4778,4649,4556],arcs=[4946,4867,4678,4592]
const names=['C-123','C-125','C-127','Starboard steward']
const lane=q.passenger.alley[0],paths=cDeckPaths(nav,q)
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const door=name=>system.leaves.find(d=>d.label===name&&d.kind==='room')
function branch(name){
 const d=door(name)
 const target=d.x>lane?8.81:6.55
 const path=paths.find(p=>p[0][0]===lane&&Math.abs(p[0][1]-d.s)<.001&&Math.abs(p.at(-1)[0]-target)<.001)
 assert(path,name)
 return path
}
function walk(path){
 for(const speed of [1,3,6])for(const line of [path,path.toReversed()]){
  const [[x,s,level],...steps]=line,pos={x,y:-s,level}
  for(let i=0;steps.length&&i<10000;i++)
   assert(!stepRoute(pos,steps,i%2?.016:.08,speed).blocked,JSON.stringify({pos,next:steps[0],speed}))
  assert.equal(steps.length,0)
 }
}
useDoorCollision(system.blocks)
for(const [i,name] of names.entries()){
 const room=atlas.spaces.find(o=>o.id==='C'+(319+i))
 const link=atlas.links.find(g=>g.id==='X'+(657+i))
 assert.equal(room.name,name)
 assert.equal(link.name,name)
 assert.deepEqual(link.spaces,['C046',room.id])
 assert(Math.abs(room.box[0]-station(cols[i]))<=.0051,name)
 assert(Math.abs(room.box[1]-station(cols[i+1]))<=.0051,name)
 const d=door(name)
 assert(Math.abs(d.s-station(arcs[i]))<=.0051&&Math.abs(d.x-7.03)<.001,name)
 assert.equal(d.us,i===1?-1:1,name)
 const furniture=nav.fit28.filter(row=>row[0]===name)
 assert.deepEqual(furniture.map(row=>row[1]).sort(),['Basin','Bed',i===3?'Desk':'Bed','Press','Seat'])
 assert(furniture.filter(p=>p[1]==='Bed').every(([,,,,w,h])=>Math.max(w,h)===1.97))
 assert.equal(nav.upper29.includes(name),i!==3)
 const path=branch(name)
 assert(!clear(d.x,-d.s,'C'))
 const eye={x:lane,y:d.z+1.6,z:d.s}
 assert.equal(system.target(eye,{x:-1,z:0},'C'),d,name)
 assert(system.set(d,true,eye))
 for(let j=0;j<48;j++){
  system.advance(1/120,eye)
  assert(clear(eye.x,-eye.z,'C'),name)
  for(let k=0;k<=40;k++){
   const x=d.hx+d.dx*d.w*k/40,s=d.hs+d.ds*d.w*k/40
   for(const [,type,u,v,w,h] of furniture)
    assert(Math.abs(x-u)>=w/2+.09||Math.abs(s-v)>=h/2+.09,name+' sweep near '+type)
  }
 }
 assert(d.dx<-.99&&clear(d.x,-d.s,'C'),name)
 walk(path)
 const [x,s]=path.at(-1)
 assert.equal(system.target({x,y:d.z+1.6,z:s},{x:1,z:0},'C'),d,name)
 system.set(d,false)
 system.advance(1)
}
// Test the alley connection between the two Graham family assignments.
for(const name of ['C-125','C-91'])system.set(door(name),true)
system.advance(1)
walk([...branch('C-125').toReversed(),...branch('C-91')])
useDoorCollision(null)
console.log('Four registered door swings, nine passenger berths, 24 entrance walks and six C-125 to C-91 walks passed')
