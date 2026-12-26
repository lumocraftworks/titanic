// Compare the ranked trial against the exact files selected by the builder.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {shareFixtures} from './pack-fixtures.mjs'

const rows=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const coded=new Map(rows('codec418').map(([name,,bytes])=>[name,+bytes]))
const ranges=JSON.parse(readFileSync('dist/form/fixtures395.json'))
const ranked=rows('delivery511')
assert.deepEqual(ranked.map(r=>r[0]).sort(),Object.keys(ranges).sort())
let previous=Infinity,saved=0
const exceptions=[]
for(const [name,count,plain,shared,delta,choice,actual] of ranked){
 assert.equal(+count,ranges[name].length)
 assert.equal(+delta,plain-shared)
 assert(+delta<=previous,name)
 previous=+delta
 assert.equal(+actual,Math.min(+plain,+shared),name)
 assert.equal(+actual,coded.get(name),name)
 const original=!shareFixtures(name)
 assert.equal(choice,original?'Original':'Shared')
 assert.equal(+actual,original?+plain:+shared)
 if(original)exceptions.push(name)
 saved+=plain-actual
}
assert.deepEqual(exceptions,['room-bridge-392-5'])
console.log('511 ·',ranked.length,'files,',saved,'B saved against independent encoded geometry')
