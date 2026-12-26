// B-9/10. Compare the narrow pedestal envelope with the existing table size.
import assert from 'node:assert/strict'
import {BoxGeometry,DoubleSide,PerspectiveCamera,Ray,Scene,Vector3} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,p,clear,floor,useDoorCollision,views,shortcuts} from './walk.js'
import {fixtureAudit,hinge,measure,beyond,walkBothWays} from './fixture-audit.mjs'
import {mirrorPool} from './mirror220.js'

const key='room-bridge-392-4'
const {sys,moving,fixed}=await fixtureAudit(key)
const near=(a,b)=>assert(Math.abs(a-b)<1e-5,[a,b].join())
const scene=new Scene(),renderer={shadowMap:{needsUpdate:false},getRenderTarget(){},setRenderTarget(){},render(){}}
const mirrorHinges=new Map(sys.leaves.filter(d=>d.kind==='wardrobe').map(d=>[d.label,d]))
const userData={plates220:new Set(nav.mirrors220.map(r=>r.owner)),mirrorHinges}
const manager={live:new Map([['all',{userData}]])}
const pool=mirrorPool(scene,nav.mirrors220,manager,renderer,nav,sys)
let walks=0,drawers=0,reflections=0
useDoorCollision(sys.blocks)
for(const n of [9,10]){
 const name='B-'+n,hand=n===9?1:-1
 const fit=kind=>nav.fit392.find(([id,k])=>id===name&&k===kind)
 const entry=sys.leaves.find(d=>d.label===name),ward=sys.leaves.find(d=>d.label===name+' wardrobe')
 const row=fit('Dresser'),[,,x,s,w,h]=row
 const z=floor(x,-s,'B')
 near(h,.0254*26)
 near(w,.44)
 near(Math.abs(entry.x-x)-w/2-.21,.028)
 assert(!clear(x,-s,'B'))
 const stand=nav.forwardFit.find(([id,k])=>id===name&&k==='Basin')
 const table=fixed(row,1510),basin=fixed(stand,1840),body=fixed(fit('Wardrobe'),496)
 const door=moving(entry),glass=moving(ward,124)
 function envelope(width,depth){
   const g=new BoxGeometry(depth,1.90,width).translate(hand*(6.722+depth/2),z+.95,s)
   g.clearGroups()
   g.boundsTree=new MeshBVH(g)
   return g
 }
 const small=envelope(h,w),wide=envelope(.8382,.46)
 near(measure(small,basin),.0358)
 assert(measure(table,basin)>.035&&measure(table,body)>.783)
 assert(measure(wide,basin)<1e-5)
 let clash=false
 for(let i=0;i<=180;i++){
   const a=hinge(entry,i),b=hinge(ward,i)
   if(!clash&&measure(wide,door,a)<1e-5)clash=true
   assert(beyond(small,door,a,hand>0?.036:.040)&&beyond(small,glass,b,.801),name)
 }
 assert(clash)
 const point=(u,v,d)=>new Vector3(x+v*hand,z+d,s+u*hand)
 const front=new Vector3(-hand,0,0)
 function distance(origin,dir=front){
   const hit=table.boundsTree.raycastFirst(new Ray(origin,dir),DoubleSide)
   assert(hit,name)
   return hit.distance
 }
 near(distance(point(0,0,1),new Vector3(0,-1,0)),.25)
 assert(!table.boundsTree.raycastFirst(new Ray(point(0,.32,.42),front),DoubleSide))
 function drawer(u,height){
   near(distance(point(u,.30,height)),.30-.213)
   near(distance(point(u+.038,.30,height)),.30-.1885)
   drawers++
 }
 for(const u of [-.239,.239]){
   const edges=[.089,.228,.359,.482,.597,.705]
   for(let i=1;i<edges.length;i++)drawer(u,(edges[i-1]+edges[i])/2)
 }
 drawer(0,.651)
 const plate=nav.mirrors220.find(r=>r.family==='Single dresser'&&r.owner.startsWith(key+'.')&&Math.sign(r.center[0])===hand)
 assert.equal(plate.normal[0],hand)
 const center=new Vector3(...plate.center)
 near(center.distanceTo(point(0,-.132,1.447)),0)
 near(distance(point(0,.30,1.447)),.432)
 const guide=nav.forwardWalks.find(g=>g.at(-1)[0]===hand*7.4&&g.at(-1)[1]===23.99).slice(-2)
 const [label,X,Y,yaw,pitch,level]=views[shortcuts.indexOf(hand>0?'BDESK425':'BDESK425P')]
 assert(label.startsWith(name)&&level==='B')
 near(X,hand*7.85)
 near(Y,-s)
 near(yaw,-hand*Math.PI/2)
 assert(clear(X,Y,level))
 const approach=[...guide,[entry.x,s,'B'],[X,s,'B']]
 const cabinet=[...guide,[entry.x,23.56,'B'],[hand*7.86,23.56,'B'],[hand*7.86,23.31,'B'],[ward.x,23.31,'B']]
 sys.set(entry,true)
 for(const open of [false,true]){
   sys.set(ward,open)
   sys.advance(1)
   for(const path of [guide,approach,cabinet])walks+=walkBothWays(sys,path,name)
   for(const compact of [false,true])for(const height of [p.seated,p.standing]){
     const camera=new PerspectiveCamera(61,compact?390/760:820/550,.035,3500)
     camera.position.set(X,floor(X,-s,'B')+height,s)
     camera.rotation.set(pitch,-yaw,0,'YXZ')
     pool.update(camera,true,compact)
     assert(scene.children.length<=(compact?1:2))
     assert(scene.children.some(o=>o.visible&&o.position.distanceTo(center)<.00061),name)
     reflections++
   }
 }
 sys.set(entry,false)
 sys.set(ward,false)
 sys.advance(1)
}
manager.live.clear()
pool.update(new PerspectiveCamera(),true,false)
assert.equal(scene.children.length,0)
useDoorCollision(null)
console.log('425 ·',drawers,'drawer fronts and pulls,',walks,'walks,',reflections,'mirror selections')
