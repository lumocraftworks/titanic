import assert from 'node:assert/strict'
import {stepRoute} from './promenade.js'
import {nav,q,useDoorCollision,clear} from './walk.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const doors=sys.leaves.filter(d=>d.family==='ForwardLeaf'||d.family==='B.FrontDoor')
const names=nav.forwardCabins.map(([n])=>n)
for(let i=1;i<=50;i++)assert.equal(names.filter(n=>n==='B-'+i).length,i===13?0:1)
for(const d of doors.filter(d=>d.s>=29.76)){
 for(let i=0;i<=30;i++){
   const angle=d.turn*i*Math.PI/60
   const dx=d.ux*Math.cos(angle)+d.us*Math.sin(angle),ds=d.us*Math.cos(angle)-d.ux*Math.sin(angle)
   for(let j=1;j<=25;j++){
     const x=d.hx+dx*d.w*j/25,s=d.hs+ds*d.w*j/25
     for(const [name,type,u,v,w,h] of nav.forwardFit){
       assert(Math.abs(x-u)>w/2+.034||Math.abs(s-v)>h/2+.034,d.label+' contacts '+name+' '+type)
     }
   }
 }
}
const [a,run,width,landing]=q.grand.forward,mid=a+landing/2,foot=a+run+landing+1.14
useDoorCollision(sys.blocks)
let count=0
for(const sign of [-1,1]){
 const active=doors.filter(d=>Math.sign(d.x)===sign&&(d.family==='B.FrontDoor'||d.label.startsWith('Baize')))
 assert.equal(active.length,2)
 for(const d of active){
   assert(!clear(d.x,-d.s,'B'))
   sys.set(d,true)
 }
 sys.advance(1)
 const x=3.71*sign
 for(const dest of ['A','C'])for(const back of [true,false])for(const speed of [1,3,6]){
   const path=[[x,16.35,'B'],[x,48.56,'B']]
   if(dest==='A')path.push([x,foot,'B'],[sign*.82,foot,'B'],[sign*.82,mid,'4'],[sign*(width+.86),mid,'A'])
   else path.push([x,mid,'B'],[sign*.82,mid,'3'],[sign*.82,foot,'C'])
   if(back)path.reverse()
   const [u,s,level]=path.shift(),pos={x:u,y:-s,level}
   for(let i=0;path.length&&i<8000;i++){
     const r=stepRoute(pos,path,i%2?.016:.08,speed)
     assert(!r.blocked,JSON.stringify({pos,next:path[0],dest,speed,back}))
   }
   assert(!path.length)
   count++
 }
 for(const d of active)sys.set(d,false)
 sys.advance(1)
}
useDoorCollision(null)
console.log(count,'open deck to A and C walks with only the selected pair of doors open')

// Confirm the atlas joins the two entrances to every fitted branch, including
// the last four cabins either side of the lift hall.
const {default:graph}=await import('../docs/spaces/paths37.json',{with:{type:'json'}})
const near=(x,s,k)=>graph.findIndex(([u,v,l])=>l===k&&Math.hypot(u/10-x,v/10-s)<.56)
const start=near(-3.71,16.35,'B')
assert(start>=0)
const reached=new Set([start])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
for(const path of nav.forwardWalks)assert(reached.has(near(...path.at(-1))),JSON.stringify(path.at(-1)))
for(const level of ['A','C'])assert(reached.has(near(0,foot,level)))
