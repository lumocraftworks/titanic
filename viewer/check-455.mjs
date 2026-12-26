// The shipped bays must be individually cheaper. Do not count a reuse trial
// as an additional saving on top of a codec result.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cabins455} from './codec418.mjs'
import {views,shortcuts,clear,zone} from './walk.js'
import {evidence} from './evidence.js'

const rows=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const measured=rows('blocks455'),shipped=new Map(rows('codec418').map(([name,...n])=>[name,n]))
assert.equal(measured.length,12)
assert.deepEqual(new Set(measured.map(r=>r[0])),new Set(cabins455))
for(const [file,before,after,saving] of measured){
 assert.deepEqual(shipped.get(file),[before,after,saving])
 assert(+saving>0&&+before-Number(after)===+saving)
}
for(const [key,topic] of [
 ['FWATCH452',/port door/],['FBEDS452',/53 firemen/],['FWATCH453',/53 firemen/],
 ['FWC454',/Proposed firemen/],['FWC454S',/Proposed firemen/]
]){
 const [,x,y,,,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k))
 const record=evidence(zone(x,y,k))
 assert.match(record.items[0][1],topic)
 assert(record.links.some(([url])=>url.endsWith('/planfdeck.pdf')))
}
for(const hand of [-1,1]){
 assert.match(zone(hand*2.8,10.06,'f'),/firemen’s WC/)
 assert.match(zone(hand*2.93,13,'f'),hand<0?/third watch/:/crew annex/)
}
console.log('F watch labels and',measured.length,'independent F Deck pack comparisons passed')
