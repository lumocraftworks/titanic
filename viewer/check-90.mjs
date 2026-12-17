import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inspect} from './check-74.mjs'
import {returns} from './check-82.mjs'

const rows=readFileSync('docs/spaces/cabins28.csv','utf8').trim().split('\n').slice(54,72)
assert.deepEqual(rows.map(line=>line.split(',')[0]),Array.from({length:18},(_,i)=>'C-'+(55+i)))
assert.equal(rows.reduce((n,line)=>n+line.split(',')[5].split(' ').length,0),42)
assert.deepEqual(inspect(rows),{lights:37,fixtures:109,count:23319})
const cabin=readFileSync('docs/spaces/cabins28.csv','utf8').split('\n').find(row=>row.startsWith('C-41,'))
assert.equal(returns([cabin,...rows],90),113)
