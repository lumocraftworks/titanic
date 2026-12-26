// Inboard B-7/8 cupboards. Keep the mirror operable from both ends of the aisle.
import assert from 'node:assert/strict'
import {Box3,Vector3} from 'three'
import {nav,p,clear,floor,useDoorCollision,views,shortcuts,forwardCode} from './walk.js'
import {fine} from './sections.js'
import {roomDistance} from './stream.js'
import {fixtureAudit,hinge,measure,beyond,walkBothWays,probeGlass} from './fixture-audit.mjs'

const pack='room-bridge-392-4'
const boxes=fine[pack].map(([a,b])=>new Box3(new Vector3(...a),new Vector3(...b)))
const {sys,group,moving,fixed}=await fixtureAudit(pack)
const doors=sys.leaves.filter(d=>d.study===421)
assert.deepEqual(doors.map(d=>d.label).sort(),['B-7 wardrobe','B-8 wardrobe'])
const near=(a,b)=>assert(Math.abs(a-b)<1e-5,[a,b].join())
let walks=0,probes=0,targets=0
useDoorCollision(sys.blocks)
for(const d of doors){
 const name=d.label.split(' ')[0],hand=Math.sign(d.x)
 const entry=sys.leaves.find(o=>o.label===name&&o.family==='ForwardLeaf')
 const fit=kind=>nav.forwardFit.find(([id,k])=>id===name&&k===kind)
 const row=nav.fit392.find(([id,k])=>id===name&&k==='Wardrobe')
 const [,,x,s,w,h]=row
 const [,,bx,,bw]=fit('Bed'),[,,,bs,,bh]=fit('Basin')
 const [,,,l,r]=nav.forwardCabins.find(([id])=>id===name)
 near(Math.abs(x)-w/2-Math.min(Math.abs(l),Math.abs(r))-.042,.010)
 near(s-h/2-bs-bh/2,.0498)
 near(Math.abs(bx)-bw/2-Math.abs(x)-w/2,.808)
 near(h,26*.0254)
 near(d.hs,s-.289)
 assert.equal(d.us,1)
 assert.equal(d.turn,hand)
 const plate=nav.mirrors220.find(m=>m.hinge===d.label)
 assert(plate.owner.startsWith(pack+'.')&&plate.normal[0]===hand)
 const body=fixed(row,496),glass=moving(d,124),entrance=moving(entry)
 const bed=fixed(fit('Bed'),3287),basin=fixed(fit('Basin'),1840)
 assert(measure(body,basin)>.049&&measure(body,bed)>.83)
 // The previous endpoint was inside the case's padded footprint.
 assert(!clear(entry.x,-23.42,'B'))
 near(Math.abs(x)+w/2+.21-Math.abs(entry.x),.032)
 const X=hand*5.39,front=22.98,aft=24.04
 const [label,u,v]=views[shortcuts.indexOf(forwardCode(name))]
 assert.deepEqual([label,u,v],[name,X,-aft])
 const guide=nav.forwardWalks.find(g=>g.at(-1)[0]===X&&g.at(-1)[1]===aft).slice(-4)
 assert.deepEqual(guide,[[hand*5.1,25.33,'B'],[hand*5.1,24.20,'B'],[X,24.20,'B'],[X,aft,'B']])
 const through=[...guide,[X,front,'B']]
 sys.set(entry,true)
 sys.advance(1)
 function operate(){
   walks+=walkBothWays(sys,guide,name)
   for(const S of [aft,front])for(const height of [p.seated,p.standing]){
     const eye=new Vector3(X,floor(X,-S,'B')+height,S)
     assert(roomDistance(boxes,eye,eye,false)<1.1)
     const direction=new Vector3(-hand,0,Math.sign(s-S)).normalize()
     assert.equal(sys.target(eye,direction,'B')?.label,d.label)
     targets++
   }
 }
 operate()
 walks+=walkBothWays(sys,through,name)
 sys.set(d,true)
 for(let i=0;i<=180;i++){
   const a=hinge(entry,i),b=hinge(d,i)
   assert(beyond(body,entrance,a,hand>0?.051:.054)&&beyond(glass,entrance,a,.107),name)
   assert(beyond(bed,glass,b,.325)&&beyond(basin,glass,b,.091)&&beyond(body,glass,b,.002),name)
   if(i)sys.advance(1/540)
   sys.sync(group)
   assert(clear(X,-aft,'B')&&clear(X,-front,'B'),name)
   probeGlass(group,d,plate)
   probes++
 }
 assert(Math.abs(d.angle)>1.57&&!clear(X,-d.hs,'B'))
 operate()
 // The mirror projects into the aisle. Closing it restores the basin route.
 sys.set(d,false)
 sys.advance(1)
 sys.sync(group)
 assert(clear(X,-d.hs,'B'))
 walks+=walkBothWays(sys,through,name)
 sys.set(entry,false)
 sys.advance(1)
}
useDoorCollision(null)
console.log('421 · two inboard wardrobes,',walks,'walks,',targets,'targets,',probes,'moving mirror checks')
