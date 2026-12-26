// Match the numbered cabins, the open branches and the old reservation history.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear} from './walk.js'
import {inRoom} from './returns427.mjs'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const byId=new Map(atlas.spaces.map(o=>[o.id,o]))
const links=new Map(atlas.links.map(g=>[g.id,g]))
const table=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const markers=new Map(table('markers35').map(row=>[row[0],row]))
const access=new Map(table('access35').map(row=>[row[0],row[2]]))
const rooms=new Map(table('rooms36').map(row=>[row[0],row]))
const retired=table('retired427')
assert.deepEqual(retired.map(r=>r[0]),[128,129,130,131].map(n=>'Room/R36-'+n+'/Enclosed'))
assert(retired.every(([id,,grade,,check])=>grade==='Pass'&&check.startsWith('Study 150')&&
 !table('reviews69').some(r=>r[0]===id)))
assert.equal(links.get('X1068').kind,'review')
assert.equal(links.get('X848').points[0][1],36.35)
assert.deepEqual(byId.get('E043').box,[35.95,36.75,7.52,12.35])
const keys=['E090','E042','E043','E100','E101']
for(const [branch,mouth,s,first] of [['E090','X1752',19.9,1],['E042','X1757',28.1,5]]){
 const hall=byId.get(branch),edge=links.get(mouth)
 assert.equal(hall.kind,'R')
 assert.equal(edge.kind,'open edge')
 assert.deepEqual(edge.spaces,['E016',branch])
 assert.deepEqual(edge.points,[['E',s,7.52,'E']])
 assert.equal(edge.width,.726)
 assert.equal(hall.access.length,5)
 assert(clear(7.52,-s,'E'))
 for(let n=first;n<first+4;n++){
  const id='E09'+n,room=byId.get(id),label='E-'+n
  keys.push(id)
  const fit='R36-'+(n+(n<5?319:123)),row=rooms.get(fit)
  assert.equal(row[3],label)
  assert.equal(room.name,label)
  assert.deepEqual(room.box,row.slice(4,8).map(Number))
  assert.match(row[12],/^White Star 004/)
  const gate=links.get('X'+(n+(n<5?1752:1758)))
  assert.deepEqual(gate.spaces,[branch,id])
  assert(hall.access.includes(gate.id))
  assert.equal(gate.kind,'door')
  for(const key of [branch,id])assert.equal(access.get(key),'Main route group')
  for(const door of [mouth,gate.id]){
   const marker=markers.get(door)
   assert.equal(marker[5],'yes',door)
   assert.equal(marker[6],'E')
   assert(+marker[7]<.035,door)
  }
  assert.deepEqual(gate.points,[['E',+row[8],+row[9],'E']])
  assert(Math.abs(gate.width-row[10]-.035)<.0001)
  assert.deepEqual(room.access.filter(x=>x!=='X1068'),[gate.id])
  const inside=inRoom(fit,...room.box)
  const paths=nav.lowerPaths.filter(p=>p.at(-1)[2]==='E'&&inside(...p.at(-1)))
  assert.equal(paths.length,1,id)
  assert.deepEqual(paths[0].slice(0,2),[[6.85,s,'E'],[+row[9],s,'E']])
 }
}
// Each slice of the surveyed band must cover the alley-to-lining distance
// once, even where a diagonal gives way to a transverse partition.
function intervals(s){
 return keys.flatMap(id=>{
  const {strip}=byId.get(id)
  const i=strip.findIndex(([u])=>u>s)
  if(i<1)return []
  const [a,l,r]=strip[i-1],[b,L,R]=strip[i],t=(s-a)/(b-a)
  return [[l+(L-l)*t,r+(R-r)*t,id]]
 }).sort(([x],[y])=>x-y)
}
let samples=0
for(let i=1577;i<=3222;i++){
 const s=i/100+.002
 const rows=intervals(s)
 assert.equal(rows[0][0],7.52)
 for(let j=1;j<rows.length;j++)assert(Math.abs(rows[j][0]-rows[j-1][1])<1e-6,String(s))
 assert.equal(rows.at(-1)[1],s<20.30?11.68:s<24?12.057:12.35)
 samples++
}
const marks=table('registration424').slice(0,10).map(r=>+r[4])
const owners=[16.25,...marks].map(s=>intervals(s).at(-1)[2])
assert.deepEqual(owners,['E092','E092','E090','E094','E093','E095','E096','E042','E098','E097','E100'])
for(const x of [8.40,9.62,10.5,11.60])assert(!clear(x,-24,'E'))
console.log(samples,'continuous atlas sections, 11 shell adjacencies, eight room endpoints and two open mouths')
