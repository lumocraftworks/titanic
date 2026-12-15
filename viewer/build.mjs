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
const result=await build({entryPoints:['viewer/main.js'],bundle:true,write:false,minify:true,target:'es2022'})
const template=read('viewer/index.html')
const page=(staticSite?template.replace('<html lang="en">','<html lang="en" data-static>'):template)
 .replace('/*bundle*/',()=>result.outputFiles[0].text.replaceAll('</script','<\\/script'))+'\n<!--\n'+read('node_modules/three/LICENSE')+'\n-->'
fs.writeFileSync('dist/form/index.html',page)
if(!staticSite)fs.writeFileSync('dist/form/Exterior.html',page.replace('<script>',()=>'<script>window.bundled='+JSON.stringify(bundled)+';</script><script>'))
const data=JSON.stringify(JSON.parse(read('docs/spaces/manifest.json'))).replaceAll('<','\\u003c')
fs.writeFileSync('dist/form/Plan.html',read('viewer/atlas.html').replace('/*data*/',()=>data))
