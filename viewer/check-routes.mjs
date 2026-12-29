import {route410,route411,route415,route419,route423,route431A,route431B,route431} from './route410.js'
import {covers318} from './routes318.js'
import {serviceTurns,port543} from './escape52.js'
import {routes282} from './routes282.js'
import {routes239} from './routes239.js'
import {routes223} from './routes223.js'
import {routes216} from './routes216.js'
import {routes85} from "./routes85.js"
import {routes81} from './routes81.js'
import {routes77} from './routes77.js'
import {cDeckPaths} from './cdeck44.js'
import {betweenDecks} from './mid42.js'
import {bow,midships,ladderFoot,ladderHead,second,stern} from './promenade.js'
import {checkCrew} from './check-37.mjs'
import {routes34} from "./routes34.js"
import {routes33} from "./routes33.js"
import {routes331,routes360,routes361} from './routes331.js'
import {routes332} from './routes332.js'
import {routes320} from './routes320.js'
import {routes324} from './routes324.js'
import {routes357} from './routes357.js'
import {routes353} from './routes353.js'
import {routes346} from './routes346.js'
import {routes401} from './routes401.js'
import {routes326} from './routes326.js'
import {routes316} from './routes316.js'
import {routes299} from './routes299.js'
import {routes306} from './routes306.js'
import {routes325} from './routes325.js'
import {routes363} from './routes363.js'
import {routes364} from './routes364.js'
import {routes308} from './routes308.js'
import {routes330} from './routes330.js'
import {routes328} from './routes328.js'
import {quarterPaths} from './quarters32.js'
import {cabinPaths,gymPaths} from './cabins31.js'
import {suitePaths} from './suites30.js'
import {check,results,envelope} from './check-mesh.mjs'
import {clear,move,nav,ladder,floor,views,p,q,shortcuts,walk,wellAxis} from './walk.js'
import assert from 'node:assert/strict'
for(const [name,x,y,,,level] of views)if(name!=='Whole ship')assert(clear(x,y,level),name)
const traces=[],spiralSamples=[]
// Through walks from the exposed wells. E side doors open for inspection.
const forwardTurn=q.grand.forward[0]+q.grand.forward[3]/2
const eCross=q.passage.doors.find(([k])=>k==='e')[1]
const serviceStation=q.stewards[3]
const servicePath=[[-5.78,serviceStation,'E'],[-1.92,serviceStation,'w']]
for(const destination of 'dCBA'){
 servicePath.push([1.92,serviceStation,destination],[1.92,serviceStation+1,destination],
   [-1.92,serviceStation+1,destination],[-1.92,serviceStation,destination])
}
roundTrip([...servicePath,[8.9,serviceStation,'T']])
const portService=[[-5.78,14.32,'E'],...serviceTurns(14.32),[-5.78,123.8,'E']]
const portRun=[...portService,[-8.54,123.8,'E'],[-8.54,148.1,'E'],
 [-5.78,148.1,'E'],...port543,[-5.78,203.04,'E'],[-3.08,203.04,'N']]
roundTrip([[-5.7029,6.22,'U'],[-5.7029,14.32,'E'],...portRun,
 [-3.08,207.7,'N'],[-1.9113,207.7,'N'],[-1.9113,202.6,'V']])
roundTrip([[6.85,q.passage.liftApproach,'E'],[0,q.passage.liftApproach,'e'],[0,52.69,'e']])
roundTrip([[-5.78,eCross,'E'],[0,eCross,'e'],[6.85,eCross,'E'],[6.85,123.17,'E'],
 [8.31,123.17,'E'],[8.31,147.47,'E'],[6.85,147.47,'E'],[6.85,163.32,'E'],[3.74,163.32,'E'],[3.74,181.42,'E'],
 [0,181.42,'k'],[-3.70,181.42,'E']])
roundTrip([[-12.41,163.32,'E'],[0,163.32,'k'],[12.41,163.32,'E']])
roundTrip([[-5.78,eCross,'E'],[0,eCross,'e'],[0,forwardTurn,'1'],[3.87,forwardTurn,'d']])
for(const side of [-1,1]){
 roundTrip([[side<0?-5.78:6.85,163.32,'E'],[1.85,163.32,'k'],[1.85,158.7,'p'],
   [-1.85,158.7,'p'],[-1.85,162.6,'j'],[1.85,162.6,'j'],[1.85,158.7,'o'],
   [-1.85,158.7,'o'],[-1.85,162.6,'C'],[1.85,162.6,'C'],[1.85,158.7,'M'],
   [-1.85,158.7,'M'],[-1.85,162.6,'B'],[1.85,162.6,'B'],[1.85,158.7,'H'],
   [-1.85,158.7,'H'],[-1.85,162.6,'J'],[1.85,162.6,'J'],[1.85,158.7,'K'],
   [-1.85,158.7,'K'],[-1.85,162.6,'T']])
 roundTrip([[side<0?-3.70:3.74,181.42,'E'],[-1.85,181.42,'k'],[-1.85,185.43,'p'],
   [1.85,185.43,'p'],[1.85,181.72,'j']])
 const [c,run,width]=q.passage.dining
 const gate=nav.leaves.find(d=>d.study===287&&Math.sign(d.x)===side)
 const offset=run/2+1.04
 roundTrip([[side*6.91,c-offset,'m'],[gate.x,c-offset,'m'],[gate.x,c+offset,'m'],[side*6.91,c+offset,'m']])
 for(const lane of [.5,1.5]){
   const x=side*lane*width/4,t=side*(run/2+1.04)
   roundTrip([[-5.78,c+t,'E'],[x,c+t,'z'],[x,c-t,'m'],
     [side*12.34,c-t,'m'],[side*12.34,c-side*14.62,'m'],
     [side*6.91,c-side*14.62,'m'],[side*6.91,c-t,'m'],[-side*12.34,c-t,'m']])
 }
}
// Outer caps project 12 cm into the lane. Check the collision limit on
// both sides in addition to the continuous walks just inside it.
for(const i of nav.divided){
 const [,,turn,,,s]=nav.stairs[i]
 for(const sign of [-1,1]){
   assert(!clear(sign*1.04,-s-.025,i))
   assert(!clear(sign*1.04,-s+.025,turn))
   assert(!clear(0,-s-.5,i))
 }
}
roundTrip([[5.1829,-5.46,'E'],[3.91,-5.46,'E'],[3.91,-1.41,'E'],[5.1829,-1.41,'E'],
 [5.1829,-5.46,'f'],[3.91,-5.46,'f'],[3.91,-1.41,'f'],[5.1829,-1.41,'f'],[5.1829,-5.46,'g']])
roundTrip([[-5.7029,14.32,'f'],[-5.7029,9.55,'E'],[-4.43,9.55,'E'],[-4.43,14.32,'E'],
 ...portService,[-8.54,123.8,'E'],[-8.54,148.1,'E'],[-5.78,148.1,'E'],[-5.78,164,'E']])
for(const side of [-1,1]){
 const x=side*.6371,y=side*3.08
 roundTrip([[x,207.7,'N'],[y,207.7,'N'],[y,203,'N'],[x,203,'N'],[x,207.7,'h'],
 [y,207.7,'h'],[y,203,'h'],[x,203,'h'],[x,207.7,'i']])
}
// Join short, isolated threshold probes to the corresponding main walks.
for(const [axis,x,s,,id] of nav.quarterDoors)if(id>=92&&axis==='s')
 roundTrip([[0,45.5,'T'],[x,45.5,'T'],[x,s-.43,'T']])
for(const hand of [-1,1]){
 roundTrip([[hand*3.96,66.05,'B'],[hand*3.96,69.51,'B'],[hand*7.05,69.51,'B'],
   [hand*7.05,73.54,'B'],[hand*5.94,73.54,'B']])
 roundTrip([[0,eCross,'e'],[hand*3.82,eCross,'e'],[hand*3.82,52.69,'e']])
}
// Cross between the banks on actual landing floors. Exercise the
// outboard returns on F and G without suggesting a route into cabins.
roundTrip([[-3.45,202.6,'V'],[3.45,202.6,'V']])
// Follow the public-room approaches continuously across the two D
// landings rather than relying on isolated walks at the stair mouths.
for(const hand of [-1,1]){
 const x=hand*1.9113
 roundTrip([[x,202.8,'C'],[x,207.66,'V'],[hand*3.45,207.66,'V'],
   [hand*3.45,202.6,'V'],[x,202.6,'V'],[x,207.66,'N']])
 // Join the two surveyed legs on the well deck above bulkhead B.
 roundTrip([[hand*6.46,2.9,'W'],[hand*5.25,2.9,'W'],[hand*5.25,6.3,'W']])
 roundTrip([[hand*6.46,2.9,'W'],[hand*6.46,-1.34,'L'],[hand*5.1829,-1.34,'L'],
   [hand*5.1829,-5.48,'U'],[hand*3.85,-5.48,'U'],[hand*3.85,6.22,'U']])
}
roundTrip([[-7.99,1.36,'W'],[-7.99,2.9,'W'],[-6.46,2.9,'W']])
for(const l of ['N','h','i']){
 roundTrip([[-3.23,203,l],[-3.23,207.7,l],[3.23,207.7,l],[3.23,203,l]])
}
for(const aft of [false,true]){
 const [x,s,t]=aft?[1.85,181.72,185.43]:[-1.85,162.6,158.7]
 const path=[[x,s,'C']]
 for(let i=0;i<(aft?4:3);i++){
   const mid='opqr'[i],low='jkln'[i]
   path.push([x,t,mid],[-x,t,mid],[-x,s,low],[x,s,low])
 }
 roundTrip(path)
}
for(const [name,[a,run,w,landing]] of Object.entries(q.grand)){
 const fore=name==='forward', levels=fore?['e','d','C','B','A','T']:['C','B','A'], turns=fore?'12345':'67'
 const b=a+landing+run,m=a+landing/2,walk=b+1.14
 for(const side of [-1,1]){
   const x=side*(w+.86),path=[[0,walk,levels[0]]]
   if(fore)path.unshift([side<0?-5.78:6.85,eCross,'E'],[0,eCross,'e'])
   for(let i=0;i<turns.length;i++){
     const hi=levels[i+1]
     const lane=fore&&i>=1?side*.79:0
     if(lane)path.push([lane,walk,levels[i]])
     path.push([lane,m,turns[i]],[x,m,hi])
     if(hi!=='T')path.push([x,walk,hi])
     // D Deck's deeper bow places the reception lamp on this crossing.
     // Approach either lane directly from the clear strip ahead of the stool.
     if(i+1<turns.length&&hi!=='d')path.push([0,walk,hi])
   }
   const door=fore?58.23:132,top=levels.at(-1)
   path.push([x,door,top],[side*(fore?8.15:11.88),door,top])
   roundTrip(path)
   if(fore){
     for(const s of [56.67,61.86])
       roundTrip([[0,walk,'B'],[side*4.12,walk,'B'],[side*4.12,s,'B'],[side*11.47,s,'B']])
     roundTrip([[0,walk,'A'],[side*4.12,walk,'A'],[side*4.12,60.92,'A'],[side*11.9,60.92,'A']])
   }
 }
}
import {replay,report} from './audit230.mjs'
function trace(path,level){
 replay(path,level)
 const line=[]
 if(process.argv.includes('--map')||process.argv.includes('--survey'))traces.push(line)
 const pos={x:path[0][0],y:-path[0][1],level}
 for(const [x,s,expected] of path){
  const dx=x-pos.x,dy=-s-pos.y
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.027))
  for(let i=0;i<n;i++){
   const h=floor(pos.x,pos.y,pos.level)
   move(pos,dx/n,dy/n)
   if(traces.length)line.push([pos.x,-pos.y,pos.level])
   check(pos)
   const rise=Math.abs(floor(pos.x,pos.y,pos.level)-h)
   assert(rise<.095,'Sudden level change '+JSON.stringify({pos,rise}))
  }
  assert(Math.hypot(pos.x-x,pos.y+s)<.001&&pos.level===expected,JSON.stringify({pos,x,s,expected}))
 }
}
roundTrip([[4.35,222.65,"P"],[4.35,218.47,"D"],[0,218.47,"D"],[-4.35,218.47,"D"]])
function foredeck(side){return [...bow(side).slice(6).reverse(),[side*p.stair_offset,5,"W"]]}
for(const [end,spec] of Object.entries(q.wellStairs)){
 const fore=end==='fore',high=fore?'L':'C',low=fore?'U':'V'
 const [s,top,bottom]=spec.stations
 const dir=fore?-1:1
 for(const [center,n] of spec.banks)for(let i=0;i<n;i++){
   const x=center+(i-(n-1)/2)*(spec.width+.055)
   const entry=Math.sign(x)*spec.doorX
   roundTrip([[entry,s-dir*2.9,fore?'W':'C'],[entry,top-dir*.84,high],
     [x,top-dir*.84,high],[x,bottom+dir*.75,low]])
 }
}
// Cross the promenade between the hold trunks, circle the combined
// stair under the poop and take every bank down to the deck below.
for(const side of [-1,1]){
 const [partition,,centre]=q.lower.aftRooms
 for(const x of [side*centre,side*3.45])roundTrip([[side*1.9113,207.66,'N'],[side*1.9113,202.6,'V'],
   [x,202.6,'V'],[x,partition-(Math.abs(x)===centre?1.20:1.46),'V']])
 for(const path of suitePaths(side))roundTrip(path)
 const X=side*q.privateB[5]
 roundTrip([[X,57.7,'B'],[X,78.98,'B'],[side*11.66,78.98,'B'],[side*11.66,65.44,'B']])
 for(const s of [58.5,61.2,77.7])assert(!clear(side*13.2,-s,'B'))
 roundTrip([[side*3.85,6.22,'U'],[side*9.6,6.22,'U'],[side*9.6,15.3,'U'],[side*10.18,15.3,'U']])
 const x=side*5.1829
 roundTrip([[x,-5.48,'U'],[side*3.85,-5.48,'U'],[side*3.85,6.22,'U'],
   [side*5.7029,6.22,'U'],[side*5.7029,14.32,'E']])
 roundTrip([[side*1.9113,207.66,'V'],[side*3.45,207.66,'V'],
   [side*3.45,202.6,'V'],[side*1.9113,202.6,'V'],[side*1.9113,207.66,'N']])
}
roundTrip([[-3.85,6.22,'U'],[-4.55,6.22,'U'],[-4.55,.38,'U']])
roundTrip([[9.6,6.22,'U'],[8.5,6.22,'U'],[8.5,9.45,'U']])
roundTrip([[-4.12,6.22,'U'],[4.12,6.22,'U'],[4.12,-1,'U'],[5.1829,-1,'U'],[5.1829,-5.46,'E']])
roundTrip([[-3.54,196,'C'],[-3.54,202,'C'],[3.54,202,'C'],[3.54,196,'C']])
for(const [idx,[name,lo,hi,center,u,v,width,cross]] of nav.stairs.entries())
if(name!=='Hospital') // Appended below to preserve recorded trace IDs.
for(const offset of (nav.divided.includes(idx)?[-1,-.8,.8,1]:[0,-.12,.12])){
 const x=center+offset
 const d=Math.sign(v-u)*.32
 // Start on level D beyond the full sweep of the reception tread.
 const foot=name==='Grand forward'&&lo==='d'?u+q.grandCurves.reception.bow:u
 const path=cross?[[u-d,x,lo],[v+d,x,hi]]:[[x,foot-d,lo],[x,v+d,hi]]
 trace(path,lo);trace(path.reverse(),hi)
}
// 568. Follow each offset run to the existing main route at both landings.
for(const [k,x,approach] of [['Baggage',-4.4,-4.02],['g',-7.01,-7.06]]){
 for(const s of [9.52,9.76])roundTrip([[approach,9.64,k],[x,9.64,k],[x,s,k]])
}
roundTrip([[-4.65,22.45,'T'],[-4.65,25.425,'T'],[-1.24,25.425,'T'],[-1.24,26.65,'T'],
           [1.24,26.65,'T'],[1.24,25.425,'T'],[4.65,25.425,'T'],[4.65,22.45,'T']])
for(const sign of [-1,1]){
 // Approach the chart table 90 mm inboard of the doorway centre to clear the locker handle.
 const x=sign>0?nav.leaves.find(d=>d.gate55==='X774').x:-2.10
 roundTrip([[sign*13.22,q.wingCab,'T'],[sign*4.81,q.wingCab,'T'],
  [sign*4.81,25.425,'T'],[x,25.425,'T'],[x,29.57,'T']])
}
for(const sign of [-1,1])roundTrip([[sign*1.24,25.425,'T'],[sign*4.81,25.425,'T'],
 [sign*4.81,q.wingCab,'T'],[sign*13.22,q.wingCab,'T']])
for(const sign of [-1,1])assert(!clear(sign*8.9,-24.32,'T'))
roundTrip([[-8.9,28.3,'T'],[-8.9,26.38,'T'],[-5.45,26.38,'T'],[-5.45,22.89,'T'],
           [5.45,22.89,'T'],[5.45,26.38,'T'],[8.9,26.38,'T'],[8.9,28.3,'T']])
for(const side of [-1,1]){
 const x=side*10.18
 roundTrip(bow(side))
 roundTrip([...midships(side),...second(side).slice(1),...stern(side)])
 roundTrip(ladderFoot(side))
 for(const x of [11.25,11.9,12.6]){
   roundTrip([[side*x,165.3,'A'],[side*x,167.78,'A'],[side*8.57,167.78,'A'],...ladderFoot(side).slice(2)])
 }
 assert(!clear(side*11.9,-168,'A'))
 roundTrip(ladderHead(side))
 const path=[...foredeck(side),[side*p.stair_offset,6.3,'W'],[wellAxis,6.3,'W'],[wellAxis,9,'W'],[wellAxis,16.35,'B'],[x,16.35,'B'],[x,24.55,'A'],[x,28.3,'T'],[side*8.9,28.3,'T'],[side*8.9,70,'T'],[side*11.1,70,'T'],[side*11.1,112,'T'],[side*8.9,112,'T'],[side*8.9,162.6,'T'],[-1.85,162.6,'T'],[-1.85,158.7,'K'],[1.85,158.7,'K'],[1.85,162.6,'J'],[-1.85,162.6,'J'],[-1.85,158.7,'H'],[1.85,158.7,'H'],[1.85,162.6,'B'],[side*10.8,162.6,'B'],[side*10.8,191,'C'],[side*6.85,191,'C'],[side*6.85,199.55,'P'],[side*2,199.55,'P'],[side*2,203,'P'],[side*1.25,203,'P'],[side*1.25,215,'P'],[side*1.05,215,'P'],[side*1.05,229,'P']]
 roundTrip(path)
 roundTrip([[side*11.9,109.7,'A'],[side*11.9,165.08,'A'],[side*8.57,165.08,'A'],[side*8.57,170.22,'A'],[side*9.35,170.22,'A']])
 const promenade=[[x,24.55,'A'],[side*11.9,24.55,'A'],[side*11.9,109.7,'A'],[side*6.12,109.7,'A'],[side*6.12,106.45,'T']]
 trace(promenade,'A');trace(promenade.reverse(),'T')
 const centre=side*q.court[2]
 roundTrip([[side*9.35,170.2,'A'],[side*8.57,170.2,'A'],[side*8.57,166.5,'A'],[0,166.5,'A'],[0,173,'A']])
 roundTrip([[side*8.57,165.08,'A'],[centre,165.08,'A'],[centre,q.courtTables[0],'A'],[side*5.23,q.courtTables[0],'A']])
 const climb=ladder({x:side*9.35,y:-170.2,level:'A'})
 assert.equal(climb.level,'T')
 assert.equal(ladder(climb).level,'A')
 assert(!clear(side*4.05,-14.45,'B'))
 assert(!clear(side*9.4,-180,'A'))
}
function roundTrip(path){
 trace(path,path[0][2])
 trace([...path].reverse(),path.at(-1)[2])
}
for(const sign of [-1,1]){
 for(const s of q.libraryDoors){
   roundTrip([[sign*11.95,191,'C'],[sign*11.95,s,'C'],[1.85,s,'C'],[1.85,158.7,'M'],
              [-1.85,158.7,'M'],[-1.85,162.6,'B'],[sign*10.8,162.6,'B'],
              [sign*10.8,191,'C'],[sign*11.95,191,'C']])
 }
 assert(!clear(sign*8.85,-163.7,'C'))
 roundTrip([[sign*11.95,170.6,'C'],[sign*11.95,191,'C']])
 assert(!clear(sign*10.1,-182.86,'C'))
 roundTrip([[sign*10.8,191,'C'],[sign*10.8,181.2,'B'],[1.85,181.2,'B'],
            [1.85,185.43,'I'],[-1.85,185.43,'I'],[-1.85,181.72,'C'],
            [sign*11.95,181.72,'C'],[sign*11.95,191,'C']])
}
for(const s of [-.2,0,.2].map(d=>q.stewards[3]+d))roundTrip([[-11.7,s,'A'],[8.9,s,'T']])
for(const side of [-1,1]){
 roundTrip([[side*5.25,4,'W'],[side*4.05,6,'W'],[side*4.05,13,'W']])
 assert(!clear(side*7.04,-12.95,'W')&&!clear(side*1.11,-12.87,'W'))
 assert(!clear(side*10.73,-24.22,'A')&&clear(side*10.73,-24.55,'A'))
}
assert(!clear(0,-200.55,'P'))
roundTrip([[-4.55,72,'T'],[-4.55,76,'R'],[-5.66,76,'R'],[-5.66,93.98,'R'],[0,93.98,'R'],[0,91.37,'Q']])
for(const sign of [-1,1]){
 roundTrip([[sign*11,104.8,'T'],[sign*5,104.8,'R'],[sign*5,93.98,'R'],[0,93.98,'R']])
 roundTrip([[sign*4.85,133,'T'],[sign*4.85,145,'S'],[sign*4.85,159,'T']])
}
roundTrip([[6.65,85,'T'],[6.65,93.98,'R'],[0,93.98,'R']])
assert(!clear(0,-91,'T')&&!clear(7,-140,'T')&&!clear(0,-q.stewards[3],'T'))
// Sample the true side projections and ensure a level cannot change through the fascia.
roundTrip([[-5,83.8,'R'],[-9.42,83.8,'R']])
assert(!clear(-9.42,-81.35,'R')&&!clear(9,-83.8,'R'))
for(const sign of [-1,1]){
 roundTrip([[sign*5,96,'R'],[sign*9.48,96,'R']])
 assert(!clear(sign*9.48,-91,'R'))
 roundTrip([[sign*p.stair_offset,-3,'W'],[sign*p.stair_offset,5,'W']])
 const edge={x:sign*11,y:-96,level:'T'}
 move(edge,-sign*6,0)
 assert(Math.abs(edge.x)>9.8&&edge.level==='T')
 const landing=ladder({x:sign*9.35,y:-170.2,level:'A'})
 check(landing)
 const foot=ladder(landing)
 check(foot)
 assert(!clear(sign*9.35,-167.71,'T'))
 // A ladder is a discrete transfer, not a walkable slope.
 if(traces.length)traces.push([foot,landing].map(({x,y,level})=>[x,-y,level]))
}
for(const sign of [-1,1]){
 const [x,s]=q.roofLadder
 const foot={x:x*sign,y:.66-s,level:'T'}
 const top=ladder(foot)
 assert.equal(top.level,'F')
 assert.deepEqual(ladder(top),foot)
 check(foot)
 check(top)
 if(traces.length)traces.push([foot,top].map(({x,y,level})=>[x,-y,level]))
 roundTrip([[sign*5.45,26.38,'T'],[foot.x,-foot.y,'T']])
 roundTrip([[top.x,-top.y,'F'],[sign*3.83,33.2,'F'],[0,33.2,'F'],[0,25,'F']])
 assert(!clear(5.48*sign,-30.9,'F'))
}
// Sweep the roof region including the edge of the first funnel ladder.
for(let i=-40;i<=40;i++)for(let j=249;j<=345;j++){
 const x=i/10,y=-j/10
 if(clear(x,y,'F'))check({x,y,level:'F'})
}
assert(!clear(0,-33.9,'F'))
roundTrip([[-3.83,29,'F'],[3.83,29,'F']])
for(const level of ['B','A','T','C','P']){
 const center=floor(0,-50,level)
 assert(Math.abs(center-floor(q.beam/2,-50,level)-.0762)<1e-6)
}
console.log('All flights, both side routes and promenade connections passed')
// Follow each second-class door, then change staircases across decks.
for(const hand of [-1,1]){
 const bx=hand*4.5,cx=hand*3.65
 roundTrip([[1.85,162.6,'B'],[bx,162.6,'B'],[bx,170,'B'],[-bx,170,'B']])
 roundTrip([[1.85,162.6,'C'],[cx,162.6,'C'],[cx,181.72,'C'],[1.85,181.72,'C'],
  [1.85,185.43,'o'],[-1.85,185.43,'o'],[-1.85,181.72,'j'],[0,181.72,'j'],
  [0,162.6,'j'],[1.85,162.6,'j'],[1.85,158.7,'o'],[-1.85,158.7,'o'],[-1.85,162.6,'C']])
 roundTrip([[0,163.1,'j'],[hand*4.25,163.1,'j'],[hand*4.25,156,'j'],[-1.8,156,'j'],[-1.8,152.5,'j']])
}
// D service walks. Keep the stair, wash-up and passenger approaches distinct.
{
const {port,starboard,alley,turn,wash,saloonDoor}=q.galley
const pantryExit=[[-1.8,turn,'d'],[-1.8,156,'j'],[4.25,156,'j'],[4.25,163.1,'j'],[0,163.1,'j']]
const aftService=[[alley,136.8,'d'],[alley,turn,'d'],...pantryExit]
for(const side of [-1,1]){
 const x=side<0?port:starboard
 roundTrip([[side*5,69,'d'],[side*5,105,'d'],[side*saloonDoor,105,'d'],
  [side*saloonDoor,122.9,'d'],[x,122.9,'d'],[x,125.8,'d'],[0,125.8,'d'],[0,136.8,'d'],...aftService])
}
roundTrip([...servicePath.slice(0,5),[-4.48,serviceStation+1,'d'],[-4.48,122.9,'d'],
 [port,122.9,'d'],[port,125.8,'d'],[alley,125.8,'d'],...aftService])
roundTrip([[starboard,125.8,'d'],[starboard,wash,'d'],[9.6,wash,'d']])
}
// Connect each spiral exit to the adjoining through walk.
const stairX=nav.spiral.x-nav.spiral.path
roundTrip([[0,136.8,'d'],[stairX,136.8,'d'],[stairX,nav.spiral.s-nav.spiral.r-.42,'d']])
roundTrip([[stairX,nav.spiral.s+nav.spiral.r+.42,'B'],[stairX,140.7,'B'],[-1.85,140.7,'B'],[-1.85,153,'B']])
// Exercise the entire guided arc with body, headroom and support rays.
for(const code of ['K8','K9']){
 const [,x,y,yaw,,level]=views[shortcuts.indexOf(code)]
 for(const pace of [1,3,6]){
   const pos={x,y,level}
   let trip
   for(let i=0;i<50&&!trip;i++)trip=walk(pos,1,0,yaw,.05,pace)
   assert.equal(trip?.to.level,level==='B'?'d':'B')
   assert(clear(trip.to.x,trip.to.y,trip.to.level))
   let last
   for(let i=0;i<=512;i++){
     const xyz=trip.at(i/512),[u,h,s]=xyz
     if(last)assert(Math.abs(Math.hypot(...xyz.map((a,j)=>a-last[j]))-trip.length/512)<.002)
     if(pace===1&&i%32===0)spiralSamples.push([u,s,'spiral',h])
     check({x:u,y:-s,level:'spiral'},h)
     last=xyz
   }
 }
}
// Only the tested endpoints belong to the flat route graph. The helix
// between them has no landing on C. The full arc is probed above.
if(traces.length)traces.push([[stairX,nav.spiral.s-nav.spiral.r-.42,'d'],
  [stairX,nav.spiral.s+nav.spiral.r+.42,'B']])
// Passenger walks. Cross both staircase halls as well as each fitted threshold.
for(const side of [-1,1]){
 const path=(level,points)=>roundTrip(points.map(([x,s])=>[x*side,s,level]))
 const c=q.passenger.alley[0]
 for(const level of ['e','d','C','B','A']){
   const x=q.grand.forward[2]+.77
   path(level,[[x,forwardTurn],[x,52.69],[0,52.69]])
 }
 // One continuous journey with both stairs. No viewpoint reset at the landings.
 roundTrip([[side*5,69,'d'],[side*5,62.04,'d'],[side*.79,62.04,'d'],
   [side*.79,forwardTurn,'2'],[side*3.91,forwardTurn,'C'],[side*3.91,62.04,'C'],
   [side*c,62.04,'C'],[side*c,135.41,'C'],[0,135.41,'C'],
   [0,130.825,'6'],[side*3.44,130.825,'B'],[side*3.44,135.41,'B'],
   [5.7,135.41,'B'],[5.7,149,'B'],[11,149,'B']])
 // Cross behind the flight. The enquiry and singles entrances stay at 57.10.
 const crossC=q.publicA.forward[0]-2.45
 path('C',[[0,crossC],[c,crossC],[c,134.98],[0,134.98]])
 path('C',[[0,135.41],[c,135.41],[c,159.18],[11.95,159.18],[11.95,191]])
 for(const s of [...q.passenger.crossings,q.passenger.afterCross])path('C',[[c,s-1],[c,s],[-c,s],[-c,s+1]])
 path('C',[[12,57.1],[c,57.1],[c,side<0?53.68:53.39],[12,side<0?53.68:53.39]])
 path('d',[[3.91,56.95],[9.4,56.95],[9.4,61],[5,61],[5,97.97],[0,97.97]])
 path('d',[[9.4,56.95],[11.9,56.95],[11.9,51.5]])
 path('d',[[0,63.1],[.92,63.1],[.92,62.04],[5,62.04]])
}
roundTrip([[0,135.41,'B'],[5.7,135.41,'B'],[5.7,149,'B'],[11,149,'B'],[11,141,'B'],[5.7,141,'B']])
roundTrip([[5.7,149,'B'],[5.7,153,'B'],[-11,153,'B']])
for(const [level,s,x,w,label,axis] of nav.passenger){
 const ds=axis==='s'?.48:0,dx=axis==='x'?.48:0
 roundTrip([[x-dx,s-ds,level],[x+dx,s+ds,level]])
}
for(const [,s,x,w,label,axis] of [...nav.suiteDoors,...nav.roomDoors]){
 const ds=axis==='s'?.37:0,dx=axis==='x'?.37:0
 roundTrip([[x-dx,s-ds,'C'],[x+dx,s+ds,'C']])
}
for(const path of [...cabinPaths,...gymPaths(nav.gym),...quarterPaths(nav),...routes33(q),...routes34(q)])roundTrip(path)
const firstSuite=nav.suiteDoors[0][1],lastSuite=nav.suiteDoors[3][1]
roundTrip([[-7.68,88.4,'C'],[-7.68,firstSuite,'C'],[-10.705,firstSuite,'C'],[-10.705,lastSuite,'C'],[-7.68,lastSuite,'C']])
for(const sign of [-1,1]){
 roundTrip([[.45,121,'ER'],[.45,139.6,'ER'],[nav.plantGates[6][1],139.6,'ER'],[nav.plantGates[6][1],142.6,'ER'],
   [sign*4.08,142.6,'ER'],[sign*4.08,157.5,'ER']])
}
// Preserve the numbered replays. The store paths are generated before the
// original forepeak circuit but must be surveyed after the existing walks.
const store628=nav.paths52.filter(path=>path[0][2]==='Peak'&&path[0][0]!==-.48)
assert.equal(store628.length,2)
for(const path of nav.plantWalks.concat(nav.paths52.filter(path=>!store628.includes(path))))roundTrip(path)
for(const [name,k,h,x,s,u] of nav.lifts52){
 const foot={x,y:-s,level:k},head={x:u,y:-s,level:h}
 assert.deepEqual(ladder(foot),head)
 assert.deepEqual(ladder(head),foot)
 const a=floor(x,-s,k),b=floor(u,-s,h)
 for(let i=0;i<=160;i++){
   envelope(x,s,a+(b-a)*i/160,name)
   envelope(x+(u-x)*i/160,s,b,name)
 }
 if(traces.length)traces.push([[x,s,k],[u,s,h]])
}
for(const [x,u,s] of [nav.escape51,nav.escape565]){
 const foot={x,y:-s,level:'ER'},head={x:u,y:-s,level:'E'}
 assert.deepEqual(ladder(foot),head)
 assert.deepEqual(ladder(head),foot)
 const z=floor(u,-s,'E')
 for(let i=0;i<=220;i++){
   envelope(x,s,q.levels.ER+(z-q.levels.ER)*i/220,'engine ladder')
   envelope(x+(u-x)*i/220,s,z,'engine ladder head')
 }
 if(traces.length)traces.push([[x,s,'ER'],[u,s,'E']])
}
for(const [n,x,s,t] of nav.ladders51){
 const foot={x,y:-s,level:'ER'},head={x,y:-t,level:'Bunker'}
 assert.deepEqual(ladder(foot),head)
 assert.deepEqual(ladder(head),foot)
 for(let i=0;i<=120;i++){
   const h=q.levels.ER+(q.levels.Bunker-q.levels.ER)*i/120
   envelope(x,s,h,'ladder '+n)
   envelope(x,s+(t-s)*i/120,q.levels.Bunker,'landing '+n)
 }
 if(traces.length)traces.push([[x,s,'ER'],[x,t,'Bunker']])
}
// Tie the auxiliary viewpoints to a tested aisle, including the turn
// across No. 5's after stokehold.
for(const [key,from] of [
 ['AUXCOND',[[.45,121],[.45,122.65],[9.005,122.65],[9.005,129.12],[10.005,129.12],[10.005,132.54]]],
 ['HEATERS',[[.45,121],[.45,125.1]]],
 ['EVAP',[[4.08,157.5],[3.12,157.5]]],
 ['COOLERS',[[-4.08,157.5],[-3.18,157.5]]],
 ['ASH',[[nav.plantGates[0][1],42.4388],[nav.plantGates[0][1],51.39]]],
 ['CIRCULATOR',[[4.08,142.6]]],['AIRPUMP',[[4.08,142.6],[4.08,149.3]]],
 ['FEEDPUMP',[[.45,121],[.45,122.65],[10.84,122.65]]]
]){
 const [,x,y]=views[shortcuts.indexOf(key)]
 roundTrip([...from,[x,-y]].map(([u,s])=>[u,s,'ER']))
}
roundTrip([[-1.365,121,'ER'],[-1.365,129.30,'EP'],[0,129.30,'EP'],[0,137.5,'EP'],[1.45,137.5,'EP']])
// From the forward landing, change sides through the lounge. Walk
// the port gallery past the crew crossing and both ways to the palm court.
const publicWalk=points=>roundTrip(points.map(([x,s])=>[x,s,'A']))
const {galleryX:g,aftX:port,smokeDoor:door,readingDoor:read}=q.publicA
publicWalk([[-11.9,67.7],[-3.90,67.7],[-7.62,67.7],[-7.62,64.8],[-5.5,64.8]])
publicWalk([[11.9,67.7],[7.60,67.7],[7.60,64.8],[g,64.8]])
publicWalk([[0,62.04],[g,62.04],[g,93.85],[port,93.85],[port,132],
            [-door,132],[-door,150.62],[-5.6,150.62],[-5.6,165.08]])
// Climb from B, change sides through the lounge and descend to B by the
// other Grand. Carry the same visitor across both half landings.
// Cross the after Grand from A to B, visit both rooms and continue to C.
roundTrip([...grandApproach(q.grand.after,1,'7').reverse(),[0,135.41,'B'],
 [5.7,135.41,'B'],[5.7,149,'B'],[11,149,'B'],[11,141,'B'],
 [5.7,141,'B'],[5.7,135.41,'B'],[3.44,135.41,'B'],[3.44,130.825,'B'],
 [0,130.825,'6'],[0,135.41,'C']])
roundTrip([[-7.45,153],[-7.45,140.7],[-1.85,140.7],[-1.85,153],[5.7,153]].map(([x,s])=>[x,s,'B']))
function grandApproach([a,run,width,landing],sign,turn){
 const foot=a+run+landing+1.14,mid=a+landing/2,x=sign*(width+.86)
 const lane=turn==='4'?sign*.79:0
 return [[lane,foot,'B'],[lane,mid,turn],[x,mid,'A'],[x,foot,'A']]
}
roundTrip([...grandApproach(q.grand.forward,1,'4'),[g,56.63,'A'],[g,93.85,'A'],
 [port,93.85,'A'],[port,135.41,'A'],...grandApproach(q.grand.after,-1,'7').reverse()])
publicWalk([[g,read],[-6,read],[-6,77.4]])
publicWalk([[port,93.85],[port,108],[port,128],[port,135.61],
            [door,135.61],[door,150.62],[-door,150.62]])
publicWalk([[g,93.85],[g,108.32]])
publicWalk([[5.6,165.08],[5.6,q.court[0]+1.36]])
assert(!clear(5.6,-q.court[0],'A'),'No starboard smoking room door')
const [barFore,barAft]=q.smokeBar.service
publicWalk([[-door,150.62],[-door,barFore],[-2.58,barFore],[-2.58,barAft],[1.87,barAft],[1.87,155.37]])
publicWalk([[-2.58,barAft],[-3.8,barAft],[-3.8,barAft+.26],[-5.6,barAft+.26],[-5.6,165.08]])
for(const [level,s,x,width,name,axis] of [...nav.publicA,...nav.barService]){
 for(const offset of [-1,0,1]){
   const delta=offset*(width/2-.38)
   publicWalk([-1,1].map(hand=>[x+(axis==='x'?hand*.39:delta),s+(axis==='s'?hand*.39:delta)]))
 }
}
for(const side of [-1,1])roundTrip([[side*.6371,207.7,'i'],[side*3.08,207.7,'i']])
roundTrip([[-5.7029,14.32,'f'],[-4.43,14.32,'f'],[-4.43,9.55,'f']])
roundTrip([[-5.78,14.32,'E'],[5.7029,14.32,'E']])
for(const sign of [-1,1])roundTrip([[sign*5.7029,14.32,'E'],[sign*4.43,14.32,'E'],[sign*4.43,9.55,'E']])
roundTrip([[3.91,-1.41,'E'],[4.23,-1.41,'E'],[4.23,6.29,'E'],[0,6.29,'E']])
roundTrip([[-1.94,167.52,'i'],[.94,167.52,'i'],[.94,169.39,'i']])
roundTrip([[3.91,-1.41,'g'],[4.23,-1.41,'g'],[4.23,-.33,'g'],[5.56,-.33,'g'],[5.56,3.335,'g'],[7.45,3.335,'g']])
roundTrip([[4.23,-.33,'g'],[-5.56,-.33,'g'],[-5.56,3.335,'g'],[-7.45,3.335,'g']])
roundTrip([[4.23,-1.41,'g'],[4.23,-.425,'g'],[6.95,-.425,'g']])
// Study 504. Both turbine banks use the port door at M.
for(const x of [-6.78,6.78])roundTrip([[-1.85,162.6,'l'],[-1.85,163.32,'l'],[-3.58,163.32,'l'],
 [-3.58,159.21,'l'],[-3.6957,159.21,'l'],[-3.6957,157.39,'l'],[x,157.39,'l'],[x,144.105,'l']])
// Study 500. Along the port second-class alley across N.
roundTrip([[-1.85,162.6,'l'],[-1.85,163.32,'l'],[-3.58,163.32,'l'],[-3.58,176.61,'l'],
 [-3.7338,176.61,'l'],[-3.7338,178.63,'l'],[-3.58,178.63,'l'],[-3.58,181.42,'l'],
 [-1.85,181.42,'l'],[-1.85,181.72,'l']])
// The stair to the post office is behind the only door in C.
roundTrip([[4.23,-1.41,'f'],[4.23,-.30,'f'],[-4.43,-.30,'f'],[-4.43,5.88,'f'],
 [-3.7846,5.88,'f'],[-3.7846,7.02,'f'],[4.23,7.02,'f'],[4.23,13.21,'f'],[6,13.21,'f']])
roundTrip([[6,13.21,'f'],[6,18.65,'g']])
roundTrip([[5.1829,-5.46,'g'],[3.91,-5.46,'g'],[3.91,-1.41,'g']])
// Connect the starboard service approach to the existing after saloon walk.
// Link the port fan gangway back through the forward dining aisle.
roundTrip([[-6.91,79.88,"m"],[-6.91,91.905,"m"]])
for(const j of [-1,1])roundTrip([[j*6.91,97.095,'m'],[j*6.91,109.12,'m'],[j*6.91,110.11,'m'],
 [j*4.32,110.11,'m'],[j*4.32,119.3,'m']])
// Trace the turn from each forecastle stair across the full crew approach.
// Without the overlap a decimetre rounding tie can isolate the entire mess circuit.
for(const hand of [-1,1])roundTrip([[hand*p.stair_offset,6.3,'W'],
 [hand*nav.crewEntry,6.3,'W'],[hand*nav.crewEntry,4,'W']])
for(const path of nav.crewWalks)roundTrip(path)
for(const path of nav.endWalks)roundTrip(path)
for(const path of nav.watchWalks)roundTrip(path)
for(const path of nav.pantryWalks)roundTrip(path)
for(const path of nav.serviceWalks)roundTrip(path)
// Sample the short turn between surgery and the ward so rounding cannot skip its junction.
roundTrip([[7.34,143,"d"],[7.34,143.68,"d"],[9.44,143.68,"d"]])
for(const path of cDeckPaths(nav,q))roundTrip(path)
roundTrip(route410)
roundTrip(route411)
roundTrip(route415)
roundTrip(route419)
roundTrip(route423)
roundTrip(route431A)
roundTrip(route431B)
roundTrip(route431)
for(const path of nav.forwardWalks)roundTrip(path)
for(const [,branch] of nav.house289.walks){
 const x=branch[0][0]
 roundTrip([[Math.sign(x)*4.12,60.92,'A'],[x,60.92,'A'],...branch.map(([u,v])=>[u,v,'A'])])
}
for(const path of nav.midWalks){
 roundTrip(path)
 if(path[0][0]===0)roundTrip(betweenDecks(q,path))
}
// Carry the same walker through the baize doors and onto either landing.
for(const side of [-1,1]){
 const x=side*3.71,entry=[[x,16.35,'B'],[x,52.69,'B']]
 const ascent=grandApproach(q.grand.forward,side,'4')
 roundTrip([...entry,[x,ascent[0][1],'B'],...ascent])
 roundTrip([...entry,[x,forwardTurn,'B'],[side*.79,forwardTurn,'3'],[side*.79,ascent[0][1],'C']])
}
for(const path of nav.lowerPaths)roundTrip(path)
for(const {path} of covers318)roundTrip(path)
routes77(roundTrip)
routes81(roundTrip)
routes85(roundTrip)
for(const line of routes282)roundTrip(line.map(([x,s])=>[x,s,"T"]))
routes216(roundTrip)
routes223(roundTrip)
checkCrew(traces)
roundTrip([[-10.5,67.1,'A'],[-3.85,67.1,'A'],[-3.85,74.75,'A'],
 [-4.2,74.75,'A'],[-4.2,72.7,'A'],[-10.5,72.7,'A']])
for(const path of routes239)roundTrip(path)
for(const path of routes299())roundTrip(path)
for(const path of routes316())roundTrip(path)
for(const path of routes324(nav))roundTrip(path)
for(const path of routes326(nav))roundTrip(path)
for(const path of routes346(nav))roundTrip(path)
for(const path of routes401(q))roundTrip(path)
roundTrip([[-11.02,14.32,"E"],[11.02,14.32,"E"]])
roundTrip([[0,11.44,"E"],[0,15.38,"E"]])
for(const path of routes353(nav))roundTrip(path)
for(const path of routes357(nav))roundTrip(path)
for(const path of routes320(nav))roundTrip(path)
// Join the edge lanes at each landing by walking the turns.
for(const dx of [-.12,.12]){
 roundTrip([[-5.36,38.3,'E'],[-5.36+dx,38.3,'E'],[-5.36+dx,42.45,'f'],[-5.36,42.45,'f']])
 roundTrip([[-5.58,73.55,'E'],[-5.58+dx,73.55,'E'],[-5.58+dx,69.7,'f'],[-5.58,69.7,'f']])
}
roundTrip([[-5.78,38.3,'E'],[-5.36,38.3,'E'],[-5.36,42.45,'f'],[-5.155,42.45,'f']])
roundTrip([[-5.78,73.55,'E'],[-5.58,73.55,'E'],[-5.58,69.7,'f'],[-5.655,69.7,'f']])
for(const path of routes306())roundTrip(path)
for(const path of routes325(nav))roundTrip(path)
for(const path of routes308(nav))roundTrip(path)
for(const path of [...routes363(),...routes364(nav),...nav.routes365,...nav.routes367,...nav.routes368,...nav.routes369,...nav.routes370,...nav.routes374])roundTrip(path)
// Include the common approach. A short perpendicular stub ending at
// 210.45 m can round to a different grid row from the stair return.
for(const path of nav.routes378)roundTrip([[Math.sign(path[0][0])*5.10,path[0][1],'V'],...path])
for(const path of routes328(nav))roundTrip(path)
for(const path of routes330(nav))roundTrip(path)
for(const path of [...routes331(nav),...routes360(nav),...routes361(nav)])roundTrip(path)
roundTrip([[-10.18,15.3,'U'],[-10.18,16.02,'U'],[10.18,16.02,'U'],[10.18,15.3,'U']])
for(const path of routes332(nav))roundTrip(path)

// Follow X863 into R36-122. The realigned E passage no longer clips the
// port accommodation polygon, so only a return inside counts for E069.
roundTrip([[-3.70,181.42,'E'],[-3.70,182.21,'E'],[-7.02,182.21,'E']])
// Two independent inspection walks. Neither crosses the division or
// descends to the reciprocating engine floor.
roundTrip([[-9.61,131.48,'EP'],[-9.61,130.60,'EP'],[-12.86,130.60,'EP']])
roundTrip([[-9.65,134.27,'EP'],[-9.65,140.11,'EP'],[-12.78,140.11,'EP']])
// 608. Cross the medical partition, returning through the other hall door.
const axis608=q.lower.aftRooms[2],join608=nav.leaves.find(d=>d.gate608==='X1872').s
roundTrip([[-axis608,202.60,'V'],[-axis608,join608,'V'],[axis608,join608,'V'],[axis608,202.60,'V']])
// 612. Both routes stay inside the closed specie room.
for(const path of nav.specie612)roundTrip(path)
// 617. Round the after end of the mail-room stair.
for(const path of nav.mail617.paths)roundTrip(path)
// 621. The registered bay and both working faces on G.
for(const path of nav.post621)roundTrip(path)
// 613. Staff flight and both doors off its landing.
for(const x of [9.015,8.895,9.135])roundTrip([[x,151.18,'d'],[x,154.70,'C']])
roundTrip([[7.34,150.84,'d'],[9.015,150.84,'d'],[9.015,155.53,'C'],[11.38,155.53,'C']])
roundTrip([[7.68,155.53,'C'],[11.38,155.53,'C']])
// 618. From the landing to the promenade and around the entrance.
roundTrip([[9.015,150.84,'d'],[9.015,155.53,'C'],[9.015,159.18,'C'],[11.95,159.18,'C'],
           [11.95,162.60,'C'],[7.68,162.60,'C']])
roundTrip([[-7.68,156.18,'C'],[-7.68,159.18,'C'],[-11.95,159.18,'C']])
roundTrip([[-3.59,-.40,'L'],[3.59,-.40,'L']])
for(const path of nav.tween622.paths)roundTrip(path)
// 630. Connect both ends of the recessed crossing to the port stair.
for(const h of [-1,1])roundTrip([[h*3.59,-.40,'L'],[h*3.59,6.30,'W'],[wellAxis,6.30,'W']])
for(const path of nav.frame626.paths)roundTrip(path)
for(const path of store628)roundTrip(path)
for(const path of nav.frame632.paths)roundTrip(path)
results()
if(process.argv.includes('--map'))(await import('./route-map.mjs')).drawRoutes(traces)
if(process.argv.includes('--survey')){
 const stations=new Map(spiralSamples.map((row,i)=>['spiral/'+i,row]))
 function sample([x,s,level]){
   const key=[level,Math.round(x*10),Math.round(s*10)].join('/')
   stations.set(key,[x,s,level,floor(x,-s,level)])
 }
 for(const line of traces){
   let dist=5,last
   for(const row of line){
     if(last)dist+=Math.hypot(row[0]-last[0],row[1]-last[1])
     if(dist>=4.96||last?.[2]!==row[2]){sample(row);dist=0}
     last=row
   }
   if(last)sample(last)
 }
 for(const [name,x,y,,,level] of views)if(name!=='Whole ship')sample([x,-y,level])
 const {writeFileSync}=await import('node:fs')
 // ER cross aisles meet the longitudinal walk in decimetre cells.
 // Four 27 mm strides can skip a whole cell after a pump-room detour.
 // Keep real samples at most 81 mm apart on the boiler-room floor.
 writeFileSync('output/paths34.json',JSON.stringify(traces.map(line=>line.filter((p,i)=>i%(p[2]==='ER'&&p[1]<120?3:4)===0||i===line.length-1))))
 writeFileSync('output/stations18.json',JSON.stringify([...stations.values()]))
 console.log(traces.length,'directed routes',stations.size,'camera stations')
}

report()
