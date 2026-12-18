import {changeViews} from './change-views.mjs'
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

const viewBody=body+'Source: '+url+'\nView: Cabin | '
const explorer='https://rmstitanic.app/explore/?'
check(viewBody+explorer+'start=D38')
check(viewBody+explorer+'walk=%5B1.8,-215.4,%22C%22,0,-0.18,true%5D&dry=1')
check(viewBody+explorer+'view=Orbit&camera=0,0,180,96,0,0&point=0,0,96')
for(const bad of [url,'javascript:bad',explorer+'start=A&token=secret',explorer+'walk=invalid',
  explorer+'view=Orbit&point=0,0,0',explorer+'start=A&start=B',explorer+'start=A#private'])
 assert.throws(()=>check(viewBody+bad))

assert.deepEqual(changeViews('View: Cabin D-38 | '+explorer+'start=D38\nView: Bow | '+explorer+'view=Bow'),[
 {label:'Cabin D-38',query:'start=D38'},{label:'Bow',query:'view=Bow'}
])
