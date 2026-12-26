import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {clear,floor,nav,travelSpeed,useDoorCollision,walk} from './walk.js'
import {doorSystem} from './doors.js'

const read=name=>readFileSync('docs/spaces/'+name,'utf8')
const atlas=JSON.parse(read('manifest.json'))
const groups=atlas.spaces.filter(r=>['F056','F058','F061','F062','F066','F067'].includes(r.id))
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const csv=['space,marker,room,stair_x_m,stair_s_m,branch_s_m,door_x_m,door_s_m,one_way_m']
const used=new Set()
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
useDoorCollision(doors.blocks)
try{
 // All 24 turbine-bank rooms approach via the port plate at M.
 const m=doors.leaves.find(d=>d.gate504==='X170')
 assert(doors.set(m,true))
 doors.advance(1)
 for(const line of read('rooms36.csv').trim().split('\n').slice(1)){
   const [id,d,k,use,...fields]=line.split(',')
   if(d!=='F'||use!=='Second-class room')continue
   const [a,b,l,r,s,x]=fields.map(Number)
   const matches=groups.filter(({box:[A,B,L,R]})=>(a+b)/2>A&&(a+b)/2<B&&s>A&&s<B&&l>=L&&r<=R)
   assert.equal(matches.length,1,id)
   const group=matches[0].id
   const links=atlas.links.filter(m=>m.kind==='door'&&m.spaces[0]===group)
   assert(links.length<=1)
   const paths=nav.lowerPaths.filter(path=>{
     const [u,v,z]=path.at(-1)
     return z===k&&u>l&&u<r&&v>a&&v<b
   })
   assert.equal(paths.length,1,id)
   const [path]=paths,[[X,S]]=path,[u,v]=path.at(-2)
   const [U,V]=path.at(-1)
   if(group==='F056'||group==='F058'){
     assert.equal(X,-1.85,id)
     assert(path.some(([u,s])=>Math.abs(u-m.x)<.0001&&s===157.39),id)
   }
   assert(Math.abs(X)===1.85&&[162.6,181.72].includes(S)&&path.every(p=>p[2]===k))
   assert(Math.abs(u-x)<.001&&Math.abs(U-x)<.001&&Math.abs(Math.abs(v-s)-.56)<.001&&(V-s)*(v-s)<0,id)
   const leaves=doors.leaves.filter(o=>o.family==='LowerLeaf'&&o.level===k&&Math.hypot(o.x-x,o.s-s)<.001)
   assert.equal(leaves.length,1,id)
   const [door]=leaves
   assert(!used.has(door))
   used.add(door)
   const approach=path.slice(0,-1),threshold=path.slice(-2)
   const eye={x:u,y:floor(u,-v,k)+1.6,z:v}
   for(const speed of [1,3,6]){
     follow(approach,speed)
     assert(!clear(x,-s,k)&&doors.target(eye,{x:0,z:Math.sign(s-v)},k)===door,id)
     assert(doors.set(door,true,eye),id)
     doors.advance(1,eye)
     follow(threshold,speed)
     follow([...threshold].reverse(),speed)
     assert(doors.set(door,false,eye),id)
     doors.advance(1,eye)
     assert(!clear(x,-s,k),id)
     follow([...approach].reverse(),speed)
   }
   const length=path.slice(1).reduce((sum,[u,v],i)=>sum+Math.hypot(u-path[i][0],v-path[i][1]),0)
   csv.push([group,links[0]?.id||'',id,X,S,+v.toFixed(4),x,s,length.toFixed(3)].join(','))
 }
}finally{useDoorCollision(null)}
assert.equal(used.size,64)
const data=csv.join('\n')+'\n'
if(process.argv.includes('--write93'))writeFileSync('docs/spaces/branches93.csv',data)
assert.equal(data,read('branches93.csv'))
console.log(used.size,'second-class entrances and',used.size*3,'stair-to-room round trips')
