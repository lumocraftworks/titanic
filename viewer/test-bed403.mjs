// Headless CPU and feedback probe. Compare two delivery paths in memory.
// Load local ES modules directly, with no network or website rebuild.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {chromium} from 'playwright'
import {packFixtures} from './pack-fixtures.mjs'
import {packNormals} from './pack-normals.mjs'

const files=JSON.parse(readFileSync('dist/form/fixtures395.json'))
const browser=await chromium.launch()
try{
 const page=await browser.newPage()
 const host='http://localhost/'
 const modules=['build/three.module.js','build/three.core.js','examples/jsm/loaders/GLTFLoader.js',
   'examples/jsm/utils/BufferGeometryUtils.js','examples/jsm/utils/SkeletonUtils.js'].map(name=>'node_modules/three/'+name)
 for(const path of [...modules,'viewer/expand-fixtures.js']){
   await page.route(host+path,r=>r.fulfill({path,contentType:'text/javascript'}))
 }
 await page.route(host,r=>r.fulfill({contentType:'text/html',body:
   '<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>'}))
 await page.goto(host)
 for(const pack of ['bridge-deck-fit-b10','room-bridge-1','room-bridge-2','room-amidships-6']){
   const rows=files[pack]
   const row=rows.find(r=>r.variant.startsWith('frame-')&&rows.filter(o=>o.variant===r.variant).length>1)
   assert(row,pack)
   const source=readFileSync('dist/form/'+pack+'.glb')
   const data=pack.startsWith('room-')?source:packNormals(source)
   const baseline=packFixtures(data,rows.filter(r=>!r.variant.startsWith('frame-')))
   const wire=packFixtures(data,rows)
   for(const [i,body] of [baseline,wire].entries()){
     await page.route(host+pack+i,r=>r.fulfill({body}))
   }
   const samples=await page.evaluate(async({row,pack})=>{
     const {GLTFLoader}=await import('/node_modules/three/examples/jsm/loaders/GLTFLoader.js')
     const {Vector3,Raycaster,DoubleSide}=await import('three')
     const {expandFixtures}=await import('/viewer/expand-fixtures.js')
     const loader=new GLTFLoader()
     const files=await Promise.all([0,1].map(i=>fetch('/'+pack+i).then(r=>r.arrayBuffer())))
     const samples=[[],[]]
     for(let j=0;j<24;j++)for(const i of [j%2,1-j%2]){
       const copy=files[i].slice(0)
       const start=performance.now()
       const {scene}=await loader.parseAsync(copy,'')
       const loaded=performance.now()
       expandFixtures(scene)
       const end=performance.now()
       scene.updateMatrixWorld(true)
       const obj=scene.children.find(o=>o.userData.name===row.owner)
       obj.material.side=DoubleSide
       const [x,y,s]=row.origin,[u,v]=row.axis
       const hits=[-.163,.025,.177].map(r=>{
         const point=new Vector3(x+u*.51+v*r,y+.738,s+v*.51-u*r)
         return new Raycaster(point,new Vector3(u,0,v),0,.58).intersectObject(obj,false)[0]?.faceIndex
       })
       if(j>=4)samples[i].push({hits,ms:end-start,restore:end-loaded,count:scene.children.length})
       scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
     }
     return samples
   },{row,pack})
   const {hits,count}=samples[0][0]
   assert(hits.every(f=>f>=row.first&&f<row.first+row.count),row.room)
   for(const [i,list] of samples.entries()){
     for(const r of list){
       assert.deepEqual(r.hits,hits)
       assert.equal(r.count,count)
     }
     const ms=list.map(r=>r.ms).sort((a,b)=>a-b)
     const restore=list.map(r=>r.restore).sort((a,b)=>a-b)
     console.log(pack,row.room,i?'shared':'baseline',hits,'owners',count,'parse + restore median / p95 ms',
       ((ms[9]+ms[10])/2).toFixed(2),ms[18].toFixed(2),'median restore',((restore[9]+restore[10])/2).toFixed(2))
   }
 }
}finally{await browser.close()}
