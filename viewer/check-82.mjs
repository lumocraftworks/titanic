import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {nav,floor,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

export function returns(rows,study){
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const csv=['room,fixture,x_m,station_m,side_offset_m,front_gap_m,entry_turn_x_m,entry_turn_station_m,grand_to_turn_m,turn_to_fixture_m,study78']

const previous=readFileSync('docs/spaces/baseline82.csv','utf8').trim().split('\n').slice(1)
const eye=(x,s)=>({x,z:s,y:floor(x,-s,'C')+1.6})
function selectable(d,e){
 const x=d.x-e.x,z=d.s-e.z,r=Math.hypot(x,z)
 return sys.target(e,{x:x/r,z:z/r},'C')===d
}
// Four-neighbour paths are reversible while leaves remain stationary.
function flood(x,s,scale,inside){
 const key=(x,s)=>Math.round(s*scale)*600+Math.round(x*scale)
 assert(clear(x,-s,'C'))
 const q=[[x,s,0]],seen=new Set([key(x,s)])
 for(const [x,s,n] of q){
   for(const [dx,ds] of [[1,0],[-1,0],[0,1],[0,-1]]){
     const u=(Math.round(x*scale)+dx)/scale,v=(Math.round(s*scale)+ds)/scale
     const k=key(u,v)
     if(seen.has(k)||!inside(u,v))continue
     seen.add(k)
     if(clear(u,-v,'C'))q.push([u,v,n+1])
   }
 }
 return q
}
useDoorCollision(sys.blocks)
try{
 for(const line of rows){
   const room=line.split(',')[0], [,a,b,l,r]=nav.accommodation.find(t=>t[0]===room)
   const door=sys.leaves.find(d=>d.label===room&&d.kind==='room')
   const inside=(x,s)=>x>l&&x<r&&s>a&&s<b
   const grand=[Math.sign(door.x)*4.1,53.2]
   sys.set(door,true)
   sys.advance(1)
   const path=flood(...grand,10,(x,s)=>s>15&&s<(study===82?54:61)&&Math.abs(x)<14)
   // Stay outside the full arc of the entrance, with body clearance.
   const turn=path.find(([x,s])=>inside(x,s)&&Math.hypot(x-door.hx,s-door.hs)>door.w+.26&&selectable(door,eye(x,s)))
   assert(turn,room)
   const [u,v,n]=turn,e=eye(u,v)
   function swing(open){
     assert(selectable(door,e))
     assert(sys.set(door,open,e))
     for(let i=0;i<24;i++){
       sys.advance(1/60,e)
       assert(clear(u,-v,'C'))
     }
     assert.equal(door.progress,Number(open))
   }
   swing(false)
   assert(!clear(door.x,-door.s,'C'))
   const scale=20
   const cells=flood(u,v,scale,inside)
   const old=previous.find(t=>t.split(',')[0]===room)?.split(',')[7].split(' ')
   for(const [,kind,x,s,w,h,sign,axis] of nav.fit28.filter(t=>t[0]===room)){
     const options=[]
     for(const [X,S,k] of cells){
       const gap=axis?(s-S)*sign-h/2:(X-x)*sign-w/2
       const offset=axis?X-x:S-s
       if(gap<.24||gap>.65||Math.abs(offset)>(axis?w:h)/2-.04)continue
       if(kind==='Press'&&!sys.leaves.some(d=>d.label===room+' wardrobe'&&selectable(d,eye(X,S))))continue
       options.push([X,S,offset,gap,k,Math.abs(offset)+Math.abs(gap-.35)])
     }
     const best=options.sort((a,b)=>a[5]-b[5])[0]
     if(study===86&&room==='C-41'&&kind==='Press'&&!best){
       csv.push([room,kind,'','','','',u,v,n/10,'','unconfirmed'].join(','))
       continue
     }
     assert(best,room+' '+kind)
     const [X,S,offset,gap,k]=best
     csv.push([room,kind,X,S,offset?.toFixed(3),gap?.toFixed(3),u,v,n/10,k/scale,old?(old.includes(kind)?'miss':'hit'):'new'].join(','))
   }
   swing(true)
   assert(clear(door.x,-door.s,'C'))
   sys.set(door,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
if(study===82){
assert.equal(csv.length,146)
assert.equal(csv.filter(line=>line.endsWith(',miss')).length,14)
}
const data=csv.join('\n')+'\n',file='docs/spaces/returns'+study+'.csv'
if(process.argv.includes('--write'+study))writeFileSync(file,data)
assert.equal(readFileSync(file,'utf8'),data)
console.log(rows.length,'cabins,',csv.length-1,'fixture tests')
return csv.length-1
}
const rows=readFileSync('docs/spaces/cabins28.csv','utf8').trim().split('\n').slice(1,32)
returns(rows,82)
