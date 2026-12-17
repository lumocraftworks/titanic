import {receive} from './inbox.mjs'
import http from 'node:http'
import fs from 'node:fs'
import {assets,sections} from './sections.js'
const host=process.argv[2]||'127.0.0.1'
const port=Number(process.argv[3]||4176)
const viewerOrigin=process.env.TITANIC_VIEWER_ORIGIN
if(viewerOrigin&&(!viewerOrigin.startsWith('https://')||new URL(viewerOrigin).origin!==viewerOrigin))
 throw Error('TITANIC_VIEWER_ORIGIN must be an exact HTTPS origin without a trailing slash')
// Re-read the small deck index on a miss after a Blender rebuild.
// Keep the allowlist even when an unknown filename is requested.
function allowed(){
 const decks=fs.existsSync('dist/form/decks.json')?JSON.parse(fs.readFileSync('dist/form/decks.json')):{}
 const pieces=Object.values(decks).flatMap(Object.keys)
 return new Set(['Plan.html','index.html','Exterior.html',...[...assets,...pieces].map(n=>n+'.glb'),
   ...['shell',...Object.keys(sections),...pieces].map(n=>n+'.glb.br')])
}
let files=allowed()
http.createServer((req,res)=>{
 const path=req.url.split('?')[0]
 if(path==='/comments')return receive(req,res,process.env.TITANIC_INBOX||'observations',viewerOrigin)
 if(path==='/explore/'){res.writeHead(302,{Location:'/'+req.url.slice(path.length)}).end();return}
 const pages={'/research/':'research/index.html','/whats-new/':'whats-new/index.html',
   '/style.css':'style.css','/titanic-aerial.webp':'titanic-aerial.webp'}
 if(Object.hasOwn(pages,path)&&['GET','HEAD'].includes(req.method)){
   const target='dist/pages/'+pages[path]
   if(!fs.existsSync(target)){res.writeHead(404).end('Run npm run news to generate the archive.');return}
   const type=target.endsWith('.css')?'text/css':target.endsWith('.webp')?'image/webp':'text/html'
   res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache'})
   if(req.method==='HEAD')res.end()
   else fs.createReadStream(target).pipe(res)
   return
 }
 const name=path==='/'?'index.html':path.slice(1)
 if(!files.has(name)&&/^[a-z]+-deck-[a-z]+[.]glb([.]br)?$/.test(name)){
   try{files=allowed()}catch{/* Concurrent export, retry on the next request. */}
 }
 if(!files.has(name)||!['HEAD','GET'].includes(req.method)){
   res.writeHead(404).end();return
 }
 const file='dist/form/'+name
 if(!fs.existsSync(file)){res.writeHead(404).end();return}
 const type=name.endsWith('.glb.br')?'application/octet-stream':
   name.endsWith('.glb')?'model/gltf-binary':'text/html; charset=utf-8'
 res.writeHead(200,{'Content-Type':type,
   'Cache-Control':'no-cache','Content-Length':fs.statSync(file).size})
 if(req.method==='HEAD')res.end()
 else fs.createReadStream(file).pipe(res)
}).listen(port,host,()=>console.log('Titanic at http://'+host+':'+port))
