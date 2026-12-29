import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,nav,shortcuts,ladder,ladderTrip,walk,floor} from './walk.js'
import {envelope,check,results} from './check-mesh.mjs'
const read=n=>JSON.parse(readFileSync('docs/spaces/'+n+'.json'))
const {spaces,links}=read('manifest'),graph=read('paths37')
const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
assert(root>=0)
const joined=new Set([root])
for(const i of joined)for(const n of graph[i].slice(4))joined.add(n)
const rows=spaces.filter(o=>o.id>='Orlop008'&&o.id<='Orlop021')
assert.equal(rows.length,14)
const sampled=new Map()
let crossings=0,poses=0
for(const d of links.filter(l=>l.kind==='ladder'&&l.points[0][0]==='Hold')){
 const [[,s,x,k],[,t,u,h]]=d.points
 const a={x,y:-s,level:k},b={x:u,y:-t,level:h}
 for(const p of [a,b]){
   assert(clear(p.x,p.y,p.level),d.id)
   check(p)
   assert(graph.some(([X,S,K],i)=>joined.has(i)&&K===p.level&&Math.hypot(X/10-p.x,S/10+p.y)<.08),d.id)
 }
 assert.deepEqual(ladder(a),b)
 assert.deepEqual(ladder(b),a)
 const up=ladderTrip(a,b),down=ladderTrip(b,a)
 for(let i=0;i<=400;i++){
   const [X,Z,S]=up.at(i/400),back=down.at(1-i/400)
   assert(Math.hypot(X-back[0],Z-back[1],S-back[2])<1e-6)
   envelope(X,S,Z,d.id)
   poses++
 }
 for(const speed of [1,3,6]){
   const yaw=h==='E'?Math.PI/2:t>s?0:Math.PI
   assert.deepEqual(walk({...b},1,0,yaw,.3,speed),a)
   crossings++
 }
 const [row,...others]=rows.filter(({box:[f,r,l,g]})=>s>f&&s<r&&x>l&&x<g)
 assert(row&&!others.length&&row.kind==='M')
 const z=row.strip[0][3],p=(z-floor(x,-s,k))/up.length
 assert(p>0&&p<up.vertical&&Math.abs(z-up.at(p)[1])<1e-6)
 assert(Math.hypot(up.at(p)[0]-x,up.at(p)[2]-s)<1e-6)
 envelope(x,s,z,d.id)
 console.log(row.id,d.id,k,h,x,s,z,up.at(1)[1])
 sampled.set(row.id,(sampled.get(row.id)||0)+1)
}
assert.deepEqual([...sampled.values()],[2,2,2,2,2,2,1,1])
assert.equal(nav.areas.filter(([k,a,b])=>k==='EP'&&a<158.422&&b>141.0484).length,0)
results()
console.log({poses,crossings,transit:sampled.size,unresolved:rows.filter(r=>!sampled.has(r.id)).map(r=>r.id)})
const reviews=read('lower-access')
assert.equal(new Set(reviews.map(r=>r.id)).size,34)
for(const {id,visit} of reviews){
 if(visit)assert(shortcuts.includes(visit),visit)
 if(id==='Orlop021'){
   assert.equal(sampled.get(id),1)
   assert.equal(visit,'TURBINEEXIT')
 }else if(id==='Orlop020'){
   // The ladder passes through the envelope. The two side rooms are
   // still isolated, so the review opens on the pump-room walk.
   assert.equal(sampled.get(id),1)
   assert.equal(visit,'PUMP573')
   assert(shortcuts.includes('ENGINEEXIT'))
 }else if(sampled.has(id))assert(visit?.startsWith('LADDER'),id)
}
