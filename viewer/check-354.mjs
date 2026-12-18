// Study 354. Geometric fit and the historical location are separate tests.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,vertical,P,storeEnd} from './check-335.mjs'
import {clear,escapes,floor,guidance,nav,q,shortcuts,useDoorCollision,views,zone} from './walk.js'
import {evidence} from './evidence.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const near=(a,b,t=.002)=>assert(Math.abs(a-b)<t,[a,b,t])
// Exhibit 14b. Full-sheet columns, left to right. Interpolate the
// longitudinal profile to C, using the stock and aft side of No. 6.
function align([p,o,ap,hold,stock,rim]){
 const ratio=(rim-stock)/(hold-ap)
 const image=x=>stock+(x-ap)*ratio
 const pitch=ratio*(o-p)/(P-atlas.bulkheads.O)
 const station=x=>P+(image(p)-x)/pitch
 return {pitch,station,image}
}
const controls=[1999,2710,1561,2507,1553.5,2509.5]
const {pitch,station,image}=align(controls)
near(image(2624.5),2629,2) // opposite No. 6 rim
const screen=q.thirdPublic[1],nose=screen-.94
near(station(1866),screen,.20)
near(station(1905),nose,.20)
const comp=148/(q.cargo37[5][7]-q.cargo37[5][6])
near((970.5-927.5)/comp,.94,.08)
near((896.5-828.5)/comp,1.40,.04)
near((9655-9597.5)/pitch,1.40,.04)
console.log('C px/m',pitch,'P column',image(1999),'held-out rim',image(2624.5),
            'wall',station(1866),'projection',station(1905),'stock',station(1553.5))
let least=Infinity,most=-Infinity
for(let n=0;n<128;n++){
 const values=[...controls,1905].map((x,i)=>x+(n>>i&1?5:-5))
 const gap=align(values).station(values[6])-P
 least=Math.min(least,gap)
 most=Math.max(most,gap)
}
assert(least>1.6)
const verticalPitch=(3324.5-3087)/(q.levels.C-q.levels.N)
const dRow=3087+(q.levels.C-q.levels.V)*verticalPitch
near(dRow,3210.5,3)
console.log('P to front, ±5 px cases',least,most,'vertical px/m',verticalPitch,'D row',dRow)

const pt=(x,s,k='C',h=1.4)=>new Vector3(x,floor(x,-s,k)+h,s)
const walls=(u,v,axis)=>cast(u,v).filter(o=>o.id==='shell.chalk').map(o=>o.p[axis])
const check=(values,expected)=>{
 assert.equal(values.length,expected.length)
 values.forEach((v,i)=>near(v,expected[i]))
}
const mid=(P+storeEnd)/2,centre=(screen+nose)/2
const width=(s,k)=>walls(pt(-1,s,k),pt(1,s,k),'x')
check(width(mid,'C'),[-.045,.045])
check(width(mid,'V'),[-.54,-.46,.46,.54])
check(width(centre,'C'),[-.70,-.62,.62,.70])
check(width(centre,'V'),[-.70,-.62,.62,.70])
for(const hand of [-1,1]){
 const run=x=>walls(pt(hand*x,213.2),pt(hand*x,214.8),'z')
 check(run(.25),[nose,nose+.08,screen,screen+.08])
 assert(!clear(hand*.25,-centre,'C'))
}
const [,lo,hi,lx,ls]=nav.lifts52.find(([name])=>name==='Afterpeak E')
assert(lo==='N'&&hi==='C'&&ls-.47>screen)
const top=escapes.find(o=>o.id==='TAILEXIT').top
// Both surfaces are real at these locations. No implied cut to either level.
let decks=0
for(const [u,s] of [[.77,mid],[.26,centre],[top.x,-top.y]]){
 for(const k of ['C','V'])for(const dx of [-.20,0,.20])for(const ds of [-.20,0,.20]){
   const z=floor(u+dx,-s-ds,k)
   assert(vertical(u+dx,s+ds,z-.03,z+.03).some(o=>o.id==='shell.deck'))
   decks++
 }
}
console.log(decks,'support checks. Peak ladder',lx,ls,'separate from tunnel cutaway.')

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const d=sys.leaves.find(o=>o.family==='EndLeaf'&&o.level==='C')
const gate=atlas.links.find(l=>l.id==='X1482')
assert.deepEqual(gate.spaces,['C074','C075'])
near(d.s,gate.points[0][1]);near(d.x,gate.points[0][2])
near(d.x,1.35);near(d.s,screen+.04)
assert.match(gate.grade,/disputed/)
check(walls(pt(-d.x,214.28),pt(-d.x,214.93),'z'),[screen,screen+.08])
const [,x,y,,,level]=views[shortcuts.indexOf('STEER354')]
assert.equal(level,'C')
assert.match(guidance({x,y,level}),/steering door/)
assert.match(guidance({x:-.66,y,level}),/No door/)
for(const [u,s] of [[x,-y],[-.66,-y],[4.8,219.74]]){
 assert(clear(u,-s,level))
 assert.equal(evidence(zone(u,-s,level)).links.length,3)
}
useDoorCollision(sys.blocks)
let clearance=Infinity
for(const sign of [-1,1]){
 const eye=pt(d.x,d.s+sign*1.2)
 const dir={x:0,z:-sign}
 assert(!clear(d.x,-d.s,'C'))
 assert.equal(sys.target(eye,dir,'C'),d)
 const hits=cast(pt(d.x,d.s-.42*sign),pt(d.x,d.s+.42*sign))
 assert(hits.length&&hits.every(o=>o.id==='shell.EndLeaf.deck'))
 assert(sys.set(d,true,eye))
 for(let i=0;i<=30;i++){
   sys.advance(1/90,eye)
   assert(clear(eye.x,-eye.z,'C'))
   for(let j=0;j<=32;j++){
     const u=d.hx+d.dx*d.w*j/32,t=d.hs+d.ds*d.w*j/32
     for(const [k,a,b,l,r] of nav.obstacles){
       if(k!=='C'||(a===screen&&Math.abs(b-screen-.08)<.001))continue
       clearance=Math.min(clearance,Math.hypot(Math.max(0,l-u,u-r),Math.max(0,a-t,t-b)))
     }
   }
 }
 assert(d.ds<-.999&&clear(d.x,-d.s,'C'))
 assert.equal(sys.target(eye,dir,'C'),d)
 assert(sys.set(d,false,eye))
 sys.advance(1,eye)
}
assert(clearance>.2,clearance)
console.log('Minimum leaf centreline margin to nearby obstacles',clearance)
sys.set(d,true)
sys.advance(1)
const line=nav.endWalks.find(row=>row.some(([x,s,k])=>k==='C'&&s>200&&s<210))
let tested=0
for(let j=1;j<line.length;j++){
 const [u,s]=line[j-1],[v,t]=line[j]
 const n=Math.ceil(Math.hypot(v-u,t-s)/.04)
 for(let i=0;i<=n;i++)for(const offset of [-.16,0,.16]){
   const X=u+(v-u)*i/n+(v===u?offset:0),S=s+(t-s)*i/n+(s===t?offset:0)
   const h=floor(X,-S,'C')
   const hits=vertical(X,S,h-.04,h+1.90)
   assert(hits.some(o=>o.id==='shell.deck'&&Math.abs(o.p.y-h)<.01),[X,S])
   for(const o of hits){
     if(o.p.y<=h+.020)continue
     assert(Math.abs(X-d.x)<.17&&Math.abs(S-d.s)<.20,o.id)
     // Closed export includes the registered panel and its trim.
     if(/^(shell|stern)\.(Detail\.DoorTrim\.)?EndLeaf\./.test(o.id))continue
     assert(o.id==='stern.FixedJamb.EndLeaf.iron'&&o.p.y-h<.04,o.id)
   }
   tested++
 }
}
const start=graph.findIndex(([x,s,k])=>k==='C'&&Math.hypot(x/10-3.54,s/10-198)<.3)
assert(start>=0)
const reach=new Set([start])
for(const i of reach)for(const j of graph[i].slice(4))if(graph[j][2]==='C')reach.add(j)
for(const [X,S] of [[d.x,d.s],[4.8,220],[-5.32,226.66]]){
 assert([...reach].some(i=>Math.hypot(graph[i][0]/10-X,graph[i][1]/10-S)<.20),[X,S])
}
console.log(tested,'public approach probes and both C aisles connected to the aft well')
