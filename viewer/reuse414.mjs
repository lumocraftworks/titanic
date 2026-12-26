// Offline audit of all inspection meshes, with the same fixture factoring
// as the hosted build. Never transform viewer assets during this survey.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {MeshoptEncoder} from 'meshoptimizer'
import {coded418} from './codec418.mjs'
import {packShell} from './pack-shell.mjs'
import {brotliCompressSync,constants,gzipSync} from 'node:zlib'
import {assets} from './sections.js'
import {packFixtures} from './pack-fixtures.mjs'
import {packNormals} from './pack-normals.mjs'

await MeshoptEncoder.ready
const source='dist/form/'
const json=name=>JSON.parse(readFileSync(source+name+'.json'))
const decks=json('decks'),fixtures=json('fixtures395')
const pieces=new Set(Object.values(decks).flatMap(Object.keys))
const files=[...assets.filter(k=>!decks[k]),...pieces].sort()
const families=new Map()
const coded=['file,brotli_before,brotli_after,brotli_saved']
const br=b=>brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
const savings=['file,gzip_before,gzip_after,gzip_saved']
function register(name,csv){
 const path='docs/spaces/'+name+'.csv'
 if(process.argv.includes('--write414'))writeFileSync(path,csv)
 else assert(readFileSync(path,'utf8')===csv,'Review '+name+' and regenerate with --write414')
}
const size=b=>gzipSync(b,{level:6}).length
const concat=Buffer.concat
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)
let triangles=0
for(const file of files){
 let b=readFileSync(source+file+'.glb')
 if(file==='shell'||pieces.has(file))b=packNormals(b)
 if(fixtures[file]){
  const original=size(b)
  b=packFixtures(b,fixtures[file])
  const packed=size(b)
  savings.push([file,original,packed,original-packed].join(','))
 }
 if(coded418.has(file)){
  const before=br(b),after=br(await packShell(b))
  assert(after<before,file)
  coded.push([file,before,after,before-after].join(','))
 }
 const end=20+b.readUInt32LE(12)
 const doc=JSON.parse(b.toString('utf8',20,end))
 function read(id){
  const a=doc.accessors[id],v=doc.bufferViews[a.bufferView]
  assert(!a.byteOffset&&!a.sparse&&!v.buffer)
  const T={5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType]
  return new T(b.buffer,b.byteOffset+end+8+(v.byteOffset||0),v.byteLength/T.BYTES_PER_ELEMENT)
 }
 for(const mesh of doc.meshes){
  const name=mesh.name.replace(/\.\d{3}$/,'')
  const family=(file==='shell'?'Shell / ':'')+name.replace(/^(shell|bow|well|bridge|amidships|after|stern|room-[^.]+|fine-[^.]+)\./,'')
    .replace(/\.(deck|buff|iron|chalk|glass|port|hull|red|brass|cream|yellow|white)$/,'')
    .replace(/^Cabin\.\d+\.[PS]$/,'Cabin')
  if(!families.has(family))families.set(family,[])
  for(const p of mesh.primitives){
   assert(p.mode===undefined||p.mode===4)
   const pos=read(p.attributes.POSITION),norm=read(p.attributes.NORMAL),idx=read(p.indices)
   assert(pos instanceof Float32Array&&idx.length%3===0)
   const stride=norm.length/(pos.length/3)
   assert(stride===3||stride===4)
   const mat=doc.materials[p.material].name
   families.get(family).push({file,mat,pos,norm,idx,stride})
   triangles+=idx.length/3
  }
 }
}

// Split only at face boundaries for which vertex ranges are disjoint.
// This is a conservative geometric unit, never a count of historical objects.
function* blocks({idx,pos,norm,stride,mat}){
 const suffix=new Uint32Array(idx.length/3+1)
 suffix[suffix.length-1]=pos.length/3
 for(let j=idx.length-3;j>=0;j-=3)
  suffix[j/3]=Math.min(suffix[j/3+1],idx[j],idx[j+1],idx[j+2])
 let high=-1,base=0,first=0
 for(let i=0;i<idx.length;i+=3){
  high=Math.max(high,idx[i],idx[i+1],idx[i+2])
  if(high>=suffix[i/3+1])continue
  const v=high+1
  yield {x:pos.subarray(base*3,v*3),n:norm.subarray(base*stride,v*stride),f:idx.subarray(first,i+3),mat,base}
  first=i+3
  base=v
 }
 assert.equal(first,idx.length)
 assert.equal(base*3,pos.length)
}

// Bucket by approximate translated positions, then compare every index,
// normal and coordinate. Preserve floating point roundoff as XOR patches.
function key({x,n,f,mat}){
 let h=0
 for(let j=3;j<x.length;j++)h=Math.imul(h^Math.round((x[j]-x[j%3])*10000),16777619)
 return [mat,x.length,n.byteLength,f.length,f.BYTES_PER_ELEMENT,h].join('/')
}
const tmp=new Float32Array(1),tmpBits=new Uint32Array(tmp.buffer)
function patches(a,b){
 if(!bytes(a.n).equals(bytes(b.n)))return
 for(let i=0;i<a.f.length;i++)if(a.f[i]-a.base!==b.f[i]-b.base)return
 const delta=[0,1,2].map(j=>a.x[j]-b.x[j])
 const predicted=new Float32Array(a.x.length)
 for(let i=0;i<a.x.length;i++){
  predicted[i]=b.x[i]+delta[i%3]
  if(Math.abs(predicted[i]-a.x[i])>.00003)return
 }
 const out=new Uint32Array(predicted.buffer),src=new Uint32Array(a.x.buffer,a.x.byteOffset,a.x.length)
 for(let j=0;j<out.length;j++){
  out[j]^=src[j]
  // Restore from the saved anchor and template. Reject any bit change.
  const value=Math.fround(b.x[j]+(a.x[j%3]-b.x[j%3]))
  tmp[0]=value
  assert.equal((tmpBits[0]^out[j])>>>0,src[j])
 }
 return bytes(out)
}

// Study 491. Measure at primitive boundaries after position and index
// encoding. Keep the normal bytes and face numbers. Charge the full
// translation record and the exact floating-point patch to each match.
function measured491(ranges,channels,refs=[]){
 const parts=[]
 for(const [first,end,stride] of ranges){
   for(const [i,channel] of channels.entries()){
     const data=concat(channel.slice(first,end).filter(Boolean))
     const step=i===0?12:stride
     if(i===1||data.length<1024)parts.push(data)
     else parts.push(MeshoptEncoder.encodeGltfBuffer(data,data.length/step,step,i===0?'ATTRIBUTES':'INDICES'))
   }
 }
 return br(concat([...parts,...refs]))
}

const rows=[]
for(const [family,meshes] of families){
 const shelf=new Map(),groups=Map.groupBy(meshes,m=>m.file)
 const row={family,files:[...groups.keys()],meshes:meshes.length,triangles:0,blocks:0,within:0,across:0,
  baseline:0,local:0,combined:0,encoded:0,local491:0,combined491:0,policy:family.startsWith('Reuse395.')?'Already shared':/Leaf|Press|Door|Lift|Chair|Mirror|Glass|Slide|Lid/.test(family)?'Check movement':'Review'}
 let serial=0
 for(const [file,items] of groups){
  const local=new Map()
  const raw=[[],[],[]],experiments=[[],[]]
  const ranges=[]
  assert(file==='shell'||coded418.has(file),file)
  for(const mesh of items){
   const first=raw[0].length
   for(const block of blocks(mesh)){
    const {x,n,f}=block
    row.triangles+=f.length/3
    row.blocks++
    const data=[bytes(x),bytes(n),bytes(f)]
    for(let j=0;j<3;j++)raw[j].push(data[j])
    const id=f.length>=36&&f.length<60000&&!family.startsWith('Reuse395.')?key(block):null
    for(const [mode,dict] of [local,shelf].entries()){
     const prior=id&&dict.get(id)
     const patch=prior&&patches(block,prior)
     const list=experiments[mode]
     if(patch){
      if(mode===0)row.within++
      if(mode===1&&prior.file!==file)row.across++
      const head=Buffer.alloc(32)
      head.writeUInt32LE(prior.serial)
      head.writeUInt32LE(serial,4)
      head.writeUInt32LE(block.base,8)
      head.writeUInt32LE(x.length/3,12)
      head.writeUInt32LE(f.length,16)
      bytes(x).copy(head,20,0,12)
      list.push([head,patch])
     }else{
      if(id)dict.set(id,{...block,file,serial})
      list.push(null)
     }
    }
    serial++
   }
   ranges.push([first,raw[0].length,mesh.idx.BYTES_PER_ELEMENT])
  }
  const base=size(concat(raw.flat())),encoded=measured491(ranges,raw)
  function measure(list){
   if(!list.some(Boolean))return [0,0]
   const refs=[]
   const kept=raw.map(channel=>channel.map((v,i)=>list[i]?null:v))
   for(const item of list)if(item)refs.push(...item)
   return [base-size(concat([...kept.flat().filter(Boolean),...refs])),encoded-measured491(ranges,kept,refs)]
  }
  row.baseline+=base
  row.encoded+=encoded
  const [localRaw,localPacked]=measure(experiments[0])
  const [combinedRaw,combinedPacked]=measure(experiments[1])
  row.local+=localRaw
  row.combined+=combinedRaw
  row.local491+=localPacked
  row.combined491+=combinedPacked
 }
 if(row.policy==='Review'&&!row.within&&!row.across)row.policy='No match'
 if(row.files.includes('shell'))row.policy='Shell codec review'
 if(row.files.some(f=>coded418.has(f)))row.policy+=' · pre-codec'
 rows.push(row)
}
rows.sort((a,b)=>Math.max(b.local,b.combined)-Math.max(a.local,a.combined)||a.family.localeCompare(b.family,'en'))
assert.equal(rows.reduce((n,r)=>n+r.triangles,0),triangles)

const csv=['family,policy,meshes,triangles,blocks,within_file_matches,other_file_matches,gzip_baseline,local_trial_saved,combined_trial_saved,files',
 ...rows.map(r=>[r.family,r.policy,r.meshes,r.triangles,r.blocks,r.within,r.across,r.baseline,r.local,r.combined,r.files.join(' ')].map(v=>{assert(!/[,\n"]/.test(v));return v}).join(','))].join('\n')+'\n'
assert.equal(coded.length,coded418.size+1)
register('codec418',coded.join('\n')+'\n')
register('reuse414',csv)
const ranked=rows.toSorted((a,b)=>b.local491-a.local491||a.family.localeCompare(b.family,'en'))
register('compressed491',['family,baseline_br,local_trial_saved,combined_trial_saved',
 ...ranked.map(r=>[r.family,r.encoded,r.local491,r.combined491].join(','))].join('\n')+'\n')
register('savings414',savings.join('\n')+'\n')
console.log(files.length,'files',families.size,'families',triangles,'triangles',rows.filter(r=>r.local>0).length,'positive local trials')

await import('./check-426.mjs')
