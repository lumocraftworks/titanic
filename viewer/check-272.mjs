// Use the same component tolerances as the shell, including the raw Blender
// comparison when run before building the static site.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {verifyNormals} from './verify-normals.mjs'
import {packNormals} from './pack-normals.mjs'

const decks=JSON.parse(readFileSync('dist/form/decks.json'))
const parts=Object.values(decks).flatMap(Object.keys)
let total=0,bytes=0
for(const part of parts){
 const file=readFileSync('dist/form/'+part+'.glb')
 const packed=packNormals(file)
 total+=await verifyNormals(file)
 bytes+=file.length-packed.length
 assert(packed===file||packed.length<file.length,part)
}
assert(total>0&&parts.length>0)
console.log(parts.length,'deck files,',total,'signed normalized vectors checked,',bytes,'additional bytes saved from input')

// At 45 degrees a rounded input just above unit length must saturate,
// never wrap around to the opposite direction while a door is moving.
import {doorSystem} from './doors.js'
import {BufferGeometry,Float32BufferAttribute,Int16BufferAttribute,Group,MeshBasicMaterial} from 'three'
const sample=JSON.parse(readFileSync('dist/form/routes.json')).leaves.find(d=>d.family==='A.Door')
const system=doorSystem([sample])
const panel=new BufferGeometry(),group=new Group()
panel.setAttribute('position',new Float32BufferAttribute([sample.x,sample.z,sample.s,sample.x+.01,sample.z,sample.s,sample.x,sample.z+.01,sample.s],3))
panel.setAttribute('normal',new Int16BufferAttribute(Array(3).fill([23176,0,23176]).flat(),3,true))
assert(system.bind(group,'shell.A.Door.deck',panel,new MeshBasicMaterial()))
system.leaves[0].angle=Math.PI/4
system.sync(group)
assert.equal(panel.attributes.normal.getX(0),1)
assert.equal(panel.attributes.normal.getZ(0),0)
