// Paired study with a warm shell decoder. Use the same loader and browser
// for both paths. No network latency, rendering or GPU allocations here.
import {chromium} from 'playwright'
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {coded418,hold447,cabins455,forward459,stern463,upper467,regional471,shared475,fine479,shared483,detail487} from './codec418.mjs'
import {verifyShell,packShell} from './pack-shell.mjs'
import {packNormals} from './pack-normals.mjs'
import {packFixtures} from './pack-fixtures.mjs'
const fixtures=JSON.parse(readFileSync('dist/form/fixtures395.json'))
const stern=process.argv.includes('--stern-trial')
const whole=process.argv.includes('--whole487')
const trial=whole||stern||process.argv.includes('--trial447'),hold=trial||process.argv.includes('--hold')
const cabins=process.argv.includes('--cabins455')
const fore=process.argv.includes('--forward459')
const split=process.argv.includes('--stern463')
const upper=process.argv.includes('--upper467')
const regional=process.argv.includes('--regional471')
const shared=process.argv.includes('--shared475')
const fine=process.argv.includes('--fine479')
const rooms=process.argv.includes('--rooms483')
const detail=process.argv.includes('--detail487')
const selected=whole?['fine-bridge','fine-after']:detail?detail487:rooms?shared483:fine?fine479:shared?shared475:regional?regional471:upper?upper467:split?stern463:stern?['stern']:fore?forward459:cabins?cabins455:hold?hold447:coded418
const extended=detail||rooms||hold||cabins||fore||split||upper||regional||shared||fine,warm=extended?4:1,runs=extended?20:5
const sources=new Map()
for(const name of selected){
 const path=name+'.glb'
 const src=readFileSync('dist/form/'+path),normal=whole||stern||forward459.includes(name)||fine479.includes(name)||shared483.includes(name)||detail487.includes(name)?src:packNormals(src)
 const raw=fixtures[name]?packFixtures(normal,fixtures[name]):normal
 const packed=trial?await packShell(raw):readFileSync('dist/pages/explore/'+path)
 await verifyShell(raw,packed)
 if(stern){
   const {brotliCompressSync,constants}=await import('node:zlib')
   const size=b=>brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
   console.log('Stern trial only',size(raw),size(packed))
 }
 sources.set('/'+name+'-0',raw)
 sources.set('/'+name+'-1',packed)
}
const script=(await build({stdin:{resolveDir:process.cwd(),contents:`
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {expandFixtures} from './viewer/expand-fixtures.js'
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
window.probe=async path=>{
 await MeshoptDecoder.ready
 const data=await (await fetch(path)).arrayBuffer()
 const start=performance.now()
 const model=(await loader.parseAsync(data,'')).scene
 expandFixtures(model)
 model.updateMatrixWorld(true)
 const ms=performance.now()-start
 const buffers=new Set(),nodes=[]
 model.traverse(o=>{
   if(!o.isMesh)return
   const g=o.geometry
   nodes.push([o.name,o.material.name,g.index.count])
   for(const a of [g.index,...Object.values(g.attributes)])buffers.add((a.data||a).array.buffer)
 })
 return {ms,bytes:[...buffers].reduce((n,b)=>n+b.byteLength,0),nodes}
}
`},bundle:true,write:false})).outputFiles[0].text
const browser=await chromium.launch()
try{
 for(const width of [1200,390]){
  const page=await browser.newPage({viewport:{width,height:780},hasTouch:width===390,isMobile:width===390})
  await page.route('**/*',r=>{
   const path=new URL(r.request().url()).pathname
   return path==='/'?r.fulfill({contentType:'text/html',body:'<!doctype html><title>Decode test</title>'}):
      r.fulfill({contentType:'application/octet-stream',body:sources.get(path)})
  })
  await page.goto('https://study.invalid/')
  await page.addScriptTag({content:script})
  for(const name of selected){
   const times=[[],[]]
   let before
   for(let i=0;i<warm+runs;i++)for(const mode of i%2?[1,0]:[0,1]){
    const {ms,...mesh}=await page.evaluate(p=>window.probe(p),'/'+name+'-'+mode)
    before??=mesh
    assert.deepEqual(mesh,before,name)
    if(i>=warm)times[mode].push(ms)
   }
   const median=times.map(t=>t.sort((a,b)=>a-b)[Math.floor((runs-1)/2)].toFixed(1))
   if(extended)console.log('P95 ms',width,name,...times.map(t=>t[Math.ceil(.95*runs)-1].toFixed(1)))
   console.log(width,name,before.nodes.length,before.bytes,...median)
  }
  await page.close()
 }
}finally{await browser.close()}
