// Verify on the platform doing the export. Blender and Brotli versions can
// change file sizes, so compare against this build's own inspection GLBs.
import {coded418} from './codec418.mjs'
import {verifyShell} from './pack-shell.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
for(const name of coded418){
 const file=name+'.glb'
 const local=readFileSync('dist/form/'+file)
 const hosted=readFileSync('dist/pages/explore/'+file)
 const views=await verifyShell(local,hosted)
 const saved=readFileSync('dist/form/'+file+'.br').length-readFileSync('dist/pages/explore/'+file+'.br').length
 assert(saved>0,name)
 console.log(name,views,'compressed views',saved,'Brotli bytes saved')
}
