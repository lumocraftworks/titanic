// Run after export and survey. Keep the steering cutaway out of route counts.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,hull,P,storeEnd,vertical} from './check-335.mjs'
import {clear,escapeAt,floor,guidance,ladder,nav,q,shortcuts,views,walk,zone,useDoorCollision} from './walk.js'
import {evidence} from './evidence.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const [a,b,r,R,rise]=nav.approach340
const z=q.levels.ER
const [title,x,y,,,level]=views[shortcuts.indexOf('PEAK340')]
assert(clear(x,y,level)&&title===zone(x,y,level))
assert.equal(evidence(title).links.length,3)
assert.match(guidance({x,y,level}),/P is sealed/)
const foot={x:1.18,y:-199.6,level:'ER'}
assert.equal(escapeAt(foot).row.id,'TAILEXIT')
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const O=nav.plantGates[9][2],gate=sys.leaves.find(d=>d.label==='Bulkhead O')
const approach=nav.plantWalks.find(row=>row.at(-1)[1]>storeEnd)
assert(approach)
const route=[[gate.x,O+.58,level],[foot.x,O+.58,level],...approach]
let traversals=0,slides=0
useDoorCollision(sys.blocks)
try{
 assert(!clear(gate.x,-O,level))
 for(const pace of [1,3,6]){
   for(const reverse of [false,true]){
     const steps=reverse?[...route].reverse():route.slice()
     const [x,s]=steps.shift(),p={x,y:-s,level}
     for(let i=0;steps.length&&i<1600;i++){
       assert(!stepRoute(p,steps,i%2?.016:.08,pace).blocked)
       assert.equal(p.level,level)
     }
     assert(!steps.length)
     traversals++
   }
   for(const x of [.731,.77,1.18,1.229]){
     const p={...foot,x}
     for(let i=0;i<110;i++)walk(p,1,0,Math.PI,.08,pace)
     assert(-p.y>storeEnd&&-p.y<b-.25&&p.x>=.73&&p.x<=.81)
     assert(!escapeAt(p)&&!ladder(p))
     for(let i=0;i<110&&-p.y>a-.5;i++)walk(p,1,0,0,.08,pace)
     assert(-p.y<a&&p.level===level)
     slides++
   }
 }
 assert(!clear(gate.x,-O,level))
}finally{useDoorCollision(null)}
console.log(traversals,'guided traversals and',slides,'straight returns with O shut')

let margin=Infinity,head=Infinity,samples=0,crown=-Infinity
const plank='shell.Approach340.port'
for(let i=0;i<210;i++){
 const t=(i+.5)/210,s=a+(b-a)*t,w=r+(R-r)*t,h=z+t*rise
 const edge=vertical(w,s,-25,-18.35).find(hull)
 assert(edge)
 margin=Math.min(margin,h-edge.p.y)
 const core=vertical(0,s,z,z+2.5).filter(o=>o.id.startsWith('after.ShaftRun.'))
 assert(core.length)
 crown=Math.max(crown,q.levels.AftStore-Math.max(...core.map(o=>o.p.y)))
 assert(!clear(.72,-s,level)&&!clear(w-.20,-s,level)&&!clear(-.77,-s,level))
 if(s>b-.26)continue
 for(const x of [.731,.77,w-.231]){
   assert(clear(x,-s,level))
   assert(Math.abs(floor(x,-s,level)-h)<.0001)
   for(let j=0;j<16;j++){
     const u=x+.21*Math.cos(j*Math.PI/8),v=s+.21*Math.sin(j*Math.PI/8)
     const hits=vertical(u,v,h-.04,h+3.1)
     const bottom=hits.findLast(o=>o.id===(v<a?'shell.MachineryRoom.port':plank))
     assert(bottom&&Math.abs(bottom.p.y-h)<.023,[s,x,u,v,bottom?.id])
     assert(!hits.some(o=>o.p.y>h+.03&&o.p.y<h+1.82),[x,s,u,v])
     const roof=hits.find(o=>o.p.y>h+1.82)
     assert(roof)
     head=Math.min(head,roof.p.y-h)
     samples++
   }
 }
}
// 609. The bare crown now clears 1.82 m at a few stations.
// Even a 38 mm plate matching the adjacent walk uses that margin.
assert(head>1.90&&margin>.10&&crown>1.82&&crown-.038<1.82)
console.log(samples,'perimeter probes, min headroom',head,'min to hull',margin,'best shaft crown gap',crown)

// Both faces below the Orlop. The aperture must fit around the shaft
// inside a packing cover. Check the rim against the exported shell.
const radius=nav.centre609.tubeRadius
const [[,S,Z],[,T,H]]=nav.runs51.find(([[x]])=>x===0)
const axis=s=>Z+q.keel+(H-Z)*(s+S)/(S-T)
const plate='shell.Peak340.chalk'
let rims=0,glands=0
for(const hand of [-1,1]){
 const s=P+hand*.05
 const through=(x,h)=>cast(new Vector3(x,h,s-.021),new Vector3(x,h,s+.021))
 for(const side of [-1,1]){
   for(let h=q.keel+.012;h<q.levels.AftStore;h+=.015){
     const edge=cast(new Vector3(0,h,s),new Vector3(side*4,h,s)).find(hull)
     assert(edge)
     assert(through(edge.p.x-side*.004,h).some(o=>o.id===plate))
     assert(!through(edge.p.x+side*.001,h).some(o=>o.id===plate))
     rims++
   }
 }
 for(let i=0;i<32;i++){
   const angle=(i+.5)*Math.PI/16
   const probe=r=>through(r*Math.cos(angle),axis(s)+r*Math.sin(angle))
   assert(!probe(radius-.005).some(o=>o.id===plate))
   const flange=probe(radius+.008)
   assert(flange.some(o=>o.id===plate)&&flange.some(o=>o.id==='stern.Seal161.iron'))
   glands++
 }
}
console.log(rims,'paired rim checks,',glands,'packing and bore sections')

// No ladder, detour into the tank, or new shortcut to the port walk.
assert(!clear(.77,-(b-.24),level)&&!clear(.77,-P,level))
const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
const reach=new Set([root])
for(const i of reach)for(const j of graph[i].slice(4))reach.add(j)
const aft=[...reach].map(i=>graph[i]).filter(([,s,k])=>k==='ER'&&s/10>a)
assert(aft.length&&aft.some(([,s])=>s/10>storeEnd))
assert(aft.every(([x,s,,, ...links])=>x>0&&s/10<b&&links.every(i=>graph[i][2]==='ER')))
console.log(aft.length,'new starboard walk nodes connected to D')
