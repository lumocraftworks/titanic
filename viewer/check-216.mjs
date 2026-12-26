import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {approaches216} from './routes216.js'
import {move,clear} from './walk.js'
const rows=readFileSync('docs/spaces/markers35.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(','))
let walks=0
for(const [id,k,u,t,x,s] of approaches216){
 const row=rows.find(([name])=>name===id)
 assert(row&&row[5]==='yes'&&row[6]===k&&Math.hypot(+row[3]-s,+row[4]-x)<.001,id)
 for(const speed of [1,3,6]){
   const p={x:u,y:-t,level:k}
   for(const [a,b] of [[x,s],[u,t]]){
     const dx=a-p.x,dy=-b-p.y,n=Math.ceil(Math.hypot(dx,dy)/(.025*speed))
     for(let i=0;i<n;i++)move(p,dx/n,dy/n)
     assert(p.level===k&&Math.hypot(p.x-a,p.y+b)<.001,id)
     walks++
   }
 }
}
// A clear approach does not authorize stepping into the stationary lift.
assert(!clear(.8477,-161.6,'k'))
console.log(walks,'approach legs at three speeds and fixed lift barrier checked')
const read=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1)
const audit=read('approaches216')
const keys=new Set(audit.map(l=>l.split(',').slice(0,2).join('/')))
assert.equal(audit.length,191)
assert.equal(keys.size,audit.length)
const estimated=new Set(read('openings53').filter(l=>l.includes(',Estimated access reservation,')).map(l=>l.split(',')[0]))
const fitted=audit.filter(l=>l.endsWith('Operable compartment door · study 409'))
assert.deepEqual(fitted.map(row=>row.split(',')[0]),['X827'])
assert(read('openings53').some(l=>l.startsWith('X827,Moving assembly,')&&l.includes(',E010 E089,')))
const seamen=audit.find(l=>l.startsWith('X824,'))
assert(seamen.endsWith('Operable seamen’s door · study 460'))
assert(read('openings53').some(l=>l.startsWith('X824,Moving assembly,')&&l.includes(',E006 E005,')))
for(const prefix of ['X825,open edge,','X826,review,']){
 assert(read('access').some(l=>l.startsWith(prefix)))
 assert(audit.some(l=>l.startsWith(prefix.replace(',',',1,E,'))))
}
const forward=audit.find(l=>l.startsWith('X872,'))
assert(forward.endsWith('Operable forward cabin door · study 464'))
assert(read('openings53').some(l=>l.startsWith('X872,Moving assembly,')&&l.includes(',F005 F003,')))
for(const n of [1109,1110])assert(audit.some(l=>l.startsWith('X'+n+',1,F,open edge,')&&l.endsWith('Tested cross passage · study 464')))
const proposed=audit.filter(l=>l.split(',')[3]==='door'&&!fitted.includes(l)&&l!==seamen&&l!==forward)
assert.equal(proposed.length,18)
assert(audit.some(l=>l.startsWith("X1068,1,E,review,")&&l.endsWith("Closed wall · study 413")))
assert(read("access").some(l=>l.startsWith("X1068,review,")))
const strip=audit.find(l=>l.startsWith('X1075,'))
assert(strip.includes(',review,')&&strip.endsWith('Closed pending evidence · study 305'))
assert(!estimated.has('X1075'))
assert(read('access').some(l=>l.startsWith('X1075,review,')))
assert.deepEqual(audit.filter(l=>l.includes(',open edge,')&&l.endsWith('Open side aisle · study 287')).map(l=>l.split(',')[0]),['X880','X881','X882','X883'])
for(const l of proposed)assert(estimated.has(l.split(',')[0]),l)
assert.deepEqual(audit.filter(l=>l.endsWith(',Approach only')).map(l=>l.split(',')[0]).sort(),approaches216.map(r=>r[0]).sort())
