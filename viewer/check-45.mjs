import assert from 'node:assert/strict'
import {clear,nav,useDoorCollision,views,shortcuts,zone} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const doors=sys.leaves.filter(d=>d.family==='CrewLeaf')
assert.equal(doors.length,13)
assert.equal(nav.stairs.filter(([n])=>n==='Crew mess stair').length,2)
useDoorCollision(sys.blocks)
// Detail views name the fitting while the zone names its compartment.
const compartments={VENT628:'C Deck · Forepeak stores',DRIVE87:'C Deck · Windlass engines',WIND83:'C Deck · Windlass engines',BITTS91:'C Deck · Forepeak stores'}
for(const [index,[label,x,y,,,level]] of views.entries())if(level==='L'&&label.startsWith('C Deck')){
 assert.equal(zone(x,y,level),compartments[shortcuts[index]]??label)
 assert(clear(x,y,level),label)
}
assert.equal(shortcuts.length,new Set(shortcuts).size)
for(const d of doors){
 assert(!clear(d.x,-d.s,'L'),d.label)
 if(!d.s)assert(!clear(d.x,-.08,'W'))
 for(const hand of [-1,1]){
  const eye={x:d.x+hand*.39*d.us,z:d.s-hand*.39*d.ux,y:d.z+1.55}
  const dir={x:-hand*d.us,z:hand*d.ux}
  assert.equal(sys.target(eye,dir,eye.z>0?'W':'L')?.label,d.label)
 }
 sys.set(d,true)
}
for(let j=0;j<24;j++){
 sys.advance(.016)
 for(const d of doors)for(let i=1;i<=16;i++){
  const x=d.hx+d.dx*d.w*i/16,s=d.hs+d.ds*d.w*i/16
  for(const [name,u,v,w,h] of nav.crewFit)
   assert(Math.abs(x-u)>w/2+.04||Math.abs(s-v)>h/2+.04,d.label+' touches '+name)
 }
}
let walks=0
for(const route of nav.crewWalks)for(const speed of [1,3,6])for(const back of [false,true]){
 const steps=back?[...route].reverse():route.slice()
 const [x,s,level]=steps.shift(),pos={x,y:-s,level}
 for(let j=0;steps.length&&j<5000;j++){
  const result=stepRoute(pos,steps,j%2?.016:.08,speed)
  assert(!result.blocked,JSON.stringify({pos,speed,next:steps[0]}))
 }
 assert.equal(steps.length,0)
 walks++
}
for(const s of [-13.75,-8])assert(!clear(0,-s,'L'))
for(const h of [-1,1])assert(!clear(h*5.82,6.46,'L'))
useDoorCollision(null)
console.log(doors.length,'crew doors and',walks,'two-way walks including both mess stairs passed')

// Check the exported route graph independently of the scripted walks.
const {default:graph}=await import('../docs/spaces/paths37.json',{with:{type:'json'}})
const start=graph.findIndex(([x,s,k])=>k==='W'&&Math.hypot(x/10-4.05,s/10-5.93)<.5)
assert(start>=0)
const reached=new Set([start])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
const nodes=[...reached].map(i=>graph[i])
for(const [id,k,name,a,b,l,r] of nav.crew45){
 if(k==='V'||[2,7,9].includes(id))continue
 assert(nodes.some(([x,s,t])=>t==='L'&&s/10>a+.15&&s/10<b-.15&&x/10>l+.15&&x/10<r-.15),name)
}
assert(nodes.some(([x,s,t])=>t==='U'&&Math.abs(s+113)<3&&Math.abs(x)<5))
assert(nodes.some(([,,t])=>t==='Pipe'))
console.log('Crew compartments and spiral route connected to the forward well')
