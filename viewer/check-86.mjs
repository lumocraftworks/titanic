import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {inspect} from './check-74.mjs'
import {returns} from './check-82.mjs'

const rows=readFileSync('docs/spaces/cabins28.csv','utf8').trim().split('\n').slice(32,54)
assert.deepEqual(rows.map(line=>line.split(',')[0]),Array.from({length:22},(_,i)=>'C-'+(33+i)))
const result=inspect(rows)
assert.equal(result.count,25280)
assert.equal(result.fixtures,84)
assert.equal(result.lights,10)
assert.equal(returns(rows,86),84)
