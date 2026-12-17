import {windows233} from './windows233.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const index=windows233(rows)
const groups=[...new Set(index.values())]
const counts=Object.groupBy(groups,g=>g.status)
console.log(rows.length,groups.length,Object.fromEntries(Object.entries(counts).map(([k,g])=>[k,g.length])))
assert.equal(counts['Partition conflict'].length,10)
assert.equal(counts['Frame alignment tested'].length,22)
assert.equal(counts['Hull cut pending'].length,853)
assert.equal(counts['Service backing'].length,4)
assert.equal(counts['Screened through port'].length,187)
const out=['primary_light,band,side,station_m,mesh,review,member_lights,related_lights']
for(const {id,members,status,links} of groups){
 const [band,side,s,,,,,,mesh]=rows[id-1]
 out.push([id,band,side,s,mesh,status,members.join(' '),links.join(' ')].join(','))
}
const file='docs/spaces/windows233.csv',body=out.join('\n')+'\n'
if(process.argv.includes('--write'))writeFileSync(file,body)
else assert.equal(readFileSync(file,'utf8'),body)
