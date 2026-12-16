import {build} from 'esbuild'
import fs from 'node:fs'
import validator from 'gltf-validator'
import {assets} from './sections.js'
const read=f=>fs.readFileSync(f,'utf8')
const staticSite=process.argv.includes('--static')
const bundled={}
for(const name of assets){
 const data=fs.readFileSync('dist/form/'+name+'.glb')
 const report=await validator.validateBytes(data)
 if(report.issues.numErrors||report.issues.numWarnings)throw Error(JSON.stringify(report.issues))
 console.log(name,data.length,'bytes',report.info.totalTriangleCount,'triangles')
 if(!staticSite)bundled[name]=data.toString('base64')
}
// Only the site operator can choose the destination of a captured view.
const feedback=process.env.TITANIC_COMMENT_URL||'/comments'
if(feedback!=='/comments'){
 const u=new URL(feedback)
 if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/comments'||u.search||u.hash)
   throw Error('Expected an HTTPS origin with /comments')
}
const result=await build({define:{__COMMENT_URL__:JSON.stringify(feedback)},entryPoints:['viewer/main.js'],bundle:true,write:false,minify:true,target:'es2022'})
const template=read('viewer/index.html')
const page=(staticSite?template.replace('<html lang="en">','<html lang="en" data-static>'):template)
 .replace('/*bundle*/',()=>result.outputFiles[0].text.replaceAll('</script','<\\/script'))+'\n<!--\n'+read('node_modules/three/LICENSE')+'\n-->'
fs.writeFileSync('dist/form/index.html',page)
if(!staticSite)fs.writeFileSync('dist/form/Exterior.html',page.replace('<script>',()=>'<script>window.bundled='+JSON.stringify(bundled)+';</script><script>'))
const atlas=JSON.parse(read('docs/spaces/manifest.json'))
// The survey is a separate snapshot. Fail if the register has changed underneath it.
const coverage=read('docs/spaces/coverage34.csv').trimEnd().split('\n').slice(1)
if(coverage.length!==atlas.spaces.length)throw Error('Refresh the walking survey and plan/coverage34.py')
for(const [i,line] of coverage.entries()){
 const room=atlas.spaces[i]
 if(line.split(',')[0]!==room.id)throw Error('Stale route coverage for '+room.id)
 room.coverage=line.split(',').at(-4)
}
const data=JSON.stringify(atlas).replaceAll('<','\\u003c')
fs.writeFileSync('dist/form/Plan.html',read('viewer/atlas.html').replace('/*data*/',()=>data))
