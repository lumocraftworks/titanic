import assert from 'node:assert/strict'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {check} from './check-dhatch.mjs'
check(1,'HATCH366','DHatch607',2.5146,.5588,.3048)
assert.equal(atlas.links.find(r=>r.id==='X332').kind,'proposed')
assert.deepEqual(atlas.spaces.find(r=>r.id==='Orlop003').access,['X122','X128'])
