// Verify on the platform doing the export. Blender and Brotli versions can
// change file sizes, so compare against this build's own inspection GLBs.
import {coded418} from './codec418.mjs'
import {verifyShell} from './pack-shell.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {packFixtures} from './pack-fixtures.mjs'
import {brotliCompressSync,constants} from 'node:zlib'
const fixtures=JSON.parse(readFileSync('dist/form/fixtures395.json'))
for(const name of coded418){
 const file=name+'.glb'
 const local=readFileSync('dist/form/'+file)
 const hosted=readFileSync('dist/pages/explore/'+file)
 const input=fixtures[name]?packFixtures(local,fixtures[name]):local
 const views=await verifyShell(input,hosted)
 const before=fixtures[name]?brotliCompressSync(input,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}):readFileSync('dist/form/'+file+'.br')
 const saved=before.length-readFileSync('dist/pages/explore/'+file+'.br').length
 assert(saved>0,name)
 console.log(name,views,'compressed views',saved,'Brotli bytes saved')
}
