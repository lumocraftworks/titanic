// Scott 5721 supports the climb to the working alley. X1213 is a model trial only.
import assert from 'node:assert/strict'
import {nav,clear,walk,floor,ladder,ladderTrip,useDoorCollision,travelSpeed,views,shortcuts,guidance,escapeAt} from './walk.js'
import {doorSystem} from './doors.js'
const [x,u,s]=nav.escape565
const base={x,y:-s,level:'ER'},top={x:u,y:-s,level:'E'}
assert.deepEqual(ladder(base),top)
assert.deepEqual(ladder(top),base)
assert(!clear(x,-s,'E')&&!clear(u,-142.35,'E')&&!clear(-1.55,-145,'E'))
assert(!clear(-3.32,-145.77,'E'))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const gate=sys.leaves.find(d=>d.gate565==='X1862')
const side=sys.leaves.find(d=>d.label.endsWith('Service store beside turbine casing'))
assert(gate&&side&&Math.abs(gate.s-146.84)<.001)
// The old illustrated section still starts well aft of the walking ladder.
for(const [key,X,S,level] of [['TURBINE565',x,s,'ER'],['TURBINEDOOR565',u,145.8,'E'],['TURBINEEXIT',-4.08,153,'ER']]){
 const [,a,b,yaw,pitch,k]=views[shortcuts.indexOf(key)]
 const p={x:a,y:b,level:k}
 assert.equal(k,level)
 assert(Math.hypot(a-X,b+S)<.001&&clear(a,b,k))
 if(key==='TURBINEEXIT'){
   assert(escapeAt(p)?.row.id===key&&!ladder(p))
 }else{
   assert(!escapeAt(p))
   if(k==='ER')assert(Math.sin(yaw)>.98&&pitch>0&&ladder(p)?.level==='E')
   else assert(Math.cos(yaw)<-.98&&sys.target({x:a,y:floor(a,b,k)+1.55,z:-b},{x:0,z:1},k)===gate)
 }
}
assert.match(guidance({x:u,y:-147.98,level:'E'}),/conjectural/)
const rise=floor(u,-s,'E')-floor(x,-s,'ER')
assert(rise>10.97&&rise<11.01)
const route=[[1.2192,142.6],[x,142.6],[x,s]]
const upper=[[u,s],[u,146.17],[u,147.98],[-3.2346,147.98],[-5.78,147.98]]
let trips=0,steps=0
const probes=[]
useDoorCollision(sys.blocks)
try{
 for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const p={level:'ER',x:route[0][0],y:-route[0][1]}
   const test=()=>{assert(clear(p.x,p.y,p.level));if(speed===1&&hz===60)probes.push({...p});steps++}
   function step([a,b]){
     const dx=a-p.x,dy=-b-p.y
     const seconds=Math.hypot(dx,dy)/travelSpeed(speed)
     const count=Math.ceil(seconds*hz)
     for(let k=0;k<count;k++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),seconds/count,speed))
       test()
     }
     assert(Math.hypot(a-p.x,b+p.y)<1e-5,[speed,hz,a,b,p.x,-p.y])
   }
   function cross(d,next){
     const eye=()=>({x:p.x,y:floor(p.x,p.y,'E')+1.55,z:-p.y})
     const [dx,dz]=[Math.sign(next[0]-p.x),Math.sign(next[1]+p.y)]
     assert(!clear(d.x,-d.s,'E'))
     assert(sys.target(eye(),{x:Math.abs(next[0]-p.x)>.01?dx:0,z:Math.abs(next[1]+p.y)>.01?dz:0},'E')===d,d.label)
     assert(sys.set(d,true,eye()))
     sys.advance(1)
     step(next)
     assert(sys.set(d,false,eye()))
     sys.advance(1)
   }
   test()
   route.slice(1).forEach(step)
   assert.deepEqual(ladder(p),top)
   Object.assign(p,top)
   test()
   step(upper[1]);cross(gate,upper[2]);step(upper[3]);cross(side,upper[4])
   cross(side,upper[3]);step(upper[2]);cross(gate,upper[1]);step(upper[0])
   assert.deepEqual(walk({...p},1,0,Math.PI/2,.16,speed),base)
   assert.equal(walk({...p},1,0,Math.PI,.05,speed),undefined)
   Object.assign(p,base)
   route.slice(0,-1).reverse().forEach(step)
   trips++
 }
}finally{useDoorCollision(null)}
const up=ladderTrip(base,top),down=ladderTrip(top,base)
assert(Math.abs(up.length-rise-Math.abs(u-x))<1e-6)
const flight=[]
for(let i=0;i<=500;i++){
 const [a,h,b]=up.at(i/500),[c,j,e]=down.at(1-i/500)
 assert(Math.hypot(a-c,h-j,b-e)<1e-6)
 flight.push([a,b,h])
}
console.log({trips,steps,rise,flight:flight.length})
const {check,envelope,results}=await import('./check-mesh.mjs')
for(const p of probes)check(p)
for(const r of flight)envelope(...r,'X1863')
results()
const {readFileSync}=await import('node:fs')
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const link=id=>links.find(r=>r.id===id)
assert.deepEqual(link('X1863').spaces,['Hold018','E064'])
assert.deepEqual(link('X1862').spaces,['E064','E065'])
assert.match(link('X1213').grade,/conjectural/)
const root=graph.findIndex(([X,S,k])=>X===0&&S===-113&&k==='U')
assert(root>=0)
const joined=new Set([root])
for(const i of joined)for(const j of graph[i].slice(4))joined.add(j)
const node=p=>graph.findIndex(([X,S,k])=>k===p.level&&Math.hypot(X/10-p.x,S/10+p.y)<.065)
assert(joined.has(node(top))&&joined.has(node(base)))
assert(graph[node(base)].slice(4).includes(node(top)))
