// Browser parse and feedback check. Run after npm run build -- --static.
// Keep network time separate. Compare the same GLB before and after reuse.
import {packShell} from './pack-shell.mjs'
import {packFixtures} from './pack-fixtures.mjs'
const compare=process.argv.includes('--comparison511')
import {build} from 'esbuild'
import {packNormals} from './pack-normals.mjs'
import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const wardrobe=process.argv.find(v=>v.startsWith('--wardrobe='))?.split('=')[1]
if(wardrobe)assert(['4','5','6','8'].includes(wardrobe))
const pack=wardrobe?'room-bridge-392-'+wardrobe:process.argv.includes('--b-deck')?'bridge-deck-fit-b6':'room-bridge-2'
const records=JSON.parse(readFileSync('dist/form/fixtures395.json'))[pack]
const fixture=records.find(f=>wardrobe?f.variant.startsWith('glass-')&&f.owner.endsWith('.iron'):f.variant==='basin'&&f.owner.endsWith('.chalk'))
const {outputFiles}=await build({bundle:true,write:false,stdin:{resolveDir:process.cwd(),contents:`
 import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
 import {Vector3,Raycaster,DoubleSide} from 'three'
 import {expandFixtures} from './viewer/expand-fixtures.js'
 import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 window.trial=async(buf,row)=>{
   await MeshoptDecoder.ready
   const start=performance.now()
   const {scene}=await loader.parseAsync(buf,'')
   const parsed=performance.now()
   expandFixtures(scene)
   const end=performance.now()
   scene.updateMatrixWorld(true)
   const [x,z,s]=row.origin,[u,v]=row.axis
   const owner=scene.children.find(o=>o.userData.name===row.owner)
   owner.material.side=DoubleSide
   const hits=[]
   for(const r of [.08,.13,.155]){
     const from=new Vector3(x+r*u+.024*v,z+1.16,s+r*v-.024*u)
     const direction=new Vector3(0,-1,0)
     if(row.variant.startsWith('glass-')){
       from.set(x+r*u+.10*v,z+.62,s+r*v-.10*u)
       direction.set(-v,0,u)
     }
     const hit=new Raycaster(from,direction,0,.45).intersectObject(owner)[0]
     hits.push(hit?.faceIndex)
   }
   const bytes=scene.children.reduce((n,o)=>n+[o.geometry.index,...Object.values(o.geometry.attributes)].reduce((t,a)=>t+a.array.byteLength,0),0)
   const result={bytes,ms:end-start,expansion:end-parsed,hits,draws:scene.children.length}
   scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
   return result
 }
`}})
const browser=await chromium.launch()
try{
 const width=process.argv.includes('--compact')?390:1200
 const page=await browser.newPage({viewport:{width,height:800},hasTouch:width===390})
 const sizes={}
 for(const [id,root] of [['original','dist/form'],['shared','dist/pages/explore']]){
   let body=readFileSync((compare?'dist/form':root)+'/'+pack+'.glb')
   if((compare||id==='original')&&pack.includes('-deck-'))body=packNormals(body)
   if(compare)body=await packShell(id==='shared'?packFixtures(body,records):body)
   sizes[id]=body.length
   await page.route('http://localhost/'+id,route=>route.fulfill({body,headers:{'access-control-allow-origin':'*'}}))
 }
 if(!compare)assert(sizes.shared<sizes.original)
 await page.route('http://localhost/',route=>route.fulfill({contentType:'text/html',body:'<title>Fixture test</title>'}))
 await page.goto('http://localhost/')
 await page.addScriptTag({content:outputFiles[0].text})
 const rows=await page.evaluate(async row=>{
   const files=await Promise.all(['original','shared'].map(async id=>(await fetch('/'+id)).arrayBuffer()))
   const samples=[[],[]]
   for(let n=0;n<24;n++)for(const i of [n%2,1-n%2]){
     const result=await window.trial(files[i].slice(0),row)
     if(n>=4)samples[i].push(result)
   }
   return samples
 },fixture)
 const [{hits,draws,bytes}]=rows[0]
 assert(hits.every(f=>f>=fixture.first&&f<fixture.first+fixture.count))
 for(const [i,list] of rows.entries()){
   for(const r of list){
     assert.deepEqual(r.hits,hits)
     assert.equal(r.draws,draws)
     assert.equal(r.bytes,bytes)
   }
   const ms=list.map(r=>r.ms).sort((a,b)=>a-b)
   const expand=list.map(r=>r.expansion).sort((a,b)=>a-b)
   console.log(width,pack,bytes,i?'shared':'original',fixture.room,hits,draws,'owners, median / P95 parse + restore ms',ms[9],ms[18],'median restore ms',expand[9])
 }
}finally{await browser.close()}
