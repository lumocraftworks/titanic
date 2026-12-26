// Verify the actual streamed asset set. A .br file must unpack to its GLB.
import {readFileSync} from 'node:fs'
import {brotliDecompressSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {assets,fine} from './sections.js'
const decks=JSON.parse(readFileSync('dist/form/decks.json'))
const parts=assets.flatMap(n=>decks[n]?Object.keys(decks[n]):[n])
const revision=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()
const published=process.argv[2]==='--published'
const base=published?null:process.argv[2]
const local=n=>readFileSync((published?'dist/pages/explore/':'dist/form/')+n)
const compressed=parts.filter(n=>!(n in fine))
if(base){
 const url=new URL(base)
 const page=await fetch(url,{cache:'no-store'})
 assert.equal(page.status,200)
 const build=(await page.text()).match(/<meta name="build" content="([a-f0-9]+)"/)?.[1]
 assert.equal(build,revision,'Hosted revision')
 const files=[...parts.map(n=>n+'.glb'),...compressed.map(n=>n+'.glb.br')]
 for(let i=0;i<files.length;i+=4)await Promise.all(files.slice(i,i+4).map(async file=>{
   const r=await fetch(new URL(file,url),{method:'HEAD',signal:AbortSignal.timeout(30000)})
   assert.equal(r.status,200,file)
   assert(Number(r.headers.get('content-length'))>12&&!r.headers.get('content-type')?.includes('text/html'),file)
 }))
 console.log('Hosted revision',build,files.length,'asset headers passed')
}else{
 for(const part of parts){
   const f=part+'.glb',data=local(f)
   assert.equal(data.toString('ascii',0,4),'glTF',f)
   assert.equal(data.readUInt32LE(8),data.length,f)
   if(compressed.includes(part))assert(brotliDecompressSync(local(f+'.br')).equals(data),f)
 }
 console.log(parts.length,'GLBs and',compressed.length,'Brotli pairs verified')
}
// Check the exact delivered room packs before Pages uploads them.
if(published)await import('./check-395.mjs')
if(published)await import('./check-399.mjs')
if(published)await import('./check-403.mjs')
if(published)await import('./check-418.mjs')
