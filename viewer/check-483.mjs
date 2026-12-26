import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {shared483} from './codec418.mjs'
import {clear,zone,views,shortcuts} from './walk.js'
import {evidence} from './evidence.js'

const rows=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const coded=new Map(rows('codec418').map(([n,...data])=>[n,data]))
const trial=rows('blocks483')
const optional=new Map(rows('fine479').map(([name,...data])=>[name,data]))
assert.deepEqual(trial.map(r=>r[0]).sort(),[...shared483].sort())
assert.deepEqual([...optional.keys()].filter(n=>!n.startsWith('fine-')).sort(),[...shared483].sort())
for(const [name,before,after,saving] of trial){
 assert.deepEqual(coded.get(name),[before,after,saving])
 const [,,original,,encoded,selected,mode]=optional.get(name)
 assert.deepEqual([original,encoded,selected,mode],[before,after,after,'Meshopt'])
 assert(+before-Number(after)===+saving&&+saving>0)
}
for(const key of ['GHATCH480','GSPUR481','BUNK482','GPORT469','GBUNK470','HATCH176','BUNK119']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level),key)
 const record=evidence(zone(x,y,level))
 assert(record.links.some(([url])=>url.endsWith('plangdeck.pdf')),key)
 assert(record.links.some(([url])=>url.endsWith('g_deck_comp.jpg')),key)
}
console.log('21 optional packs, three new and four returning G Deck viewpoints passed')
