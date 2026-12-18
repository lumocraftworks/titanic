import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {verifyNormals} from './verify-normals.mjs'

const count=await verifyNormals(readFileSync('dist/form/shell.glb'))
assert(count>1e6)
console.log(count,'signed 16-bit shell normals loaded, unchanged positions and indices')
