import {inRoom} from './returns427.mjs'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {clear,floor,nav,travelSpeed,useDoorCollision,walk} from './walk.js'
import {doorSystem} from './doors.js'
const read=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1)
const prior=new Set(read('branches93').map(line=>line.split(',')[2]))
const used=new Set()
const csv=['room,level,start_x_m,start_station_m,approach_x_m,approach_station_m,door_x_m,door_station_m,one_way_m,service_station_m,heading_rad,directions']
function follow(path,speed){
 const [x,s,level]=path[0],p={x,y:-s,level}
 assert(clear(x,-s,level))
 for(const [u,v,k] of path.slice(1)){
   const dx=u-p.x,dy=-v-p.y,length=Math.hypot(dx,dy)
   const n=Math.ceil(length/travelSpeed(speed)*30)
   for(let i=0;i<n;i++)walk(p,1,0,Math.atan2(dx,dy),length/n/travelSpeed(speed),speed)
   assert(p.level===k&&Math.hypot(p.x-u,p.y+v)<.001&&clear(p.x,p.y,k),JSON.stringify([p,u,v]))
 }
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
try{
 for(const line of read('rooms36')){
   const [id,d,k,use,...fields]=line.split(',')
   if(prior.has(id))continue
   const [a,b,l,r,s,x]=fields.map(Number)
   const matches=doors.leaves.filter(o=>o.family==='LowerLeaf'&&o.level===k&&Math.hypot(o.x-x,o.s-s)<.001)
   assert.equal(matches.length,1,id)
   const [door]=matches
   assert(!used.has(door),id)
   const inside=inRoom(id,a,b,l,r)
   const paths=nav.lowerPaths.filter(p=>{
     const [u,v,z]=p.at(-1)
     return z===k&&inside(u,v)
   })
   // Some walks continue along an aisle after passing the leaf.
   function crossing(p,leaf){
     const {x,s,us,w}=leaf
     return p.findIndex(([U,V],i)=>{
       if(!i)return false
       const [u,v]=p[i-1]
       return Math.abs(us)>.5?Math.abs(v-s)<w/2-.21&&Math.abs(V-v)<.001&&(u-x)*(U-x)<0:
         Math.abs(u-x)<w/2-.21&&Math.abs(U-u)<.001&&(v-s)*(V-s)<0
     })
   }
   const path=paths.find(p=>crossing(p,door)>0)
   assert(path,id+' missing '+JSON.stringify(paths))
   const [[X,S]]=path
   const stops=[]
   for(const leaf of [door,...doors.leaves.filter(o=>o.level===k&&(o.gate512||o.gate544||o.gate551||o.gate553||o.gate508||o.label.endsWith('Service division')||o.label===door.via192||(door.registered174&&o.label==='G Deck · Sea post office')))]){
     const index=crossing(path,leaf)
     if(index<=0)continue
     const [u,v]=path[index-1],[U,V]=path[index]
     const dx=Math.sign(U-u),ds=Math.sign(V-v)
     // Allow extra standing room for the inward opening after landing leaves.
     const gap=Math.min(leaf.study===349?1.20:.95,dx?Math.abs(leaf.x-u):Math.abs(leaf.s-v))
     const A=dx?leaf.x-gap*dx:u,B=ds?leaf.s-gap*ds:v
     const eye={x:A,y:floor(A,-B,k)+1.6,z:B},r=Math.hypot(leaf.x-A,leaf.s-B)
     const dir={x:(leaf.x-A)/r,z:(leaf.s-B)/r}
     stops.push({leaf,index,point:[A,B,k],eye,dir})
   }
   stops.sort((a,b)=>a.index-b.index)
   assert.equal(stops.at(-1).leaf,door)
   const [A,B]=stops.at(-1).point
   const legs=[]
   let start=0
   for(const {index,point} of stops){
     legs.push([...(start?[stops[legs.length-1].point]:[]),...path.slice(start,index),point])
     start=index
   }
   legs.push([stops.at(-1).point,...path.slice(start)])
   function operate({leaf,eye,dir},open){
     assert.equal(clear(leaf.x,-leaf.s,k),!open,id+' stop')
     assert(doors.target(eye,dir,k)===leaf,id+' target '+leaf.label)
     assert(doors.set(leaf,open,eye),id+' set')
     for(let j=0;j<24;j++){
       doors.advance(1/60,eye)
       assert(clear(eye.x,-eye.z,k),id+' swing')
     }
     assert.equal(leaf.progress,Number(open),id)
   }
   for(const speed of [1,3,6]){
     for(const [i,leg] of legs.entries()){
       follow(leg,speed)
       if(stops[i])operate(stops[i],true)
     }
     for(let i=legs.length-1;i>=0;i--){
       follow([...legs[i]].reverse(),speed)
       if(i)operate(stops[i-1],false)
     }
   }
   // Show the turns in walking order, including any intervening leaf.
   const instructions=[]
   const bearing=(dx,ds)=>Math.abs(dx)>Math.abs(ds)?(dx>0?'starboard':'port'):(ds>0?'aft':'forward')
   let heading
   for(const [i,leg] of legs.entries()){
     for(let j=1;j<leg.length;j++){
       const dx=leg[j][0]-leg[j-1][0],ds=leg[j][1]-leg[j-1][1]
       const distance=Math.hypot(dx,ds)
       if(distance<.001)continue
       heading??=Math.atan2(dx,-ds)
       // 427. The staggered cabins require a short diagonal between
       // the open door and the berth. Do not merge this into a straight leg.
       const diagonal=k==='E'&&/^E-([3579]|16|18|20)$/.test(use)&&Math.abs(dx)>.001&&Math.abs(ds)>.001
       const direction=diagonal?'diagonally '+bearing(0,ds)+' and '+bearing(dx,0):bearing(dx,ds)
       const prev=instructions.at(-1)
       if(prev?.direction===direction)prev.distance+=distance
       else instructions.push({direction,distance})
     }
     if(stops[i]){
       const {dir,leaf}=stops[i]
       instructions.push('face '+bearing(dir.x,dir.z)+' and open '+(leaf.gate512?'L bulkhead':leaf.gate544||leaf.gate553?'N bulkhead':leaf.gate551?'O bulkhead':leaf.gate508?'J bulkhead':leaf===door?'room':door.via192?leaf.label.split(' · ').at(-1).toLowerCase():door.registered174?'post office':'service')+' door')
     }
   }
   assert(Number.isFinite(heading))
   const length=path.slice(1).reduce((sum,[u,v],i)=>sum+Math.hypot(u-path[i][0],v-path[i][1]),0)
   csv.push([id,k,X,S,A,B,x,s,length,stops.length>1?stops[0].leaf.s:'',heading,instructions.map(step=>step.direction?step.direction+' '+step.distance.toFixed(2)+' m':step).join(' → ')].map(n=>typeof n==='number'?+n.toFixed(4):n).join(','))
   used.add(door)

 }
}finally{useDoorCollision(null)}
console.log(used.size,'entrances and',used.size*3,'return walks')
assert.equal(used.size,311)
assert.equal(prior.size+used.size,read('rooms36').length)
assert.equal(csv.slice(1).filter(r=>r.includes('open service door')).length,4)
const data=csv.join('\n')+'\n'
if(process.argv.includes('--write97'))writeFileSync('docs/spaces/returns97.csv',data)
assert.equal(data,readFileSync('docs/spaces/returns97.csv','utf8'))
