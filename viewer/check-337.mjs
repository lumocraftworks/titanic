// D Deck. Printed arch controls, shared room boundaries, headroom,
// approach walks and the five lights straddling the new bulkhead.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,name,rows} from './check-250.mjs'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {nav,clear,zone,floor,views,shortcuts,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const close=(x,y,d=.001)=>assert(Math.abs(x-y)<d,[x,y,d])
const link=id=>atlas.links.find(o=>o.id===id)
const room=id=>atlas.spaces.find(o=>o.id===id)
const [end,step,port,starboard,screen]=nav.entrance337
close(end,48.69)
const at=(x,s)=>atlas.spaces.filter(o=>o.deck==='D'&&o.kind!=='V'&&
 [o.box,o.returnBox,o.aftBox].some(r=>r&&r[0]<s&&s<r[1]&&r[2]<x&&x<r[3])).map(o=>o.id)
const [,cx,cy,,,level]=views[shortcuts.indexOf('DARCH337')]
assert.deepEqual(at(cx,-cy),['D013'])
assert(clear(cx,cy,level))
// A return may meet another room on an edge. It must not cover
// another room's interior or feedback becomes ambiguous.
for(const o of atlas.spaces)if(o.kind!=='V')for(const box of [o.returnBox,o.aftBox]){
 if(!box)continue
 const [a,b,l,r]=box
 for(const q of atlas.spaces)if(q.deck===o.deck&&q.kind!=='V'&&q!==o){
   for(const [u,v,x,y] of [q.box,q.returnBox,q.aftBox].filter(Boolean))
     assert(Math.min(b,v)-Math.max(a,u)<.0001||Math.min(r,y)-Math.max(l,x)<.0001,[o.id,q.id])
 }
}
const point=(x,s,h)=>new Vector3(x,floor(x,-s,'d')+h,s)
const first=(a,b)=>cast(a,b).find(h=>name(h)==='shell.chalk')?.point
let walks=0,lights=0,crowns=0
function exercise(path){
 for(const reverse of [false,true])for(const speed of [1,3,6]){
   const [[x,s,level],...marks]=reverse?[...path].reverse():path
   const p={x,y:-s,level}
   assert(clear(x,-s,level),[x,s])
   const levels=new Set()
   for(let n=0;marks.length&&n<3000;n++){
     const next=stepRoute(p,marks,n%2?.017:.08,speed)
     levels.add(p.level)
     assert(!next.blocked,JSON.stringify([p,marks[0],speed,reverse]))
   }
   assert(!marks.length,JSON.stringify([p,marks[0]]))
   assert(levels.has('2')&&levels.has('d')&&levels.has('C'))
   walks++
 }
}
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(doors.blocks)
for(const [k,wall,u,v,w,y,scale] of [
 [-1,1567,1511,1353,1293,1678,60.40],
 [ 1,1560,1508,1353,1286,2344,60.66]
]){
 const p=k<0,x=p?port:starboard
 const wing=p?'D012':'D014',alley=p?'D007':'D008'
 const arch=link(p?'X1665':'X1666'),mouth=link(p?'X1226':'X699')
 const [,mid,axis]=arch.points[0],half=arch.width/2
 const [,station,lane]=mouth.points[0]
 const fit=column=>end+(wall-column)*(53.4-end)/(wall-1256)
 close(station,end);close(axis,x);close(x,(y-2015)/scale,.071)
 close(mid-half,fit(u),.04);close(mid+half,fit(v),.04);close(step,fit(w),.061)
 for(const [gate,a,b] of [[arch,wing,'D013'],[mouth,alley,wing]]){
   assert.equal(gate.kind,'open edge')
   assert.deepEqual(gate.spaces,[a,b])
   for(const id of [a,b])assert(room(id).access.includes(gate.id))
 }
 for(const [X,s,id] of [[lane,end-.3,alley],[lane,end+.3,wing],[lane,mid,wing],
     [x-k*.8,mid,'D013'],[x-k*.8,end-.3,p?'D163':'D167'],[lane,step+.3,'D013'],[9*k,step-.3,wing]]){
   assert.deepEqual(at(X,s),[id],[X,s,id])
 }
 assert.match(zone(lane,-mid,'d'),/first-class entrance/)
 assert(zone(12.29*k,-48.22,'d').includes(p?'D-36':'D-37'))
 assert(!clear(3*k,-(end-.3),'d'))
 close(first(point(3*k,50,1.64),point(3*k,47.8,1.64)).z,end+.0525,.002)
 for(const s of [48.5,49.62,50.7,51.81,52.75]){
   const edge=first(point(k*7.5,s,3.055),point(k*7.69,s,3.055))
   assert(edge,[k,s,'open ceiling edge'])
   close(edge.x,k*(screen-.02))
 }
 close(first(point(lane,mid,1.64),point(lane,54,1.64)).z,step-.04,.002)
 for(const d of [-1,1]){
   const jamb=mid+d*(half+.022)
   assert(!clear(x,-jamb,'d'))
   close(first(point(x-k*.45,jamb,1.64),point(x+k*.45,jamb,1.64)).x,x-k*.04)
   for(let n=0;n<=12;n++){
     const t=d*n/12*.99,s=mid+t*half
     const a=point(x-k*.42,s,2.08),b=point(x+k*.42,s,2.08)
     assert.equal(cast(a,b).length,0,[x,s,'blocked'])
     close(first(point(x,s,2),point(x,s,2.9)).y-floor(x,-s,'d'),2.55-.41*t*t,.004)
     crowns++
   }
 }
 const [fore,aft,side]=(p?['X950','X951','X350']:['X984','X985','X353']).map(link)
 for(const [gate,s] of [[fore,51.5],[aft,55.1],[side,56.95]])close(gate.points[0][1],s)
 close(side.points[0][2],screen*k)
 const ontoGrand=[[5*k,62.04,'d'],[.79*k,62.04,'d'],[.79*k,57.54,'2'],
   [.79*k,56.68,'2'],[3.91*k,56.68,'C'],[3.91*k,62.04,'C']]
 for(const wingRoute of [[[12.25,51.5],[11.6,mid],[4.65,mid]],
                          [[12.25,55.1],[11.6,56.95],[4.65,56.95]]]){
   exercise([...wingRoute.map(([a,s])=>[a*k,s,'d']),...ontoGrand])
 }
}
useDoorCollision(null)
for(const [deck,,s,x,z,,,d] of rows.filter(([deck,,s,,,,,,mesh])=>mesh==='shell.Lights.glass'&&
 (deck==='D'&&[46.4,48.2,48.25].includes(+s)||deck==='E'&&+s===48.25))){
 const k=Math.sign(x),inside=deck==='D'?13.35:13.06
 for(const a of [-.12,0,.12])for(const b of [-.12,0,.12]){
   const near=new Vector3(inside*k,+z+a*d,+s+b*d)
   const far=new Vector3(+x+.2*k,+z+a*d,+s+b*d)
   for(const hits of [cast(near,far),cast(far,near)]){
     assert(hits.some(h=>name(h)==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[deck,s,x,hits.map(name)])
     lights++
   }
 }
}
assert.equal(lights,90)
console.log('337 ·',walks,'gangway to C Grand walks ·',crowns,'arch sections ·',lights,'D and E light probes')
