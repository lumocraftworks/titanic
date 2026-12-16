import assert from 'node:assert/strict'
import {check,sources} from './evidence.mjs'
const body='A change\n\nEvidence: Measured the doorway.\n'
const url='https://example.org/plans#page=2'
for(const bad of ['', 'docs/study.md','https://','javascript:alert(1)','https://a:b@example.org','https://example.org other'])
 assert.throws(()=>check(body+'Source: '+bad))
assert.throws(()=>check('No evidence\n\nSource: '+url))
assert.throws(()=>check(body+'# Source: '+url))
check(body+'Source: '+url)
assert.deepEqual(sources(body+'Source: '+url+'\nSource: '+url+'a'),[url,url+'a'])
