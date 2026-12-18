// Explicit build step, separate from the streamed ship and its manifest.
import {copyFileSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {gzipSync} from 'node:zlib'
import {groups} from './load323.js'
import {build} from 'esbuild'
import validator from 'gltf-validator'
import {measureAsset,checkRegions} from './stream-budget.mjs'
import {packNormals} from './pack-normals.mjs'
import {packShell} from './pack-shell.mjs'
const from='output/c-deck-323/'
const to=process.argv.includes('--publish')?'dist/pages/research/c-deck-323/':from+'site/'
mkdirSync(to,{recursive:true})
const usage=new Map(),parts={}
for(const part of groups){
 const name=part+'.glb'
 const data=packNormals(readFileSync(from+name))
 const wire=await packShell(data)
 const report=await validator.validateBytes(wire)
 assert.equal(report.issues.numErrors+report.issues.numWarnings,0,JSON.stringify(report.issues))
 // Shared door meshes save bytes. Charge every rendered instance
 // against the same triangle limit as individually exported panels.
 const glb=Buffer.from(wire)
 const meta=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString('utf8'))
 let triangles=0
 for(const {mesh} of meta.nodes){
   if(mesh==null)continue
   for(const primitive of meta.meshes[mesh].primitives){
     assert.equal(primitive.mode??4,4)
     triangles+=meta.accessors[primitive.indices??primitive.attributes.POSITION].count/3
   }
 }
 const values=measureAsset(part,data,Math.max(triangles,report.info.totalTriangleCount),wire)
 console.log(part,values.map(v=>+v.toFixed(3)),wire.length,'wire bytes')
 usage.set(part,values)
 parts[part]=[-10,10]
 writeFileSync(to+name+'.gz',gzipSync(wire))
}
checkRegions({trial323:parts},usage)
copyFileSync(from+'trial.json',to+'trial.json')
copyFileSync('viewer/study323.html',to+'index.html')
await build({entryPoints:['viewer/visit323.js'],bundle:true,format:'esm',minify:true,target:'es2022',outfile:to+'visit.js'})
