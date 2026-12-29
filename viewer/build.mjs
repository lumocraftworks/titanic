import {coded418} from './codec418.mjs'
import {deliveryFixtures} from './pack-fixtures.mjs'
import {packShell} from './pack-shell.mjs'
import {packNormals} from './pack-normals.mjs'
import {inventory} from './inventory65.mjs'
import {forwardCode,forwardOutline} from './walk.js'
import {execFileSync} from 'node:child_process'
import {build} from 'esbuild'
import fs from 'node:fs'
import {brotliCompressSync,constants} from 'node:zlib'
import validator from 'gltf-validator'
import {measureAsset,checkRegions} from './stream-budget.mjs'
import {assets} from './sections.js'
const read=f=>fs.readFileSync(f,'utf8')
const staticSite=process.argv.includes('--static')
const decks=staticSite?JSON.parse(read('dist/form/decks.json')):{}
const pieces=Object.values(decks).flatMap(Object.keys)
const files=[...assets.filter(name=>!decks[name]),...pieces]
// Blender records exact face spans. Keep inspection GLBs and all
// triangle and decoded-size accounting independent of wire reuse.
const fixtureRanges=staticSite?JSON.parse(read('dist/form/fixtures395.json')):{}
for(const name of Object.keys(fixtureRanges)){
 if(!files.includes(name)||!(name.startsWith('room-')||/^(bridge|amidships)-deck-fit-b\d+$/.test(name)||name==='after-deck-upper'))throw Error('Unexpected fixture pack '+name)
}
const measurements=new Map()
const targetDir='dist/pages/explore/'
if(staticSite)fs.mkdirSync(targetDir,{recursive:true})
const brotli=(data,quality=7)=>brotliCompressSync(data,{params:{[constants.BROTLI_PARAM_QUALITY]:quality}})
for(const name of files){
 let data=fs.readFileSync('dist/form/'+name+'.glb')
 const packed=staticSite&&(name==='shell'||pieces.includes(name))
 if(packed)data=packNormals(data)
 const report=await validator.validateBytes(data)
 if(report.issues.numErrors||report.issues.numWarnings)throw Error(JSON.stringify(report.issues))
 console.log(name,data.length,'bytes',report.info.totalTriangleCount,'triangles')
 if(!staticSite)continue
 // Preserve the inspection GLB for direct accessor and mesh tests. Charge
 // the full decoded file and original triangle count against their limits.
 const shared=deliveryFixtures(name,data,fixtureRanges[name])
 const wire=name==='shell'||coded418.has(name)?await packShell(shared):shared
 if(wire!==data){
   const encoded=await validator.validateBytes(wire)
   if(encoded.issues.numErrors||encoded.issues.numWarnings)throw Error(JSON.stringify(encoded.issues))
   console.log(name,wire.length,'bytes in delivery GLB')
 }
 measurements.set(name,measureAsset(name,data,report.info.totalTriangleCount,wire))
 const file=name+'.glb'
 fs.writeFileSync(targetDir+file,wire)
 {
   if(packed)fs.writeFileSync('dist/form/'+file,data)
   // Spend extra build time once for the file fetched by every visitor.
   const compressed=brotli(wire,name==='shell'?11:7)
   fs.writeFileSync(targetDir+file+'.br',compressed)
   fs.writeFileSync('dist/form/'+file+'.br',wire===data?compressed:brotli(data))
   console.log(name,compressed.length,'bytes (Brotli)')
 }
}
if(staticSite)checkRegions(decks,measurements)
const atlas=JSON.parse(read('docs/spaces/manifest.json'))
// Comments use the same stepped rooms as atlas-route.js. Keep a
// separate rectangle for each return so the shared corner stays clear.
const rooms=atlas.spaces.filter(r=>r.kind!=='V').flatMap(({id,deck,name,box,returnBox,aftBox,thirdBox})=>
 [box,returnBox,aftBox,thirdBox].filter(Boolean).map(bounds=>[id,deck,name,...bounds]))
const nav=JSON.parse(read('dist/form/routes.json'))
const moving=nav.leaves.filter(d=>d.family==='LowerLeaf'&&!d.secondary&&!d.gate519&&!d.gate565&&!d.label.endsWith('Service division')&&d.label!=='G Deck · Baggage service')
if(moving.length!==nav.lowerRooms.length)throw Error('Room and entrance counts disagree')
atlas.fitted=nav.lowerRooms.map(([k,a,b,l,r,label],i)=>{
 const door=moving[i]
 if(door.level!==k||door.label!==label)throw Error('Stale room schedule at '+i)
 return {id:'R36-'+String(i+1).padStart(3,'0'),deck:k==='ER'?'Hold':label[0],name:label.split(' · ').at(-1),box:[a,b,l,r],door:[door.s,door.x]}
})
for(const [name,...box] of [...nav.forwardCabins,...nav.midRooms]){
 const door=nav.leaves.find(d=>['ForwardLeaf','MidLeaf'].includes(d.family)&&d.label===name)
 atlas.fitted.push({id:forwardCode(name),deck:'B',name,box,outline:forwardOutline([name,...box]),door:[door.s,door.x]})
}
for(const [name,...box] of nav.house289.rooms){
 const door=nav.leaves.find(d=>d.study===289&&d.label===name)
 atlas.fitted.push({id:name,deck:'A',name,box,door:[door.s,door.x]})
}
let revision='local'
try{revision=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()}catch{}
const result=await build({define:{__INVENTORY__:JSON.stringify(await inventory(atlas)),__LOCAL_NOTES__:String(!staticSite),__DECKS__:JSON.stringify(decks),__ROOMS__:JSON.stringify(rooms),__BUILD__:JSON.stringify(revision)},entryPoints:['viewer/main.js'],bundle:true,write:false,minify:true,target:'es2022'})
let template=read('viewer/index.html')
 .replace('<title>', '<meta name="build" content="'+revision+'">\n<title>')
 .replace('/*mobile*/',()=>read('viewer/mobile.css'))
if(staticSite){
 template=template.replace(/<!--local-->[\s\S]*?<!--\/local-->/g,'')
   .replace(/\/\*local\*\/[\s\S]*?\/\*\/local\*\//g,'')
}
const page=(staticSite?template.replace('<html lang="en">','<html lang="en" data-static>'):template)
 .replace('/*bundle*/',()=>result.outputFiles[0].text.replaceAll('</script','<\\/script'))+'\n<!--\n'+read('node_modules/three/LICENSE')+'\n'+read('node_modules/meshoptimizer/LICENSE.md')+'\n-->'
if(staticSite&&/id="(?:comment|observation)"|observationText|saveComment|Notebook|titanic\.notes/.test(page)){
 throw Error('Local notebook leaked into the hosted explorer')
}
fs.writeFileSync('dist/form/index.html',page)
if(!staticSite){
 // One script per asset keeps both Node and the offline browser below
 // their single-string limits. Publish only after all writes succeed.
 const offline=page.replace('../research/','https://rmstitanic.app/research/')
 const at=offline.indexOf('<script>')
 if(at<0)throw Error('Missing viewer entry point')
 const target='dist/form/Exterior.html',tmp=target+'.'+process.pid+'.tmp'
 const fd=fs.openSync(tmp,'w')
 try{
   fs.writeFileSync(fd,offline.slice(0,at)+'<script>window.bundled={}</script>')
   for(const name of files){
     const data=fs.readFileSync('dist/form/'+name+'.glb').toString('base64')
     fs.writeFileSync(fd,'<script>window.bundled['+JSON.stringify(name)+']="'+data+'"</script>')
   }
   fs.writeFileSync(fd,offline.slice(at))
 }finally{fs.closeSync(fd)}
 fs.renameSync(tmp,target)
}
// The survey is a separate snapshot. Fail if the register has changed underneath it.
const coverage=read('docs/spaces/coverage34.csv').trimEnd().split('\n').slice(1)
if(coverage.length!==atlas.spaces.length)throw Error('Refresh the walking survey and plan/coverage34.py')
for(const [i,line] of coverage.entries()){
 const room=atlas.spaces[i]
 if(line.split(',')[0]!==room.id)throw Error('Stale route coverage for '+room.id)
 room.coverage=line.split(',').at(-4)
}
const survey=read('docs/spaces/access35.csv').trimEnd().split('\n').slice(1)
const markers=read('docs/spaces/markers35.csv').trimEnd().split('\n').slice(1)
// The first ID and final four fields are controlled codes and counts.
// Do not split the intervening quoted names or confidence descriptions.
const openings=new Map(read('docs/spaces/openings53.csv').trimEnd().split('\n').slice(1).map(line=>{
 const [assemblies,,opposite,review]=line.split(',').slice(-4)
 const [id,disposition]=line.split(',',2)
 return [id,{disposition,assemblies,opposite,review}]
}))
let marker=0
for(const [index,room] of atlas.spaces.entries()){
 const [id,deck,status]=survey[index]?.split(',')??[]
 if(id!==room.id||room.deck!==deck||!status)throw Error('Refresh plan/access35.py for '+room.id)
 room.audit=status
}
for(const link of atlas.links){
 if(['door','threshold'].includes(link.kind)){
   link.opening=openings.get(link.id)
   if(!link.opening)throw Error('Refresh plan/openings53.py for '+link.id)
 }
 link.near=link.points.map(([deck,s,x],i)=>{
   const [id,n,d,a,b,near]=markers[marker++]?.split(',')??[]
   if(id!==link.id||Number(n)!==i+1||d!==deck||+a!==s||+b!==x||!['yes','no'].includes(near))
     throw Error('Refresh plan/access35.py for '+link.id)
   return near==='yes'
 })
}
if(marker!==markers.length||survey.length!==atlas.spaces.length)throw Error('Stale access audit')
const data=JSON.stringify(atlas).replaceAll('<','\\u003c')
fs.writeFileSync('dist/form/Plan.html',read('viewer/atlas.html').replace('/*data*/',()=>data)
 .replace('/*route*/',()=>read('viewer/atlas-route.js').replace('/*graph*/[]',()=>read('docs/spaces/paths37.json').trim())))

if(staticSite){
 for(const file of ['index.html','Plan.html'])fs.copyFileSync('dist/form/'+file,targetDir+file)
 fs.copyFileSync('node_modules/meshoptimizer/LICENSE.md','dist/pages/meshoptimizer-license.txt')
}
