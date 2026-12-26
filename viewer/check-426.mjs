// Measure whether byte-identical views are worth sharing after Meshopt.
// Offline experiment only. Restore complete original GLBs before comparing.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {brotliCompressSync,constants} from 'node:zlib'
import {lower426,hold447,cabins455,forward459,stern463,upper467,regional471,shared475,fine479,shared483,detail487} from './codec418.mjs'
import {packShell} from './pack-shell.mjs'
import {packNormals} from './pack-normals.mjs'
import {packFixtures} from './pack-fixtures.mjs'
const fixtures=JSON.parse(readFileSync('dist/form/fixtures395.json'))
const size=b=>brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
const rows=[],earlier=new Map(),files=[]
function trial(source,views,index,seen){
 const pieces=[],refs=[],owners=new Set()
 let pos=0
 for(const {start,length} of views){
   if(length<128)continue
   const end=start+length
   assert(end<=source.length&&start>=pos)
   const key=source.toString('base64',start,end)
   const other=seen.get(key)
   if(!other){seen.set(key,{index,start});continue}
   const record=Buffer.alloc(16)
   ;[start,length,other.index,other.start].forEach((v,j)=>record.writeUInt32LE(v,j*4))
   if(other.index!==index)owners.add(files[other.index].name)
   refs.push(record)
   pieces.push(source.subarray(pos,start))
   pos=end
 }
 if(!refs.length)return [0,0,owners]
 const header=Buffer.alloc(4)
 header.writeUInt32LE(refs.length)
 const patch=Buffer.concat([header,...refs,...pieces,source.subarray(pos)])
 const out=Buffer.alloc(source.length)
 let cursor=0,offset=4+16*patch.readUInt32LE(0)
 for(let j=4;j<4+16*patch.readUInt32LE(0);j+=16){
   const start=patch.readUInt32LE(j),len=patch.readUInt32LE(j+4)
   const id=patch.readUInt32LE(j+8),at=patch.readUInt32LE(j+12)
   assert(start>=cursor&&id<=index)
   offset+=patch.copy(out,cursor,offset,offset+start-cursor)
   if(id===index)assert(at+len<=start)
   ;(id===index?out:files[id].data).copy(out,start,at,at+len)
   cursor=start+len
 }
 patch.copy(out,cursor,offset)
 assert(source.equals(out))
 return [refs.length,files[index].packed-size(patch),owners]
}
// Keep dependency experiments independent so the original trial stays reproducible.
for(const [id,group] of [[426,lower426],[447,hold447],[455,cabins455],[459,forward459],[463,stern463],[467,upper467],[471,regional471],[475,shared475],[479,fine479],[483,shared483],[487,detail487]]){
rows.length=files.length=0
earlier.clear()
for(const name of [...group].sort()){
 const src=readFileSync('dist/form/'+name+'.glb'),normal=forward459.includes(name)||fine479.includes(name)||shared483.includes(name)||detail487.includes(name)?src:packNormals(src)
 const input=fixtures[name]?packFixtures(normal,fixtures[name]):normal
 const data=await packShell(input),index=files.length
 const packed=size(data),before=size(input)
 assert(packed<before)
 files.push({name,data,packed})
 const end=20+data.readUInt32LE(12)
 const doc=JSON.parse(data.toString('utf8',20,end))
 const views=doc.bufferViews.map(v=>{
   const coded=v.extensions?.EXT_meshopt_compression??v
   assert.equal(coded.buffer,0)
   return {start:end+8+(coded.byteOffset??0),length:coded.byteLength}
 }).sort((a,b)=>a.start-b.start)
 const [local,saved]=trial(data,views,index,new Map())
 const [both,combined,owners]=trial(data,views,index,earlier)
 rows.push([name,before,packed,before-packed,local,saved,both,combined,[...owners].sort().join(' ')])
}
const path='docs/spaces/blocks'+id+'.csv'
const csv='file,original_br,encoded_br,saved_br,local_matches,local_trial_saved,combined_matches,combined_trial_saved,dependencies\n'+
 rows.sort((a,b)=>b[3]-a[3]||a[0].localeCompare(b[0])).map(r=>r.join(',')).join('\n')+'\n'
if(process.argv.includes('--write426')||process.argv.includes('--write414'))writeFileSync(path,csv)
else assert.equal(readFileSync(path,'utf8'),csv)
console.log(rows.length,'files, totals',rows[0].slice(1,-1).map((_,j)=>rows.reduce((sum,r)=>sum+r[j+1],0)))
}
