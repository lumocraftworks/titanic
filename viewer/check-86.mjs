import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav} from './walk.js'
import {inspect} from './check-74.mjs'
import {returns} from './check-82.mjs'

const rows=readFileSync('docs/spaces/cabins28.csv','utf8').trim().split('\n').slice(32,54)
assert.deepEqual(rows.map(line=>line.split(',')[0]),Array.from({length:22},(_,i)=>'C-'+(33+i)))
const passage=nav.cabinLights.filter(o=>o.room==='Port branch 36')
assert.deepEqual(passage.map(o=>o.s),[53.7])
const result=inspect(rows,passage)
assert.equal(result.count,25355)
assert.equal(result.fixtures,83)
assert.equal(result.lights,10)
assert.equal(returns(rows,86),83)
