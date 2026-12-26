// Study 417. Balance the projecting entrance trim against the bed end.
import assert from 'node:assert/strict'
import {Box3,Matrix4,Vector3} from 'three'
import {nav,p,clear,floor,useDoorCollision} from './walk.js'
import {fine} from './sections.js'
import {roomDistance} from './stream.js'
import {fixtureAudit,hinge,measure,beyond,walkBothWays,probeGlass} from './fixture-audit.mjs'

const key='room-bridge-392-4'
const boxes=fine[key].map(([a,b])=>new Box3(new Vector3(...a),new Vector3(...b)))
const {sys,group,moving,fixed}=await fixtureAudit(key)
const doors=sys.leaves.filter(d=>d.study===417)
assert.deepEqual(doors.map(d=>d.label).sort(),['B-10 wardrobe','B-9 wardrobe'])
let walks=0,probes=0
useDoorCollision(sys.blocks)
for(const d of doors){
 const name=d.label.split(' ')[0],hand=Math.sign(d.x)
 const entry=sys.leaves.find(o=>o.family==='ForwardLeaf'&&o.label===name)
 const row=nav.fit392.find(([id,k])=>id===name&&k==='Wardrobe')
 const bedRow=nav.forwardFit.find(([id,k])=>id===name&&k==='Bed')
 const [,,x,s,w,h]=row
 const edge=Math.abs(entry.x)+(entry.w+.035)/2
 const span=Math.abs(bedRow[2])-bedRow[4]/2-edge
 assert(Math.abs(span-.79)<1e-6&&Math.abs(Math.abs(x)-edge-span/2-.011)<1e-6)
 assert.equal(w,26*.0254)
 assert(Math.abs(entry.s-.042-s-h/2-.01)<1e-6)
 assert.equal(d.ux,-hand)
 assert.equal(d.turn,-hand)
 assert(!clear(x,-s,'B'))
 const plate=nav.mirrors220.find(m=>m.hinge===d.label)
 assert(plate.owner.startsWith(key+'.')&&plate.normal[2]===-1)
 const body=fixed(row,496),glass=moving(d,124),bed=fixed(bedRow,2912)
 const jamb=fixed([name,'Jamb',entry.x,entry.s,1.21,.31],48)
 const leaf=moving(entry)
 assert(measure(body,bed)>.022,name)
 assert(measure(body,jamb)>(hand>0?.023:.044),name)
 // Compare the original centred trial against the starboard frame.
 if(hand>0){
   const midpoint=measure(jamb,body,new Matrix4().makeTranslation(-.011,0,0))
   assert(midpoint>.012&&midpoint<.013)
 }
 const guide=nav.forwardWalks.find(g=>g.at(-1)[0]===hand*7.4&&g.at(-1)[1]===23.99).slice(-2)
 const S=23.31,approach=[...guide,[entry.x,23.56,'B'],[hand*7.86,23.56,'B'],[hand*7.86,S,'B'],[x,S,'B']]
 sys.set(entry,true)
 sys.advance(1)
 function operate(){
   walks+=walkBothWays(sys,guide,name)
   walks+=walkBothWays(sys,approach,name)
   for(const height of [p.seated,p.standing]){
     const eye=new Vector3(x,floor(x,-S,'B')+height,S)
     assert(roomDistance(boxes,eye,eye,false)<1.1)
     assert.equal(sys.target(eye,new Vector3(0,0,1),'B')?.label,d.label)
   }
 }
 operate()
 sys.set(d,true)
 for(let i=0;i<=180;i++){
   const door=hinge(entry,i),panel=hinge(d,i)
   assert(beyond(body,leaf,door,hand>0?.093:.092)&&beyond(glass,leaf,door,.258),name)
   assert(beyond(bed,glass,panel,.182)&&beyond(body,glass,panel,.002),name)
   if(i)sys.advance(1/540)
   sys.sync(group)
   assert(clear(x,-S,'B'),name)
   probeGlass(group,d,plate)
   probes++
 }
 assert(Math.abs(d.angle)>1.57)
 operate()
 sys.set(d,false)
 sys.set(entry,false)
 sys.advance(1)
 sys.sync(group)
}
useDoorCollision(null)
console.log('417 · two entrance wardrobes,',walks,'walks,',probes,'glass probes')
