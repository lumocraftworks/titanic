// Use the atlas sample nearest the former threshold independently of the
// straight-line collision and physical surface tests in checks 267 and 219.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {clear,views,shortcuts,guidance} from './walk.js'
const read=f=>readFileSync('docs/spaces/'+f,'utf8')
const {spaces,links}=JSON.parse(read('manifest.json'))
const strip=spaces.find(r=>r.id==='A036')
assert.equal(strip.kind,'O')
assert.deepEqual(strip.box,[70,75.4,-5.05,-3.3])
const edge=links.find(r=>r.id==='X1034')
assert.equal(edge.kind,'open edge')
assert.deepEqual([...edge.spaces].sort(),['A008','A036'])
assert.equal(edge.width,5.4)
const [,x,y,,,level]=views[shortcuts.indexOf('PORT295')]
assert.equal(level,'A')
assert(clear(x,y,level)&&!clear(-3.2,y,level))
assert.match(guidance({x,y,level}),/vestibule/)
const graph=JSON.parse(read('paths37.json'))
const root=graph.findIndex(([x,s,k])=>x===0&&s===619&&k==='e')
assert(root>=0)
const visit=new Set([root])
let reach=false
for(const i of visit){
 const [u,s,k,,...next]=graph[i]
 if(k==='A'&&Math.hypot(x-u/10,y+s/10)<.25)reach=true
 for(const j of next)visit.add(j)
}
assert(reach,'E Deck landing to the inside of A036')
assert.match(read('markers35.csv'),/^X1034,1,A,72\.7,-5\.05,yes,A,/m)
assert.match(read('access35.csv'),/^A036,A,Main route group,/m)
const lights=read('windows28.csv').trim().split('\n')
for(const [id,s] of [[794,71.7],[830,74.42]]){
 const v=lights[id].split(',')
 assert.equal(+v[2],s)
 assert.equal(v[9],'retired')
 assert.equal(v[11],'sprint295')
 assert(lights.some(row=>row.startsWith('A,starboard,'+s.toFixed(3)+',5.071,')&&row.includes('shell.Saloon.glass')))
}
console.log('Port promenade joined to the Grand, two port marks retired and both starboard sashes retained')
