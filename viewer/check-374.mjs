// Compare the four inner pairs with the through passage and the sealed ladder screen.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,vertical} from './check-335.mjs'
import {nav,floor,walk,travelSpeed,clear,useDoorCollision,views,zone,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const doors=sys.leaves.filter(d=>d.study===374)
assert.equal(doors.length,4)
assert.equal(nav.mirrors220.filter(r=>r.owner.includes('BasinMirror374')).length,4)
let steps=0,sections=0,minHead=Infinity,sweep=Infinity
useDoorCollision(sys.blocks)
for(const [i,[key,label,x,t]] of nav.starts374.entries()){
 const d=doors.find(o=>o.label===label),dir=Math.sign(t-d.s)
 const [title]=views[shortcuts.indexOf(key)]
 assert.equal(zone(x,-t,'V'),title)
 assert(evidence(title,d).links.length>=3)
 const link=atlas.links.find(l=>l.kind==='door'&&l.name===label)
 assert(link.spaces.includes('D058')&&link.points[0][3]==='V')
 assert(clear(x,-t,'V')&&!clear(d.x,-d.s,'V'))
 for(const h of [-1,1]){
   const eye={x:d.x,y:d.z+1.45,z:d.s-.41*h}
   assert.equal(sys.target(eye,{x:0,z:h},'V'),d)
 }
 const fit=nav.fit374.filter(r=>r[0]===label)
 assert.deepEqual(fit.map(r=>r[1]),['Berth','BasinMirror'])
 for(const [,,u,s,w,b] of fit){
   assert(!clear(u,-s,'V'))
   for(let j=0;j<=90;j++)for(let n=0;n<=70;n++){
     const angle=j*d.turn*Math.PI/180,r=d.w*n/70
     const dx=Math.abs(d.hx+d.ux*r*Math.cos(angle)-u)-w/2
     const ds=Math.abs(d.hs-d.ux*r*Math.sin(angle)-s)-b/2
     sweep=Math.min(sweep,Math.hypot(Math.max(0,dx),Math.max(0,ds))-(r>=.48&&r<=.65?.096:.04))
   }
 }
 assert(sweep>.08,[label,sweep])
 sys.set(d,true)
 sys.advance(1)
 const path=nav.routes374[i]
 for(const line of [path,[...path].reverse()])for(const speed of [1,3,6]){
   const [[u,s,level],...marks]=line,p={x:u,y:-s,level}
   for(const [X,S] of marks){
     const dx=X-p.x,dy=-S-p.y,length=Math.hypot(dx,dy),n=Math.ceil(length/(travelSpeed(speed)*.05))
     for(let j=0;j<n;j++)walk(p,1,0,Math.atan2(dx,dy),length/n/travelSpeed(speed),speed)
     assert(Math.hypot(X-p.x,S+p.y)<.001&&p.level===level,JSON.stringify({label,X,S,p}))
   }
   steps++
 }
 for(let j=0;j<=32;j++){
   const u=Math.sign(x)*(2.48+j*.03)
   for(const s of [t-.12,t,t+.12]){
     const z=floor(u,-s,'V'),hits=vertical(u,s,z-.18,z+3)
     assert(hits.some(h=>h.id==='shell.deck'&&Math.abs(h.p.y-z)<.01))
     const head=hits.find(h=>h.p.y>z+.07)
     assert(head&&head.p.y-z>1.91,[u,s,head?.id])
     minHead=Math.min(minHead,head.p.y-z)
     sections++
   }
 }
 // No cut through the division between the two cabin rows.
 for(const h of [.3,1.15,1.65]){
   const ray=s=>new Vector3(x,floor(x,-s,'V')+h,s)
   assert(cast(ray(213.8),ray(214.05)).some(o=>o.id==='shell.chalk'))
 }
 assert.equal(Math.sign(-d.ux*d.turn),dir)
 sys.set(d,false)
 sys.advance(1)
}
useDoorCollision(null)
console.log('After pairs',steps,sections,{minHead,sweep})
const net=new Set([graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)])
for(const i of net)for(const j of graph[i].slice(4))net.add(j)
// paths37 collapses collinear points up to a metre apart. Check distance
// to the connected segment containing the viewpoint, including its ends.
function onRoute(x,s){
 for(const i of net){
   const [a,b,k,,...links]=graph[i]
   if(k!=='V')continue
   for(const j of links){
     const [c,d,l]=graph[j]
     if(l!==k)continue
     const u=c-a,v=d-b
     const t=Math.max(0,Math.min(1,((10*x-a)*u+(10*s-b)*v)/(u*u+v*v)))
     if(Math.hypot(a+t*u-10*x,b+t*v-10*s)<2.2)return true
   }
 }
 return false
}
for(const [key,,x,s] of [...nav.starts370,...nav.starts374]){
 assert(onRoute(x,s),key)
}
