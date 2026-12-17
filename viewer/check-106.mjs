import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {nav,floor,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {inspect} from './check-98.mjs'
const rows=readFileSync('docs/spaces/cabins28.csv','utf8').trim().split('\n').slice(1).filter(line=>/^C-(11[7-9]|1[2-4][0-9]),/.test(line))
assert.equal(rows.length,22)
assert.deepEqual(inspect(rows),{lights:0,count:24597,fixtures:111})
// Study 111. Keep the alley opening and the transverse crossing distinct.
for(const [name,a,b,s,x,axis] of [['C-122',92.21,94.90,92.21,-5.18,'s'],['C-124',94.90,97.36,95.56,-7.03,'x']]){
 assert.deepEqual(nav.accommodation.find(o=>o[0]===name),[name,a,b,-7.03,-3.05,'C'])
 assert.deepEqual(nav.roomDoors.filter(o=>o[4]===name),[['C',s,x,.86,name,axis]])
 const leaf=nav.leaves.find(o=>o.kind==='room'&&o.label===name)
 assert(leaf&&(axis==='x'?leaf.us:leaf.ux)===-1,name+' hinge')
}
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
function target(d,x,s){
 const dx=d.x-x,dz=d.s-s,len=Math.hypot(dx,dz)
 return sys.target({x,y:floor(x,-s,'C')+1.6,z:s},{x:dx/len,z:dz/len},'C')===d
}
function flood(x,s,scale,region){
 assert(clear(x,-s,'C'))
 const key=(x,s)=>Math.round(s*scale)*1200+Math.round(x*scale)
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
const csv=['room,fixture,x_m,station_m,side_offset_m,front_gap_m,entry_turn_x_m,entry_turn_station_m,grand_to_entrance_m,entrance_to_turn_m,turn_to_fixture_m,approach_side,bed_head,basin_fit']
useDoorCollision(sys.blocks)
try{
 for(const hand of [1,-1]){
   // One closed-door map per side. Open from a selectable point in the alley.
   const approach=flood(hand*4.1,53.2,10,(x,s)=>s>48&&s<159&&Math.abs(x)<14)
   for(const line of rows){
     const room=line.split(',')[0]
     const rect=[...nav.accommodation,...nav.suiteRooms].find(t=>t[0]===room)
     const [,a,b,l,r]=rect
     const door=sys.leaves.find(d=>d.label===room&&d.kind==='room')
     if(Math.sign(door.x)!==hand)continue
     const inside=(x,s)=>x>l&&x<r&&s>a&&s<b
     const safe=(x,s)=>Math.hypot(x-door.hx,s-door.hs)>door.w+.26&&target(door,x,s)
     const entry=approach.find(([x,s])=>Math.abs(s-door.s)<(door.ux?1.7:.35)&&Math.abs(x-door.x)<(door.ux?1.25:1.7)&&!inside(x,s)&&safe(x,s))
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
     const path=flood(X,S,10,(x,s)=>Math.abs(x-door.x)<6&&s>a-2&&s<b+2)
     const turn=path.find(([x,s])=>inside(x,s)&&safe(x,s))
     assert(turn,room+' turn')
     const [u,v,n]=turn
     swing(false,u,v)
     const cells=flood(u,v,40,inside)
     const fixtures=nav.fit28.filter(t=>t[0]===room)
     {
       const wash=nav.washstands67.filter(t=>t[0]===room)
       assert.equal(wash.length,1)
       assert(fixtures.some(([,type,x,s])=>type==='Basin'&&wash[0][1]===x&&wash[0][2]===s))
     }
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
       // fit28 puts the pillow on local +X.
       const transverse=sign>0?'starboard':'port',longitudinal=sign>0?'aft':'forward'
       const front=axis?(sign>0?'forward':'aft'):transverse
       const head=kind!=='Bed'?'':axis?transverse:longitudinal
       const basin=kind==='Basin'?'stand 67':''
       if(!best){
         csv.push([room,kind,'','','','',u,v,N/10,n/10,'',front,head,basin].join(','))
         continue
       }
       const [fx,fs,offset,gap,k]=best
       csv.push([room,kind,fx,fs,offset.toFixed(3),gap.toFixed(3),u,v,N/10,n/10,k/40,front,head,basin].join(','))
     }
     swing(true,u,v)
     swing(false,X,S)
   }
 }
}finally{useDoorCollision(null)}
assert.equal(csv.length,112)
const missed=csv.slice(1).map(r=>r.split(',')).filter(r=>!r[2]).map(r=>r[0]+' '+r[1])
assert.deepEqual(missed,[])
console.log('Unresolved approaches',missed)
const data=csv.join('\n')+'\n',file='docs/spaces/returns106.csv'
if(process.argv.includes('--write106'))writeFileSync(file,data)
assert.equal(readFileSync(file,'utf8'),data)
console.log(csv.length-1-missed.length,'fixture tests and two-sided entrance checks passed')
