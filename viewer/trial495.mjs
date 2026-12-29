// Offline price of restoring exact ranges inside a delivery file.
// No trial buffer enters the explorer. Run through reuse414 --whole495.
import assert from 'node:assert/strict'
import {brotliCompressSync,constants} from 'node:zlib'
import {packShell,verifyShell} from './pack-shell.mjs'
import {blocks,key,patches} from './blocks414.mjs'
export const targets=new Set(['Furnace92','ForwardLeaf','Shell / Fixed','Cabin','Fixed','Dresser392','PassengerTable',
 'RoomLeaf','LowerLeaf','Dining25','Detail.DoorTrim.LowerLeaf','CabinBunk63','WatchRack','WatchBerth179','Second.LongTable','PassageTrim','ThirdBerth59','MidLeaf','Trim130','AshEjector','Duplex578','PlantGate','BunkerLeaf','PlantMain','PlantTurbine','PlantFrames','PlantPlatforms','Accommodation.Basin.B','Accommodation.Bed.B','BasinMirrorWash63','Bed382','Parlour.Bed','Cabin26Bed','ThirdWash59','Pressure96','Level96','Smokebox92','Order96','GalleryFurniture','CaneChair','Accommodation.Seat.T','PressLeaf','TandemLeaf331','Port244.E','FixedJamb.LowerLeaf','Case130','PermanentBerth496','PermanentEdge496'])
export const rows=['family,file,copies,side_bytes,baseline_br,records_br,columns_br,columns_saved']
const concat=Buffer.concat
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)

export async function compare(file,b,candidates){
 // Blender or fixture packing can share a view between primitives.
 // Never erase a range another primitive may still need as a template.
 const doc=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 const seen=new Set(),shared=new Set()
 for(const m of doc.meshes)for(const p of m.primitives)for(const i of [p.indices,...Object.values(p.attributes)]){
   const v=doc.bufferViews[doc.accessors[i].bufferView]
   const offset=b.byteOffset+28+b.readUInt32LE(12)+(v.byteOffset||0)
   if(seen.has(offset))shared.add(offset)
   seen.add(offset)
 }
 const br=data=>brotliCompressSync(data,{params:{[constants.BROTLI_PARAM_QUALITY]:file==='shell'?11:7}}).length
 const before=br(await packShell(b))
 for(const [family,meshes] of candidates){
   const row=await measure(b,meshes.filter(m=>![m.pos,m.norm,m.idx].some(a=>shared.has(a.byteOffset))),before,br)
   if(row)rows.push([family,file,...row].join(','))
 }
}

async function measure(b,meshes,before,br){
 const buf=Buffer.from(b),dict=new Map(),parts=[]
 const offset=a=>a.byteOffset-b.byteOffset
 for(const mesh of meshes)for(const block of blocks(mesh)){
  if(block.f.length<36||block.f.length>=60000)continue
  const id=key(block),prior=dict.get(id)
  if(!prior){dict.set(id,block);continue}
  const patch=patches(block,prior)
  if(!patch)continue
  const {x,n,f}=block
  const head=new Uint32Array([offset(prior.x),offset(prior.n),offset(prior.f),offset(x),offset(n),offset(f),x.length,n.byteLength,f.length,f.BYTES_PER_ELEMENT,block.base-prior.base])
  parts.push(bytes(head),bytes(x.subarray(0,3)),patch)
  for(const a of [x,n,f])buf.fill(0,offset(a),offset(a)+a.byteLength)
 }
 if(!parts.length)return
 const packed=await packShell(buf)
 await verifyShell(buf,packed)
 // Version tag, count and a record of the original geometry ranges.
 const count=parts.length/3,header=bytes(new Uint32Array([495,count]))
 const records=br(concat([packed,header,...parts]))
 const columns=[]
 for(let j=0;j<11;j++){
   const data=new Uint32Array(count)
   let prev=0
   for(let i=0;i<count;i++){
     const v=parts[3*i].readUInt32LE(j*4)
     data[i]=v-prev
     prev=v
   }
   columns.push(bytes(data))
 }
 const refs=concat([header,...columns,...parts.filter((_,i)=>i%3===1),...parts.filter((_,i)=>i%3===2)])
 const after=br(concat([packed,refs]))
 restore(buf,refs)
 assert(buf.equals(b))
 return [count,refs.length,before,records,after,before-after]
}

// Reconstruct from only the zero-filled original layout and delta columns.
// The index correction wraps unsigned where the template had a higher base.
function restore(buf,refs){
 assert.equal(refs.readUInt32LE(),495)
 const total=refs.readUInt32LE(4),fields=new Uint32Array(11)
 const tmp=new Float32Array(1),bits=new Uint32Array(tmp.buffer)
 let patch=8+56*total
 for(let i=0;i<total;i++){
   for(let j=0;j<11;j++)fields[j]+=refs.readUInt32LE(8+4*(j*total+i))
   const [px,pn,pf,x,n,f,count,size,k,w,d]=fields
   const anchor=8+44*total+12*i
   const delta=[0,4,8].map(j=>refs.readFloatLE(anchor+j)-buf.readFloatLE(px+j))
   for(let j=0;j<count;j++,patch+=4){
     tmp[0]=buf.readFloatLE(px+4*j)+delta[j%3]
     buf.writeUInt32LE((bits[0]^refs.readUInt32LE(patch))>>>0,x+j*4)
   }
   buf.copy(buf,n,pn,pn+size)
   for(let j=0;j<k;j++)buf.writeUIntLE((buf.readUIntLE(pf+j*w,w)+d)>>>0,f+j*w,w)
 }
 assert.equal(patch,refs.length)
}
