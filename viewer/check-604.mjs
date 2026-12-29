// How much of the linked framing survives twice in actual delivery files?
// Restore complete encoded ranges before GLB parsing. No changes to the viewer.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {brotliCompressSync,brotliDecompressSync,constants} from 'node:zlib'
import {packShell,verifyShell} from './pack-shell.mjs'
import {deliveryFixtures} from './pack-fixtures.mjs'

const bytes=file=>readFileSync('dist/form/'+file+'.glb')
const fixtures=JSON.parse(readFileSync('dist/form/fixtures395.json'))
const br=b=>brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:7}})
const rows=['file,mask,instances,original_br,frame_raw,frame_br,regional_br,one_net,two_net']
const measured=readFileSync('docs/spaces/fine479.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const files=[],tags=['POSITION','NORMAL','indices']
for(const [file,first,last] of [['fine-bridge-high',3,8],['fine-after-high',9,16]]){
 const src=deliveryFixtures(file,bytes(file),fixtures[file])
 const glb=await packShell(src)
 await verifyShell(src,glb)
 const price=br(glb).length
 const record=measured.find(r=>r[0]===file)
 assert.equal(record[7],'Meshopt')
 assert.equal(price,+record[6])
 const end=20+glb.readUInt32LE(12),doc=JSON.parse(glb.toString('utf8',20,end))
 const ids=doc.meshes.flatMap((m,i)=>m.name==='30 ft boat framing'?[i]:[])
 assert.equal(ids.length,1)
 const nodes=doc.nodes.filter(n=>n.mesh===ids[0])
 assert.deepEqual(nodes.map(n=>n.name).sort(),Array.from({length:last-first+1},(_,i)=>'LifeboatFrames.'+String(first+i).padStart(2,'0')))
 const mesh=doc.meshes[ids[0]]
 assert.equal(mesh.primitives.length,1)
 const p=mesh.primitives[0]
 const slices=tags.map(tag=>{
   const a=doc.accessors[tag==='indices'?p.indices:p.attributes[tag]]
   const v=doc.bufferViews[a.bufferView],w=v.extensions?.EXT_meshopt_compression??v
   assert.equal(w.buffer,0)
   assert.equal(a.count,tag==='indices'?11964:6728)
   const start=end+8+(w.byteOffset||0)
   const data=glb.subarray(start,start+w.byteLength)
   assert.equal(data.length,w.byteLength)
   return {start,data}
 })
 files.push({file,glb,slices,price,count:nodes.length})
}
function restore(frame,packet){
 const n=packet[0],head=1+n*8,d=new DataView(packet.buffer,packet.byteOffset,head)
 const result=packet.subarray(head)
 let off=0
 for(let i=0;i<n;i++){
   const pos=d.getUint32(1+i*8,true),len=d.getUint32(5+i*8,true)
   result.set(frame.subarray(off,off+len),pos)
   off+=len
 }
 if(off!==frame.length)throw Error('Frame length')
 return result
}
const tests=[]
for(let mask=1;mask<8;mask++){
 let frame
 const results=[]
 for(const {file,glb,slices,price,count} of files){
   const chosen=slices.filter((_,i)=>mask&(1<<i))
   const local=Buffer.concat(chosen.map(s=>s.data))
   if(!frame)frame=br(local)
   assert(brotliDecompressSync(frame).equals(local))
   const copy=Buffer.from(glb),header=Buffer.alloc(1+8*chosen.length)
   header[0]=chosen.length
   for(const [i,{start,data}] of chosen.entries()){
     header.writeUInt32LE(start,1+8*i)
     header.writeUInt32LE(data.length,5+8*i)
     copy.fill(0,start,start+data.length)
   }
   const wire=br(Buffer.concat([header,copy]))
   assert(restore(brotliDecompressSync(frame),brotliDecompressSync(wire)).equals(glb))
   results.push({file,mask,count,price,local,frame,wire,glb,saving:price-wire.length})
 }
 const net=results.reduce((sum,r)=>sum+r.saving,-frame.length)
 for(const r of results)rows.push([r.file,mask,r.count,r.price,r.local.length,r.frame.length,r.wire.length,r.saving-r.frame.length,net].join(','))
 tests.push({mask,net,results})
}
const best=tests.sort((a,b)=>b.net-a.net)[0]
console.log(rows.join('\n'))
const path='docs/spaces/framing604.csv',csv=rows.join('\n')+'\n'
if(process.argv.includes('--write604'))writeFileSync(path,csv)
else assert.equal(readFileSync(path,'utf8'),csv)
assert.equal(best.mask,7)
assert.equal(best.net,12752)
assert.deepEqual(best.results.map(r=>r.saving-r.frame.length),[228,-38])
if(process.argv.includes('--browser604')){
 const {chromium}=await import('playwright')
 const browser=await chromium.launch()
 try{
   for(const width of [390,1200]){
     const page=await browser.newPage({viewport:{width,height:760},hasTouch:width===390})
     await page.addScriptTag({content:restore.toString()})
     for(const {file,glb,wire,local} of best.results){
       const packet=brotliDecompressSync(wire)
       const result=await page.evaluate(({header,frame,n})=>{
         const f=Uint8Array.from(atob(frame),c=>c.charCodeAt(0))
         const p=new Uint8Array(n),v=new DataView(p.buffer)
         p.set(header)
         // Only the 3 ranges are written. The Node test compares the entire file.
         const times=[]
         for(let j=0;j<64;j++){
           p.fill(0,header.length)
           const start=performance.now()
           const out=globalThis.restore(f,p)
           if(j>=4)times.push(performance.now()-start)
           let k=0
           for(let i=0;i<header[0];i++){
             const start=v.getUint32(1+i*8,true),len=v.getUint32(5+i*8,true)
             for(let z=0;z<len;z++)if(out[start+z]!==f[k++])throw Error('Unequal range')
           }
           if(k!==f.length)throw Error('Missing range')
         }
         times.sort((a,b)=>a-b)
         return {median:times[29],p95:times[56]}
       },{header:[...packet.subarray(0,25)],frame:local.toString('base64'),n:packet.length})
       assert.equal(packet.length,glb.length+25)
       console.log(width,file,local.length,packet.length,result)
     }
     await page.close()
   }
 }finally{await browser.close()}
}
