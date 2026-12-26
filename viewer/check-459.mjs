import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {forward459} from './codec418.mjs'
import {clear,zone,views,shortcuts} from './walk.js'
import {evidence} from './evidence.js'

const rows=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const coded=new Map(rows('codec418').map(([n,...data])=>[n,data]))
const trial=rows('blocks459')
assert.deepEqual(trial.map(r=>r[0]).sort(),forward459)
for(const [name,before,after,saving] of trial){
 assert.deepEqual(coded.get(name),[before,after,saving])
 assert(+before-Number(after)===+saving&&+saving>0)
}
for(const key of ['GWATCH456','GWATCH457','GWASH458','GWASH458S','WATCH179','GREASE451']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level),key)
 const record=evidence(zone(x,y,level))
 assert(record.links.some(([url])=>url.endsWith('plangdeck.pdf')),key)
 if(key.startsWith('GWASH'))assert(record.links.some(([url])=>url.includes('imarest.org')),key)
}
// The forward and aft parts of the stepped partition have different owners.
assert.match(zone(-.17,18,'g'),/Greasers/)
assert.match(zone(-1.3,16.6,'g'),/Greasers/)
assert.match(zone(-1.3,17.5,'g'),/Leading firemen/)
console.log('Two independent exterior packs and six G Deck viewpoints passed')
