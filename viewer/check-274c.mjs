// C Deck transfer at the forward Grand. Walk both hands from the first
// transverse passage to B and D and back. Ordinary room leaves stay closed.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {q,nav,clear,useDoorCollision,zone} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const near=(a,b)=>assert(Math.abs(a-b)<.0001,[a,b])
const [a,run,w,landing]=q.grand.forward
const mid=a+landing/2,foot=a+landing+run
const wall=q.publicA.forward[0]
near(foot,60.90)
near(wall,65.80)
const [lane]=q.passenger.alley
const [passage]=q.passenger.crossings
const shoulder=(foot+wall)/2
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let count=0
function verify(route){
 for(const speed of [1,3,6])for(const reverse of [false,true]){
   const points=reverse?[...route].reverse():route.slice()
   const [x,s,level]=points.shift()
   const p={x,y:-s,level}
   assert(clear(x,-s,level))
   for(let i=0;points.length&&i<12000;i++){
     const result=stepRoute(p,points,i%2?.016:.08,speed)
     assert(!result.blocked,JSON.stringify([p,points[0],speed,reverse]))
   }
   assert.equal(points.length,0)
   count++
 }
}
useDoorCollision(sys.blocks)
try{
 for(const hand of [-1,1]){
   const port=hand<0
   const x=hand*lane
   const gate=atlas.links.find(g=>g.id===(port?'X338':'X339'))
   near(gate.points[0][1],wall)
   near(gate.points[0][2],x)
   assert.deepEqual(gate.spaces.slice().sort(),port?['C017','C022']:['C023','C334'])
   const cabins=port?[104,106,108,110,112]:[95,97,99,101,103,105]
   const end=passage-q.passenger.crossWidth/2
   const pitch=(end-wall)/6
   for(const [i,n] of cabins.entries()){
     const name='C-'+n
     const [,u,v,l,r]=nav.accommodation.find(([label])=>label===name)
     near(u,wall+pitch*i)
     near(v,u+pitch)
     near(Math.min(Math.abs(l),Math.abs(r)),3.05)
     near(Math.max(Math.abs(l),Math.abs(r)),7.03)
     const d=sys.leaves.find(t=>t.label===name)
     near(d.s,[95,97,99,104,108,112].includes(n)?v-.62:u+.62)
     const ff=nav.fit28.filter(([label])=>label===name)
     assert.equal(ff.length,5)
     const beds=ff.filter(([,type])=>type==='Bed')
     assert.equal(beds.length,[97,103,105].includes(n)?1:2)
     for(const [,,,,width,depth] of beds)assert.deepEqual([width,depth],[1.97,.84])
   }
   assert.equal(zone(x,-shoulder,'C'),'Forward Grand · C Deck')
   assert.equal(zone(x,-wall-.4,'C'),'C Deck · first-class cabin alley')
   const c=(u,v)=>[hand*u,v,'C']
   const approach=[c(.45,passage),c(lane,passage),c(lane,shoulder)]
   verify([...approach,c(.82,shoulder),[hand*.82,mid,'3'],[hand*(w+.86),mid,'B']])
   verify([...approach,c(w+.86,shoulder),c(w+.86,mid),[hand*.82,mid,'2'],[hand*.82,foot+1.09,'d']])
   verify([c(5.8,46.70),c(5.8,shoulder),c(lane,shoulder),c(lane,passage)])
 }
}finally{useDoorCollision(null)}
console.log(count,'forward alley and Grand walks, 11 C Deck bedroom entrances and 19 full beds')
