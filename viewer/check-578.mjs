// No. 2, immediately forward of J. One swing in the passage, sealed above.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,floor,clear,walk,zone,guidance,useDoorCollision,travelSpeed,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
const system=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const gate=system.leaves.find(d=>d.gate578==='X1865')
assert(gate&&gate.level==='ER'&&gate.us===1&&gate.turn===1&&Math.abs(gate.w-.765)<.001)
assert.equal(nav.lowerRooms[371][5],gate.label)
const [,u,v,yaw,,level]=views[shortcuts.indexOf('PUMP578')]
assert(level==='ER'&&Math.sin(yaw)<-.99&&Math.abs(v+gate.s)<.0001)
assert.match(zone(.36,-107.29,level),/pump room/)
assert.match(guidance({x:.36,y:-107.29,level}),/return/)
assert(!clear(.3,-108.50,level))
const samples=[]
let trips=0,steps=0
useDoorCollision(system.blocks)
try{
 for(let i=0;i<=40;i++){
   const x=-.39+i*.055
   assert(!clear(x,-106.3944,level)&&!clear(x,-109.0444,level))
   assert(!clear(-.505,-106.55-i*.055,level))
 }
 for(const hz of [20,30,60])for(const speed of [1,3,6]){
   const p={x:u,y:v,level}
   const eye=()=>({x:p.x,y:floor(p.x,p.y,level)+1.55,z:-p.y})
   function to(x,s){
    const dx=x-p.x,dy=-s-p.y,seconds=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(seconds*hz)
    for(let j=0;j<count;j++){
      walk(p,1,0,Math.atan2(dx,dy),seconds/count,speed)
      assert(clear(p.x,p.y,p.level)&&p.level===level)
      if(hz===60&&speed===1)samples.push({...p})
      steps++
    }
    assert(Math.hypot(p.x-x,p.y+s)<.001,[p.x,p.y,x,s])
   }
   function cross(x){
     assert(!clear(gate.x,-gate.s,level))
     assert(system.target(eye(),{x:Math.sign(x-p.x),z:0},level)===gate)
     assert(system.set(gate,true,eye()))
     for(let i=0;i<24;i++){system.advance(1/60,eye());assert(clear(p.x,p.y,level))}
     to(x,gate.s)
     assert(system.set(gate,false,eye()))
     for(let i=0;i<24;i++){system.advance(1/60,eye());assert(clear(p.x,p.y,level))}
   }
   cross(1.40)
   to(1.40,107.29);to(.36,107.29);to(1.40,107.29);to(1.40,gate.s)
   cross(u)
   assert(system.set(gate,true,eye()))
   system.advance(1)
   to(u,106.85);to(2.794,106.85);to(u,106.85);to(u,gate.s)
   assert(system.set(gate,false,eye()))
   system.advance(1)
   trips++
 }
}finally{useDoorCollision(null)}
console.log({steps,trips})
const {check,results}=await import('./check-mesh.mjs')
for(const p of samples)check(p)
results()
const data=JSON.parse(readFileSync('docs/spaces/manifest.json'))
assert.deepEqual(data.links.find(r=>r.id==='X1865').spaces,['Hold014','Hold023'])
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const root=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
assert(root>=0)
const nodes=new Set([root])
for(const i of nodes)for(const j of graph[i].slice(4))nodes.add(j)
assert([...nodes].some(i=>graph[i][2]==='ER'&&Math.hypot(graph[i][0]/10-.36,graph[i][1]/10-107.29)<.1))
const audit=readFileSync('docs/spaces/doors32.csv','utf8').split('\n').find(line=>line.startsWith('1638,'))
assert(audit?.includes(',X1865,Hold014 Hold023,Partial,'))
const room=data.spaces.find(o=>o.id==='Hold023')
assert.deepEqual(room.access,['X1865'])
assert(!data.spaces.find(o=>o.id==='Orlop016').access.includes('X1865'))
const inside=[...nodes].filter(i=>{
 const [x,s,k]=graph[i]
 return k==='ER'&&s>1064&&s<1090&&x> -5&&x<20
})
assert(inside.length>0)
console.log(inside.length,'pump-room points connected to the main walk, assembly 1638')
