import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {targets} from './trial495.mjs'
const read=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(','))
const baseline=new Map(read('codec418').map(r=>[r[0],+r[2]]))
const totals=new Map(),pairs=new Set()
for(const [family,file,...fields] of read('whole495')){
 const [matches,side,original,records,columns,saved]=fields.map(Number)
 assert(!pairs.has(family+'/'+file))
 pairs.add(family+'/'+file)
 assert(matches>0&&side>8+56*matches&&(file==='shell'?original>0:original===baseline.get(file)),file)
 assert(records>0&&columns>0&&saved===original-columns)
 totals.set(family,(totals.get(family)||0)+saved)
}
assert.deepEqual(new Set(totals.keys()),targets)
assert(totals.get('Cabin')<0&&totals.get('Furnace92')>0)
console.log(pairs.size,'reversible whole-file trials',Object.fromEntries(totals))
