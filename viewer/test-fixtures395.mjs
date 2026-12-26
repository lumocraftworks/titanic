// Browser parse and feedback check. Run after npm run build -- --static.
// Keep network time separate. Compare the same GLB before and after reuse.
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const pack=process.argv.includes('--b-deck')?'bridge-deck-fit-b6':'room-bridge-2'
const fixture=JSON.parse(readFileSync('dist/form/fixtures395.json'))[pack].find(f=>f.variant==='basin'&&f.owner.endsWith('.chalk'))
const {outputFiles}=await build({bundle:true,write:false,stdin:{resolveDir:process.cwd(),contents:`
 import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
 import {Vector3,Raycaster,DoubleSide} from 'three'
 import {expandFixtures} from './viewer/expand-fixtures.js'
 const loader=new GLTFLoader()
 window.trial=async(buf,row)=>{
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
     const hit=new Raycaster(from,new Vector3(0,-1,0),0,.45).intersectObject(owner)[0]
     hits.push(hit?.faceIndex)
   }
   const result={ms:end-start,expansion:end-parsed,hits,draws:scene.children.length}
   scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
   return result
 }
`}})
const browser=await chromium.launch()
try{
 const page=await browser.newPage()
 const sizes={}
 for(const [id,root] of [['original','dist/form'],['shared','dist/pages/explore']]){
   const body=readFileSync(root+'/'+pack+'.glb')
   sizes[id]=body.length
   await page.route('http://localhost/'+id,route=>route.fulfill({body,headers:{'access-control-allow-origin':'*'}}))
 }
 assert(sizes.shared<sizes.original)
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
 const [{hits,draws}]=rows[0]
 assert(hits.every(f=>f>=fixture.first&&f<fixture.first+fixture.count))
 for(const [i,list] of rows.entries()){
   for(const r of list){
     assert.deepEqual(r.hits,hits)
     assert.equal(r.draws,draws)
   }
   const ms=list.map(r=>r.ms).sort((a,b)=>a-b)
   const expand=list.map(r=>r.expansion).sort((a,b)=>a-b)
   console.log(i?'shared':'original',fixture.room,hits,draws,'owners, median / P95 parse + restore ms',ms[9],ms[18],'median restore ms',expand[9])
 }
}finally{await browser.close()}
