import {betweenDecks} from './mid42.js'
import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision,forwardCode,forwardRoom,shortcuts,views,q} from './walk.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=sys.leaves.filter(d=>d.family==='MidLeaf')
const gates=leaves.filter(d=>d.label.includes('baize'))
assert.equal(gates.length,4)
assert.equal(leaves.length,110)
assert.equal(nav.midRooms.length,106)
for(const [name] of nav.midRooms){
 const code=forwardCode(name)
 assert.equal(shortcuts.filter(k=>k===code).length,1,code)
 const [,x,y,,,level]=views[shortcuts.indexOf(code)]
 assert.equal(level,'B')
 assert.equal(forwardRoom(x,-y)?.[0],name)
 assert(clear(x,y,level),name)
}
for(let i=57;i<=102;i++)assert(nav.midRooms.some(([n])=>n==='B-'+i))
for(const d of leaves){
 const close=nav.midFit.filter(([,type,x,s,w,h])=>Math.abs(x-d.hx)<d.w+w/2+.04&&Math.abs(s-d.hs)<d.w+h/2+.04)
 for(let i=0;i<=20;i++){
   const theta=d.turn*i*Math.PI/40
   const dx=d.ux*Math.cos(theta)+d.us*Math.sin(theta),ds=d.us*Math.cos(theta)-d.ux*Math.sin(theta)
   for(let j=1;j<=20;j++){
     const x=d.hx+dx*d.w*j/20,s=d.hs+ds*d.w*j/20
     for(const [name,type,u,v,w,h] of close)
       assert(Math.abs(x-u)>w/2+.035||Math.abs(s-v)>h/2+.035,d.label+' touches '+name+' '+type)
   }
 }
}
useDoorCollision(sys.blocks)
for(const d of leaves){
 assert(!clear(d.x,-d.s,'B'),d.label)
 for(const sign of [-1,1]){
   const dir={x:sign*d.us,z:-sign*d.ux}
   const eye={x:d.x-dir.x*.39,z:d.s-dir.z*.39,y:d.z+1.5}
   assert.equal(sys.target(eye,dir,'B')?.label,d.label)
 }
}
let count=0
function verify(points){
 for(const speed of [1,3,6])for(const back of [true,false]){
   const path=back?[...points].reverse():points.slice()
   const [x,s,level]=path.shift(),pos={x,y:-s,level}
   for(let i=0;path.length&&i<16000;i++){
     const result=stepRoute(pos,path,i%2?.016:.08,speed)
     assert(!result.blocked,JSON.stringify({pos,next:path[0],speed,back}))
   }
   assert.equal(path.length,0)
   count++
 }
}
for(const sign of [-1,1]){
 const active=gates.filter(d=>d.x*sign>0)
 assert.equal(active.length,2)
 for(const d of active)sys.set(d,true)
 sys.advance(1)
 for(const d of gates)assert.equal(clear(d.x,-d.s,'B'),d.x*sign>0)
 const lane=nav.midWalks.find(path=>path[0][0]===0&&sign*path[1][0]>0)
 verify(lane)
 verify(betweenDecks(q,lane))
 for(const d of active)sys.set(d,false)
 sys.advance(1)
}
for(const d of sys.leaves)if(['X373','X374','X375','X376','X377'].includes(d.gate55))sys.set(d,true)
for(const d of leaves)sys.set(d,true)
sys.advance(1)
for(const path of nav.midWalks)if(path[0][0]!==0)verify(path)


// The route graph must join each fitted room to the existing stair network.
// Casing centres remain inaccessible even with every passenger door open.
for(const station of [72,81,99,108.9,121,128])assert(!clear(0,-station,'B'))
useDoorCollision(null)
console.log(count,'B Deck walks through the accommodation and both halls')
const {default:graph}=await import('../docs/spaces/paths37.json',{with:{type:'json'}})
const near=([x,s,k])=>graph.findIndex(([u,v,l])=>l===k&&Math.hypot(u/10-x,v/10-s)<.56)
const start=near([0,q.privateB[1]-2.55,'B'])
assert(start>=0)
const reached=new Set([start])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
for(const path of nav.midWalks)assert(reached.has(near(path.at(-1))),JSON.stringify(path.at(-1)))
