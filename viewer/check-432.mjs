// Verify the reduced wardrobe against the delivered settee, entrance and reflected surface.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {nav,p,clear,floor,useDoorCollision} from './walk.js'
import {fixtureAudit,hinge,measure,walkBothWays,probeGlass} from './fixture-audit.mjs'
const {sys,group,fixed,moving}=await fixtureAudit('room-bridge-392-6','room-bridge-392-8')
useDoorCollision(sys.blocks)
let walks=0,targets=0,min=Infinity
const cases=sys.leaves.filter(d=>d.study===432)
assert.deepEqual(cases.map(d=>d.label).sort(),[18,19,24,25,30,31].map(n=>'B-'+n+' wardrobe'))
for(const d of cases){
 const name=d.label.split(' ')[0],hand=Math.sign(d.x)
 const entry=sys.leaves.find(e=>e.family==='ForwardLeaf'&&e.label===name)
 const fit=kind=>[...nav.fit392,...nav.forwardFit].find(row=>row[0]===name&&row[1]===kind)
 const row=fit('Wardrobe'),sofa=fit('Sofa'),dir=Math.sign(row[3]-entry.s)
 assert.deepEqual([row[4],row[5],d.ux,d.turn],[.6096,.51,hand,-hand*dir])
 assert(Math.abs(d.w-.5272)<1e-6&&Math.abs(d.hx-hand*5.6294)<1e-5)
 assert(Math.abs(Math.abs(sofa[2])-sofa[4]/2-Math.abs(entry.x)-(entry.w+.035)/2-.650)<1e-5)
 assert(Math.abs(Math.abs(sofa[3]-entry.s)-sofa[5]/2-.585)<1e-5)
 const plate=nav.mirrors220.find(m=>m.hinge===d.label)
 assert(Math.abs(plate.width-.4072)<1e-6)
 const body=fixed(row,496),seat=fixed(sofa,896),panel=moving(d,124),door=moving(entry)
 assert(measure(body,seat)>.058)
 const X=5.86*hand,S=entry.s+1.48*dir,ds=fit('Dresser')[3],bs=fit('Basin')[3]
 sys.set(entry,true)
 sys.advance(1)
 function operate(){
   const start=[entry.x,entry.s-.42*dir,'B']
   walks+=walkBothWays(sys,[start,[entry.x,S,'B'],[X,S,'B']],name)
   walks+=walkBothWays(sys,[start,[entry.x,ds,'B'],[hand*5.45,ds,'B'],[hand*5.45,bs,'B']],name)
   for(const h of [p.seated,p.standing]){
     const eye=new Vector3(X,floor(X,-S,'B')+h,S)
     assert.equal(sys.target(eye,new Vector3(0,0,-dir),'B')?.label,d.label)
     targets++
   }
 }
 operate()
 sys.set(d,true)
 for(let i=0;i<=180;i++){
   const swing=hinge(d,i)
   min=Math.min(min,measure(seat,panel,swing))
   assert(measure(body,panel,swing)>.0018&&measure(body,door,hinge(entry,i))>.084,name)
   if(i)sys.advance(1/540)
   sys.sync(group)
   assert(clear(X,-S,'B'))
   probeGlass(group,d,plate)
 }
 assert(Math.abs(d.angle)>1.57)
 operate()
 sys.set(d,false)
 sys.advance(1)
}
useDoorCollision(null)
assert(min>.0219)
console.log('432',walks,'walks,',targets,'targets, minimum mirror to sofa',min)
