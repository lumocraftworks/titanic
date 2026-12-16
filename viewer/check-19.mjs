import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {clear,floor,nav,q,shortcuts,views,zone} from './walk.js'
const p=q.passenger
assert(Math.abs(p.dining[0]-48-83*.3048)<.0001)
assert(Math.abs(p.dining[1]-p.dining[0]-112*.3048)<.0001)
assert.equal(nav.passenger.length,22)
for(const [level,s,x,width,name,axis] of nav.passenger){
 for(const t of [-1,0,1]){
   const offset=t*(width/2-.35)
   assert(clear(x+(axis==='s'?offset:0),-s+(axis==='x'?offset:0),level),name)
 }
}
assert.equal(nav.cabinLeaves.length,0)
for(const [s,x,face] of nav.cabinLeaves){
 assert(!clear(x,-s,'C'))
 assert(clear(x+face*.65,-s,'C'))
}
assert.equal(views.length,shortcuts.length)
for(let i=1;i<=10;i++){
 const [,x,y,,,level]=views[shortcuts.indexOf('R'+i)]
 assert(clear(x,y,level))
 assert(zone(x,y,level).length>5)
}
// Recover the table centres from chair orientation. Each seat must be
// supported by the correct deck, face its own table and block walking.
const tables=new Map()
let count=0
for(const region of ['bridge','amidships','after']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {nodes}=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 for(const type of ['CaneChair','SaloonChair']){
   const chairs=nodes.filter(o=>o.name.startsWith(type))
   if(!chairs.length)continue
   assert.equal(new Set(chairs.map(o=>o.mesh)).size,1)
   for(const o of chairs){
     const [x,h,s]=o.translation,level=s>130?'B':'d'
     assert(Math.abs(h-floor(x,-s,level))<.002)
     assert(!clear(x,-s,level))
     const theta=2*Math.atan2(o.rotation?.[1]??0,o.rotation?.[3]??1)
     const row=nav.obstacles.find(([l,a,b,u,v])=>l===level&&s>a&&s<b&&x>u&&x<v&&
       Math.abs((b-a)-(v-u))<.001&&b-a>1.5&&b-a<3.0)
     assert(row,o.name)
     const [,a,b,u,v]=row,r=(b-a)/2-.265
     assert(Math.hypot(x-(u+v)/2-r*Math.cos(theta),s-(a+b)/2+r*Math.sin(theta))<.001,o.name)
     tables.set(row,(tables.get(row)??0)+1)
     count++
   }
 }
}
for(const [[,a,b],n] of tables)assert.equal(n,({152:2,188:4,224:6,236:8,290:12})[Math.round(100*(b-a))])
assert.equal(count,92+80+12) // Restaurant, reception and café. DiningSeat checked in check-25.
console.log('22 thresholds plus separate cabin register, 10 viewpoints,',tables.size,'table groups and',count,'seat placements passed')
