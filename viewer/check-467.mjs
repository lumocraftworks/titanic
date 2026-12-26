import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {upper467} from './codec418.mjs'
import {clear,zone,views,shortcuts} from './walk.js'
import {evidence} from './evidence.js'

const rows=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const coded=new Map(rows('codec418').map(([n,...data])=>[n,data]))
const trial=rows('blocks467')
assert.deepEqual(trial.map(r=>r[0]).sort(),[...upper467].sort())
for(const [name,before,after,saving] of trial){
 assert.deepEqual(coded.get(name),[before,after,saving])
 assert(+before-Number(after)===+saving&&+saving>0)
}
for(const key of ['FCROSS464','FPORT465','FSTAND466','FCABIN466']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level),key)
 const record=evidence(zone(x,y,level))
 assert(record.links.some(([url])=>url.endsWith('planfdeck.pdf')),key)
 if(key!=='FCROSS464')assert(record.links.some(([url])=>url.includes('11257.pdf#page=22')),key)
}
console.log('Seven independent files and four forward F Deck viewpoints passed')
