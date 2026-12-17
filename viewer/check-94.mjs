import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {inspect} from './check-74.mjs'
import {nav,floor,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const rows=readFileSync('docs/spaces/cabins28.csv','utf8').trim().split('\n').slice(72,94)
assert.deepEqual(rows.map(t=>t.split(',')[0]),Array.from({length:22},(_,i)=>'C-'+(73+i)))
const regular=rows.filter(t=>!/^C-(74|76|78|80),/.test(t))
assert.deepEqual(inspect(regular),{lights:34,fixtures:122,count:22968})

// The four pilot suites use cabins26 geometry instead of fit28. Identify
// their collision footprints by dimensions and require a full inventory.
function pilotFixtures([room,a,b,l,r]){
 const side=room==='C-76'?-1:1
 const items=nav.obstacles.filter(([deck,u,v,x,y])=>deck==='C'&&u>a&&v<b&&x>l&&y<r).map(([,u,v,x,y])=>{
   const w=y-x,h=v-u,s=(u+v)/2
   const match=[[2.04,1.01,'Bed',s<(a+b)/2?-1:1,1],[.72,1.68,'Sofa',-1,0],
     [.918,.56,'Vanity',-side,1],[.625,.625,'Table',-1,0],[.49,.49,'Seat',-1,0]]
     .find(([W,H])=>Math.abs(W-w)<.001&&Math.abs(H-h)<.001)
   assert(match,room)
   return [room,match[2],(x+y)/2,s,w,h,match[3],match[4]]
 })
 assert.deepEqual(items.map(t=>t[1]).sort(),['Bed','Bed','Seat','Sofa','Table','Vanity'])
 return items
}
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
function target(d,x,s){
 const dx=d.x-x,dz=d.s-s,len=Math.hypot(dx,dz)
 return sys.target({x,y:floor(x,-s,'C')+1.6,z:s},{x:dx/len,z:dz/len},'C')===d
}
function flood(x,s,scale,region){
 assert(clear(x,-s,'C'))
 const key=(x,s)=>Math.round(s*scale)*600+Math.round(x*scale)
 const seen=new Set([key(x,s)]),q=[[x,s,0]]
 for(const [u,v,n] of q){
   for(const [dx,ds] of [[1,0],[-1,0],[0,1],[0,-1]]){
     const X=(Math.round(u*scale)+dx)/scale,S=(Math.round(v*scale)+ds)/scale
     const k=key(X,S)
     if(seen.has(k)||!region(X,S))continue
     seen.add(k)
     if(clear(X,-S,'C'))q.push([X,S,n+1])
   }
 }
 return q
}
const csv=['room,fixture,x_m,station_m,side_offset_m,front_gap_m,entry_turn_x_m,entry_turn_station_m,grand_to_entrance_m,entrance_to_turn_m,turn_to_fixture_m']
useDoorCollision(sys.blocks)
try{
 for(const hand of [-1,1]){
   // One closed-door map per side. Open from a selectable point in the alley.
   const approach=flood(hand*4.1,53.2,10,(x,s)=>s>48&&s<154&&Math.abs(x)<14)
   for(const line of rows){
     const room=line.split(',')[0]
     const rect=[...nav.accommodation,...nav.suiteRooms].find(t=>t[0]===room)
     const [,a,b,l,r]=rect
     const door=sys.leaves.find(d=>d.label===room&&d.kind==='room')
     if(Math.sign(door.x)!==hand)continue
     const inside=(x,s)=>x>l&&x<r&&s>a&&s<b
     const safe=(x,s)=>Math.hypot(x-door.hx,s-door.hs)>door.w+.26&&target(door,x,s)
     const entry=approach.find(([x,s])=>Math.abs(s-door.s)<.35&&Math.abs(x-door.x)<1.7&&!inside(x,s)&&safe(x,s))
     assert(entry,room+' alley')
     const [X,S,N]=entry
     function swing(open,x,s){
       const eye={x,z:s,y:floor(x,-s,'C')+1.6}
       assert(target(door,x,s),room)
       assert(sys.set(door,open,eye))
       for(let k=0;k<24;k++){
         sys.advance(1/60,eye)
         assert(clear(x,-s,'C'),room)
       }
       assert.equal(door.progress,Number(open))
       assert.equal(clear(door.x,-door.s,'C'),open)
     }
     swing(true,X,S)
     const path=flood(X,S,10,(x,s)=>Math.abs(x-door.x)<6&&s>a-1&&s<b+1)
     const turn=path.find(([x,s])=>inside(x,s)&&safe(x,s))
     assert(turn,room+' turn')
     const [u,v,n]=turn
     swing(false,u,v)
     const cells=flood(u,v,20,inside)
     const pilot=nav.suiteRooms.includes(rect)
     const fixtures=pilot?pilotFixtures(rect):nav.fit28.filter(t=>t[0]===room)
     for(const [,kind,x,s,w,h,sign,axis] of fixtures){
       const options=[]
       for(const [fx,fs,k] of cells){
         const gap=axis?(s-fs)*sign-h/2:(fx-x)*sign-w/2
         const offset=axis?fx-x:fs-s
         if(gap<.24||gap>.65||Math.abs(offset)>(axis?w:h)/2-.04)continue
         if(kind==='Press'&&!sys.leaves.some(d=>d.label===room+' wardrobe'&&target(d,fx,fs)))continue
         options.push([fx,fs,offset,gap,k,Math.abs(offset)+Math.abs(gap-.35)])
       }
       const best=options.sort((a,b)=>a[5]-b[5])[0]
       assert(best,room+' '+kind)
       const [fx,fs,offset,gap,k]=best
       csv.push([room,kind,fx,fs,offset.toFixed(3),gap.toFixed(3),u,v,N/10,n/10,k/20].join(','))
     }
     swing(true,u,v)
     swing(false,X,S)
   }
 }
}finally{useDoorCollision(null)}
assert.equal(csv.length,147)
const data=csv.join('\n')+'\n',file='docs/spaces/returns94.csv'
if(process.argv.includes('--write94'))writeFileSync(file,data)
assert.equal(readFileSync(file,'utf8'),data)
console.log(csv.length-1,'fixture tests and two-sided entrance checks passed')
