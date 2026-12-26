// Offline audit of all inspection meshes, with the same fixture factoring
// as the hosted build. Never transform viewer assets during this survey.
import {blocks,key,patches} from './blocks414.mjs'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {MeshoptEncoder} from 'meshoptimizer'
import {coded418} from './codec418.mjs'
import {packShell} from './pack-shell.mjs'
import {brotliCompressSync,constants,gzipSync} from 'node:zlib'
import {assets} from './sections.js'
import {packFixtures,deliveryFixtures} from './pack-fixtures.mjs'
import {packNormals} from './pack-normals.mjs'

await MeshoptEncoder.ready
const trial=process.argv.includes('--whole495')?await import('./trial495.mjs'):null
const source='dist/form/'
const json=name=>JSON.parse(readFileSync(source+name+'.json'))
const decks=json('decks'),fixtures=json('fixtures395')
const pieces=new Set(Object.values(decks).flatMap(Object.keys))
const files=[...assets.filter(k=>!decks[k]),...pieces].sort()
const families=new Map()
const coded=['file,brotli_before,brotli_after,brotli_saved']
const br=b=>brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
const delivery=[]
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
  const candidate=packFixtures(b,fixtures[file])
  const packed=size(candidate)
  assert(coded418.has(file))
  const plain=br(await packShell(b)),shared=br(await packShell(candidate))
  const selected=deliveryFixtures(file,b,fixtures[file])
  delivery.push([file,fixtures[file].length,plain,shared,plain-shared,selected===b?'Original':'Shared',selected===b?plain:shared])
  b=selected
  savings.push([file,original,packed,original-packed].join(','))
 }
 if(coded418.has(file)){
  const before=br(b),after=br(await packShell(b))
  assert(after<before,file)
  coded.push([file,before,after,before-after].join(','))
 }
 const candidates=new Map()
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
   const item={file,mat,pos,norm,idx,stride}
   families.get(family).push(item)
   if(trial?.targets.has(family)){
     if(!candidates.has(family))candidates.set(family,[])
     candidates.get(family).push(item)
   }
   triangles+=idx.length/3
  }
 }
 if(candidates.size)await trial.compare(file,b,candidates)
}
if(trial)register('whole495',trial.rows.join('\n')+'\n')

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
register('delivery511',['file,ranges,original_br,shared_br,sharing_saved,choice,delivery_br',
 ...delivery.sort((a,b)=>b[4]-a[4]||a[0].localeCompare(b[0])).map(row=>row.join(','))].join('\n')+'\n')
register('savings414',savings.join('\n')+'\n')
console.log(files.length,'files',families.size,'families',triangles,'triangles',rows.filter(r=>r.local>0).length,'positive local trials')

await import('./check-426.mjs')
