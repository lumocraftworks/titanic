// Sidecars use the exact delivered bytes. Compare the two alternatives at
// equal Brotli quality. Keep source geometry untouched in fine-detail packs.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {brotliCompressSync,constants,gzipSync} from 'node:zlib'
import {fine479,shared483,detail487} from './codec418.mjs'
import {fine} from './sections.js'
import {clear,zone,views,shortcuts} from './walk.js'
import {packFixtures} from './pack-fixtures.mjs'
import {packShell,verifyShell} from './pack-shell.mjs'

const read=name=>readFileSync('dist/form/'+name)
const fixtures=JSON.parse(read('fixtures395.json'))
const br=b=>brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
const rows=['file,source_bytes,gzip_before,br_before,encoded_gzip,encoded_br,selected_br,delivery']
const blocks=new Map(readFileSync('docs/spaces/blocks479.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(',')).map(([n,b,a])=>[n,[+b,+a]]))
assert.deepEqual([...blocks.keys()].sort(),[...fine479].sort())
for(const name of Object.keys(fine).sort()){
 const src=read(name+'.glb')
 const base=fixtures[name]?packFixtures(src,fixtures[name]):src
 const test=await packShell(base)
 await verifyShell(base,test)
 const first=br(base),second=br(test)
 if(blocks.has(name))assert.deepEqual(blocks.get(name),[first,second])
 const coded=fine479.includes(name)||shared483.includes(name)||detail487.includes(name)
 rows.push([name,base.length,gzipSync(base).length,first,gzipSync(test).length,second,coded?second:first,coded?'Meshopt':'GLB'].join(','))
}
const file='docs/spaces/fine479.csv',csv=rows.join('\n')+'\n'
if(process.argv.includes('--write479'))writeFileSync(file,csv)
else assert.equal(readFileSync(file,'utf8'),csv)
for(const key of ['GCAB476','GPORT477','GCLEAR478']){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,level),key)
 assert.match(zone(x,y,level),/^G Deck/)
}
console.log(rows.length-1,'optional files and three G Deck starts checked')
