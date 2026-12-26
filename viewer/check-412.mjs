// B Deck singles. Test the actual guides with the mirror doors open and shut.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {nav,p,clear,floor,useDoorCollision} from './walk.js'
import {fixtureAudit,hinge,measure,beyond,walkBothWays,probeGlass} from './fixture-audit.mjs'

const {sys,group,moving,fixed}=await fixtureAudit('room-bridge-392-5','room-bridge-392-8')
assert.equal(sys.leaves.filter(d=>d.study===412).length,4)
let walks=0,probes=0
useDoorCollision(sys.blocks)
for(const n of [11,12,14,15,38,39]){
 const name='B-'+n,hand=n%2?1:-1,first=n<14,window=n>=38
 const entrance=sys.leaves.find(d=>d.label===name&&d.family==='ForwardLeaf')
 const d=sys.leaves.find(d=>d.label===name+' wardrobe')
 const fit=k=>nav.fit392.find(([r,t])=>r===name&&t===k)
 const row=fit('Dresser'),[,,x,s,w,h]=row
 assert.equal(Math.max(w,h),33*.0254)
 assert(!clear(x,-s,'B'))
 const mirror=nav.mirrors220.find(r=>r.family==='Single dresser'&&Math.abs(r.center[0]-x)<.14&&Math.abs(r.center[2]-s)<.14)
 assert.equal(first?mirror.normal[2]:mirror.normal[0],first?1:window?hand:-hand)
 const table=fixed(row,1502),door=moving(entrance)
 const sofa=fixed(nav.forwardFit.find(([r,t])=>r===name&&t==='Sofa'),896)
 assert(measure(table,sofa)>.57)
 const [endX,endS]=window?[12.67,47.23]:[first?5.35:7.65,28.52]
 const route=nav.forwardWalks.find(g=>g.at(-1)[0]===hand*endX&&g.at(-1)[1]===endS)
 const guide=route.slice(route.findIndex(([u])=>Math.abs(u-entrance.x)<1e-5))
 assert(guide.length>2)
 if(first)assert(guide.some(([u,t])=>u===hand*5.29&&t===27.24))
 sys.set(entrance,true)
 sys.advance(1)
 walks+=walkBothWays(sys,guide,name)
 for(let i=0;i<=180;i++)assert(beyond(table,door,hinge(entrance,i),window?.94:first?.139:.105),name)
 if(!first&&!window){
   assert(d?.study===434&&fit('Wardrobe'))
   assert(Math.abs(x-hand*8.108)<1e-5&&s===26.52)
 }else{
   const cupboard=fit('Wardrobe'),[,,a,b,wd,ht]=cupboard
   assert.equal(Math.max(wd,ht),26*.0254)
   assert(!clear(a,-b,'B')&&d.study===412)
   const body=fixed(cupboard,496),glass=moving(d,124)
   assert(measure(body,sofa)>.09&&measure(table,body)>.19)
   const plate=nav.mirrors220.find(m=>m.hinge===d.label)
   assert.equal(first?plate.normal[0]:plate.normal[2],first?-hand:1)
   const X=first?hand*5.29:a,S=first?27.24:entrance.s+1.45
   const dir=first?new Vector3(hand,0,0):new Vector3(0,0,-1)
   const approach=first?guide.slice(0,4):[guide[0],[entrance.x,S,'B'],[X,S,'B']]
   function operate(){
     for(const height of [p.seated,p.standing]){
       const eye=new Vector3(X,floor(X,-S,'B')+height,S)
       assert.equal(sys.target(eye,dir,'B')?.label,d.label)
     }
     walks+=walkBothWays(sys,approach,name)
   }
   operate()
   sys.set(d,true)
   for(let i=0;i<=180;i++){
     const panel=hinge(d,i)
     assert(beyond(body,door,hinge(entrance,i),first?.769:.093),name)
     assert(beyond(sofa,glass,panel,first?.587:.216),name)
     assert(beyond(table,glass,panel,.23)&&beyond(body,glass,panel,.002),name)
     if(i)sys.advance(1/540)
     sys.sync(group)
     assert(clear(X,-S,'B'),name)
     probeGlass(group,d,plate)
     probes++
   }
   assert(Math.abs(d.angle)>1.57)
   operate()
   walks+=walkBothWays(sys,guide,name)
   sys.set(d,false)
 }
 sys.set(entrance,false)
 sys.advance(1)
 sys.sync(group)
}
useDoorCollision(null)
console.log('412 · six dressing tables, four wardrobes,',walks,'walks,',probes,'glass probes')
