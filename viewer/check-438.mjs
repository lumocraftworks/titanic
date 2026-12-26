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
const retired=table('retired438')
assert.deepEqual(retired.map(r=>r[0]),[132,133,134,135,136].map(n=>'Room/R36-'+n+'/Enclosed'))
assert(retired.every(([id,,grade,,check])=>grade==='Pass'&&check.startsWith('Study 150')&&
 !table('reviews69').some(r=>r[0]===id)))
const branch=['E043','E099']
for(const [i,key] of branch.entries()){
 const mouth=i?'X1769':'X848',gate=links.get(mouth),s=i?44.55:36.35
 assert.deepEqual(gate.spaces,['E016',key])
 assert.deepEqual(gate.points,[['E',s,7.52,'E']])
 assert.equal(gate.kind,'open edge')
 assert.equal(gate.width,.726)
 assert(clear(7.52,-s,'E'))
 assert.deepEqual(byId.get(key).access,[mouth,...[0,1,2,3].map(n=>'X'+(1770+i*4+n))])
}
const labels=[9,10,16,17,18,19,20,21,11,12,14,15,null]
const keys=labels.map((_,i)=>'E'+(100+i))
assert(!atlas.spaces.some(o=>o.deck==='E'&&o.name==='E-13'))
for(const [i,key] of keys.entries()){
 const room=byId.get(key),gate=links.get('X'+(1770+i))
 const owner=branch[Math.floor(i/4)]??'E016'
 const fit='R36-'+(i<5?132+i:319+i),row=rooms.get(fit)
 assert.equal(room.name,labels[i]?'E-'+labels[i]:'Stewardess')
 assert.equal(row[3],room.name)
 assert.deepEqual(room.box,row.slice(4,8).map(Number))
 assert.match(row[12],/^White Star 004/)
 assert.match(room.grade,/inferred/)
 assert.equal(gate.kind,'door')
 assert.deepEqual(gate.spaces,[owner,key])
 assert.deepEqual(gate.points,[['E',+row[8],+row[9],'E']])
 assert(Math.abs(gate.width-row[10]-.035)<.0001)
 if(i>=8){
  assert.equal(+row[8],[33.30,36.40,39.50,42.60,45.48][i-8])
  assert.equal(gate.width,.725)
 }
 assert.deepEqual(room.access.filter(x=>x!=='X1094'),[gate.id])
 const inside=inRoom(fit,...room.box)
 const paths=nav.lowerPaths.filter(p=>p.at(-1)[2]==='E'&&inside(...p.at(-1)))
 assert.equal(paths.length,1,key)
 if(i<8)assert.deepEqual(paths[0].slice(0,2),[[6.85,i<4?36.35:44.55,'E'],[+row[9],i<4?36.35:44.55,'E']])
}
const service=byId.get('E053')
assert.deepEqual(service.box,[22.1,48,-4.4846,3.65])
assert.deepEqual(service.returnBox,[21.42,22.1,-4.4846,3.32])
assert.deepEqual(service.aftBox,[22.1,30.85,3.65,6.18])
assert.deepEqual(service.thirdBox,[46.1,48,3.65,6.18])
assert.equal(links.get('X290').kind,'proposed')
assert.deepEqual(links.get('X290').points[0],['E',30,4.3])
assert.equal(links.get('X1094').kind,'review')
assert.deepEqual(links.get('X1094').spaces,['E016','E109'])
assert(!clear(6.18,-34.71,'E'))
assert.equal(byId.get('E044').box[0],48.7)
assert.equal(links.get('X849').points[0][1],51.91)
function section(ids,s,left,right){
 const spans=ids.flatMap(id=>{
   const {strip}=byId.get(id)
   const i=strip.findIndex(([u])=>u>s)
   if(i<1)return []
   const [a,l,r]=strip[i-1],[b,L,R]=strip[i],t=(s-a)/(b-a)
   return [[l+(L-l)*t,r+(R-r)*t,id]]
 }).sort(([x],[y])=>x-y)
 assert.equal(spans[0][0],left)
 for(let j=1;j<spans.length;j++)assert(Math.abs(spans[j][0]-spans[j-1][1])<1e-6,String(s))
 assert.equal(spans.at(-1)[1],right)
 return spans.at(-1)[2]
}
const outer=[...branch,...keys.slice(0,8)],inner=['E053',...keys.slice(8)]
for(let i=32225;i<48700;i++)section(outer,(i+.5)/1000,7.52,12.35)
for(let i=22100;i<48000;i++)section(inner,(i+.5)/1000,-4.4846,6.18)
const owners=table('registration424').slice(9,20).map(r=>section([...outer,'E044'],+r[4],7.52,+r[4]<48.70?12.35:13.22))
assert.deepEqual(owners,['E100','E101','E043','E103','E102','E104','E105','E099','E107','E106','E044'])
for(const key of [...branch,...keys])assert.equal(access.get(key),'Main route group',key)
for(const n of [848,1769,...keys.map((_,i)=>1770+i)]){
 const marker=markers.get('X'+n)
 assert.equal(marker[5],'yes',n)
 assert.equal(marker[6],'E')
 assert(+marker[7]<.035,n)
}
console.log('438 · 42,375 strip sections, 11 shell adjacencies, 15 thresholds and 13 room endpoints')
