import {windows233} from './windows233.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const index=windows233(rows)
const groups=[...new Set(index.values())]
const counts=Object.groupBy(groups,g=>g.status)
console.log(rows.length,groups.length,Object.fromEntries(Object.entries(counts).map(([k,g])=>[k,g.length])))
assert.equal(counts['Partition conflict']?.length??0,0)
assert.equal(counts['Frame alignment tested'].length,20)
assert.equal(counts['Recessed through port'].length,530)
assert.equal(counts['Lining opened'].length,245)
assert.equal(counts['Lining conflict'].length,4)
assert.equal(counts['Upper plate opened'].length,65)
assert.equal(counts['Load line'].length,2)
assert.equal(counts['Unidentified hull mark'].length,1)
assert.equal(counts['Stern port opened'].length,6)
assert.equal(counts['Retired frame'].length,22)
assert.equal(counts['Screened through port'].length,187)
// Count cabin reveals once, separately from the general profile register.
const ports=groups.filter(g=>['shell.Lights.glass','shell.CabinReveal.pane'].includes(rows[g.id-1][8]))
assert.equal(ports.length,1207)
const open=new Set(['Through opening tested','Screened through port','Recessed through port','Lining opened','Upper plate opened','Stern port opened'])
assert.equal(ports.filter(g=>open.has(g.status)).length,1203)
const out=['primary_light,band,side,station_m,mesh,review,member_lights,related_lights']
for(const {id,members,status,links} of groups){
 const [band,side,s,,,,,,mesh]=rows[id-1]
 out.push([id,band,side,s,mesh,status,members.join(' '),links.join(' ')].join(','))
}
const file='docs/spaces/windows233.csv',body=out.join('\n')+'\n'
if(process.argv.includes('--write'))writeFileSync(file,body)
else assert.equal(readFileSync(file,'utf8'),body)
