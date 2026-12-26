import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {shared475} from './codec418.mjs'
import {clear,zone,views,shortcuts} from './walk.js'
import {evidence} from './evidence.js'

const rows=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const coded=new Map(rows('codec418').map(([n,...data])=>[n,data]))
const owners=new Set(rows('savings414').map(r=>r[0]))
assert(shared475.every(name=>owners.has(name)))
const trial=rows('blocks475')
assert.deepEqual(trial.map(r=>r[0]).sort(),[...shared475].sort())
for(const [name,before,after,saving] of trial){
 assert.deepEqual(coded.get(name),[before,after,saving])
 assert(+before-Number(after)===+saving&&+saving>0)
}
for(const key of ['GCORE472','GPOST473','GBED474']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level),key)
 const record=evidence(zone(x,y,level))
 assert(record.links.some(([url])=>url.endsWith('plangdeck.pdf')),key)
 if(key!=='GPOST473')assert(record.links.some(([url])=>url.includes('11257.pdf#page=22')),key)
}
console.log('Nineteen shared fixture files and three forward G Deck viewpoints passed')
