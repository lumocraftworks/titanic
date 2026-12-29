// No. 3, immediately forward of H. One swing in the passage, sealed above.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,floor,clear,walk,zone,guidance,useDoorCollision,travelSpeed,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
const system=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const gate=system.leaves.find(d=>d.gate583==='X1868')
assert(gate&&gate.level==='ER'&&gate.us===1&&gate.turn===1&&Math.abs(gate.w-.765)<.001)
assert.equal(nav.lowerRooms[373][5],gate.label)
const [,u,v,yaw,,level]=views[shortcuts.indexOf('PUMP583')]
assert(level==='ER'&&Math.sin(yaw)<-.99&&Math.abs(v+gate.s)<.0001)
assert.match(zone(0.32,-89.45,level),/pump room/)
assert.match(guidance({x:0.32,y:-89.45,level}),/ballast/)
assert(!clear(.3,-90.19,level))
const [px,ps,width,length]=nav.reserve583
assert.deepEqual([px,ps,width,length],[.14,88.79,.90,.82])
// Keep this a tested reservation only. The lane and the floor remain walkable.
for(let i=0;i<=10;i++)for(let j=0;j<=10;j++)assert(clear(px+width*(i/10-.5),-ps-length*(j/10-.5),level))
const samples=[]
let trips=0,steps=0
useDoorCollision(system.blocks)
try{
 for(let i=0;i<=40;i++){
   const x=-.39+i*.055
   assert(!clear(x,-88.1064,level)&&!clear(x,-90.7564,level))
   assert(!clear(-.585,-88.25-i*.055,level))
 }
 for(const hz of [20,30,60])for(const speed of [1,3,6]){
   const p={x:u,y:v,level}
   const eye=()=>({x:p.x,y:floor(p.x,p.y,level)+1.55,z:-p.y})
   function to(x,s){
    const dx=x-p.x,dy=-s-p.y,seconds=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(seconds*hz)
    for(let j=0;j<count;j++){
      walk(p,1,0,Math.atan2(dx,dy),seconds/count,speed)
      assert(clear(p.x,p.y,p.level)&&p.level===level)
      assert(Math.abs(p.x-px)>=width/2+.21||Math.abs(-p.y-ps)>=length/2+.21)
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
   cross(1.42)
   to(1.42,89.45);to(0.32,89.45);to(1.42,89.45);to(1.42,gate.s)
   cross(u)
   assert(system.set(gate,true,eye()))
   system.advance(1)
   to(u,88.65);to(2.794,88.65);to(u,88.65);to(u,gate.s)
   assert(system.set(gate,false,eye()))
   system.advance(1)
   trips++
 }
}finally{useDoorCollision(null)}
console.log({steps,trips})
const {check,results}=await import('./check-mesh.mjs')
for(const p of samples)check(p)
for(let i=0;i<=10;i++)for(let j=0;j<=10;j++)check({x:px+width*(i/10-.5),y:-ps-length*(j/10-.5),level})
assert.equal(nav.aux49.filter(([name])=>name==='BallastBilge').length,5)
results()
assert.equal(trips,9)
const data=JSON.parse(readFileSync('docs/spaces/manifest.json'))
assert.deepEqual(data.links.find(r=>r.id==='X1868').spaces,['Hold012','Hold025'])
assert.deepEqual(data.spaces.find(r=>r.id==='Hold025').access,['X1868'])
assert.equal(data.spaces.find(r=>r.id==='Hold011').returnBox[3],-.585)
assert(!data.spaces.find(r=>r.id==='Orlop014').access.includes('X1868'))
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const root=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
assert(root>=0)
const nodes=new Set([root])
for(const i of nodes)for(const j of graph[i].slice(4))nodes.add(j)
assert([...nodes].some(i=>graph[i][2]==='ER'&&Math.hypot(graph[i][0]/10-0.32,graph[i][1]/10-89.45)<.1))
