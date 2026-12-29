// Separate entrances on E. Do not imply an onward route through either store.
import assert from 'node:assert/strict'
import {nav,clear,walk,floor,useDoorCollision,travelSpeed,guidance,views,shortcuts,zone} from './walk.js'
import {doorSystem} from './doors.js'
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const door=sys.leaves.find(d=>d.gate569==='X1864')
const side=sys.leaves.find(d=>d.label.endsWith('Service store beside turbine casing'))
assert(door&&side&&door.turn===-1)
const [k,a,b,l,r,label]=nav.lowerRooms[370]
assert(k==='E'&&label==='E Deck · Fan store')
assert(Math.abs(l-door.x)<.001&&Math.abs(door.s-150.06)<.001&&Math.abs(door.w-.765)<.001)
assert.match(guidance({x:-2.02,y:-150.06,level:'E'}),/only the port door/)
assert.match(guidance({x:-2.02,y:-147.98,level:'E'}),/conjectural/)
const [,eyeX,eyeY,yaw,,level]=views[shortcuts.indexOf('FAN569')]
assert(level==='E'&&clear(eyeX,eyeY,level)&&Math.sin(yaw)>.99)
assert.match(zone(eyeX,eyeY,level),/recess/)
assert.match(zone(-2.02,-150.06,'E'),/Plate IV/)
const probes=[]
let trips=0,steps=0
const test=p=>{assert(clear(p.x,p.y,p.level));probes.push({...p})}
useDoorCollision(sys.blocks)
try{
 for(let i=0;i<=40;i++){
   const X=-4.35+2.93*i/40
   for(const S of [a,b])assert(!clear(X,-S,'E'),[X,S])
   assert(!clear(X,-149.35,'E'),[X,149.35])
 }
 for(let i=0;i<=40;i++)assert(!clear(r,-(a+(b-a)*i/40),'E'))
 for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const p={x:-5.78,y:-147.98,level:'E'}
   function step(x,s){
     const dx=x-p.x,dy=-s-p.y
     const seconds=Math.hypot(dx,dy)/travelSpeed(speed)
     const count=Math.ceil(seconds*hz)
     for(let j=0;j<count;j++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),seconds/count,speed))
       if(speed===1&&hz===60)test(p)
       steps++
     }
     assert(Math.hypot(p.x-x,p.y+s)<.001,[p.x,p.y,x,s])
   }
   function cross(x){
     const eye=()=>({x:p.x,y:floor(p.x,p.y,'E')+1.55,z:-p.y})
     assert(!clear(door.x,-door.s,'E')&&!clear(side.x,-side.s,'E'))
     assert(sys.target(eye(),{x:Math.sign(x-p.x),z:0},'E')===door)
     assert(sys.set(door,true,eye()))
     sys.advance(1)
     step(x,150.06)
     assert(sys.set(door,false,eye()))
     sys.advance(1)
   }
   step(-5.78,150.06);step(-4.10,150.06);cross(-2.02)
   step(-2.02,150.84);step(-2.02,150.06);cross(-4.10)
   step(-5.78,150.06);step(-5.78,147.98)
   trips++
 }
}finally{useDoorCollision(null)}
assert.equal(trips,9)
console.log({trips,steps})
const {check,results}=await import('./check-mesh.mjs')
for(const p of probes)check(p)
results()
const {readFileSync}=await import('node:fs')
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const link=id=>links.find(r=>r.id===id)
assert.deepEqual(link('X1864').spaces,['E015','E067'])
assert.match(link('X1213').grade,/conjectural/)
const root=graph.findIndex(([X,S,k])=>X===0&&S===-113&&k==='U')
assert(root>=0)
const joined=new Set([root])
for(const i of joined)for(const j of graph[i].slice(4))joined.add(j)
assert([...joined].some(i=>graph[i][2]==='E'&&Math.hypot(graph[i][0]/10+2.02,graph[i][1]/10-150.06)<.1))
const inside=[...joined].filter(i=>{
 const [x,s,k]=graph[i]
 return k==='E'&&x/10>l&&x/10<r&&s/10>a&&s/10<b
})
assert(inside.length>0)
for(const i of inside)for(const j of graph[i].slice(4)){
 const [x,s,k]=graph[j]
 assert(k==='E'&&s/10>a&&s/10<b&&x/10<r)
 if(x/10<=l)assert(Math.abs(s/10-door.s)<door.w/2)
}
console.log(inside.length,'fan store points connected to the main walk')
