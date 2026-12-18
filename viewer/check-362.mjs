// D006, both faces of its shared partition and the existing shell lights.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {cast,name,rows} from './check-250.mjs'
import {nav,views,shortcuts,zone,clear,floor} from './walk.js'
import {evidence} from './evidence.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const [join,aft,face,s]=nav.shelter362
const promenade=atlas.spaces.find(r=>r.id==='D006')
assert.equal(promenade.box[1],aft)
assert.equal(nav.rooms361.length,8)
const owners=readFileSync('docs/spaces/ports237.csv','utf8').split('\n').map(line=>line.split(','))
let rays=0,checks=0,sections=0,margin=Infinity
for(const [k,n,code] of [[-1,245,'PORT362'],[1,250,'STBD362']]){
 const [title,x,y,,,level]=views[shortcuts.indexOf(code)]
 assert.equal(level,'U')
 assert.equal(zone(x,y,level),title)
 assert(clear(x,y,level)&&evidence(title).links.length>=3)
 const [band,side,S,X,Z,,,D,mesh]=rows[n-1]
 assert(band==='D'&&+S===s&&Math.sign(X)===k&&+D===(k<0?.35:.36))
 assert.equal(owners.find(r=>+r[0]===n)[5],'D006')
 // Reject a blocked pane, a second inner pane or an empty hole.
 for(const eye of [1.15,1.65])for(const dx of [-.14,0,.14]){
   const p=new Vector3(x,floor(x,y,level)+eye,s+dx)
   const end=p.clone().lerp(new Vector3(+X,+Z,s),1.12)
   for(const hits of [cast(p,end),cast(end,p)]){
     assert(hits.length===1&&name(hits[0])===mesh&&hits[0].object.material.transparent,
       JSON.stringify([side,eye,dx,hits.map(name)]))
     rays++
   }
 }
 // Sample outside the opening. No sightlines past a missing lining.
 for(let i=0;i<48;i++){
   const theta=(i+.25)*Math.PI/24
   const u=Math.cos(theta),v=Math.sin(theta),m=Math.max(Math.abs(u),Math.abs(v))
   const p=new Vector3(k*(face-.2),+Z+.43*v/m,s+.43*u/m)
   assert(cast(p,p.clone().add(new Vector3(.4*k,0,0))).some(t=>name(t)==='shell.chalk'),[k,i])
   const q=new Vector3(k*12,+Z+.251*v,s+.251*u)
   const hits=cast(q,q.clone().add(new Vector3(k,0,0)))
   const hull=hits.find(t=>name(t)==='Hull | station loft')
   assert(name(hits[0])==='shell.chalk'&&Math.abs(hits[0].distance-.39)<.002&&
     hull&&hull.distance-hits[0].distance>.055,[k,i,hits.map(name)])
 }
}
for(const [label,,a,,l,r] of nav.rooms361){
 assert(Math.abs(a-aft-.04)<1e-6)
 for(let i=1;i<=6;i++){
   const x=l+(r-l)*i/7
   assert(!clear(x,-aft,'U')&&!clear(x,-aft,'d'))
   for(const eye of [.22,1.15,1.65,2.28]){
     const p=new Vector3(x,floor(x,-aft,'d')+eye,aft-.16)
     const hits=cast(p,p.clone().add(new Vector3(0,0,.18))).filter(t=>name(t)==='shell.chalk')
     assert(hits.length&&Math.abs(hits[0].distance-.12)<.002,[label,i,eye,hits[0]?.distance])
     sections++
   }
 }
}
for(let i=0;i<=72;i++)for(let j=0;j<=12;j++){
 const x=-10.7+21.4*i/72,t=join+.02+(aft-join-.38)*j/12
 assert(clear(x,-t,'U'),[x,t])
 const p=new Vector3(x,floor(x,-t,'U')+.12,t)
 const down=cast(p,p.clone().add(new Vector3(0,-.32,0)))[0]
 const up=cast(p,p.clone().add(new Vector3(0,3,0)))[0]
 assert(down&&Math.abs(down.distance-.12)<.006&&up&&up.distance+.12>2.01,
   JSON.stringify([x,t,down?.distance,up?.distance,up&&name(up)]))
 margin=Math.min(margin,up.distance+.12)
 checks++
}
console.log('D006',rays,'two-way light probes,',sections,'partition probes,',checks,'floor and ceiling pairs, headroom',margin.toFixed(3))

// Verify the return joins the existing third-class routes without crossing
// the cabin boundary or relying on a path via another deck.
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const reached=new Set(graph.flatMap(([x,t,k],i)=>k==='U'&&x===-102&&t===153?[i]:[]))
for(const i of reached)for(const j of graph[i].slice(4))if(graph[j][2]==='U')reached.add(j)
for(const [u,t] of [[10.18,15.3],[-3.85,6.22],[3.85,6.22]]){
 assert([...reached].some(i=>Math.hypot(graph[i][0]/10-u,graph[i][1]/10-t)<.25),[u,t])
}
