import {createHash} from 'node:crypto'
import {deliveryFixtures} from './pack-fixtures.mjs'
// Offline price of restoring exact ranges inside a delivery file.
// Measure complete files using reusable templates.
// Run after reuse414 --whole495. No trial buffer enters the viewer.
import assert from 'node:assert/strict'
import {brotliCompressSync,constants} from 'node:zlib'
import {packShell,verifyShell} from './pack-shell.mjs'
import {blocks,key,patches} from './blocks414.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {packNormals} from './pack-normals.mjs'
const concat=Buffer.concat
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)
const tables=process.argv.includes('--tables515'),fixed=process.argv.includes('--fixed525')
const dresser=process.argv.includes('--dresser533')
const middle=process.argv.includes('--mid547'),lower=process.argv.includes('--lower547')
const press=process.argv.includes('--press619')
const bunkcase=process.argv.includes('--bunk635')
const berthcase=process.argv.includes('--case629')
const rim=process.argv.includes('--rim625')
const seat=process.argv.includes('--seat614')
const firing=process.argv.includes('--firing606')
const berth=process.argv.includes('--berth599')
const cabin=process.argv.includes('--cabin592')
const plant=process.argv.includes('--plant587')
const rail=process.argv.includes('--rail582')
const aft=process.argv.includes('--aft576')
const trim=process.argv.includes('--trim572')
const forward=process.argv.includes('--forward566')
const combined=process.argv.includes('--combined560')
const dining=process.argv.includes('--dining555')
const doors=middle||lower||dining||combined||forward||trim||aft||rail||plant||cabin||berth||firing||seat||rim||berthcase||bunkcase||press
const rooms=process.argv.includes('--room538')
assert([tables,fixed,dresser,rooms,middle,lower,dining,combined,forward,trim,aft,rail,plant,cabin,berth,firing,seat,press,rim,berthcase,bunkcase].filter(Boolean).length<=1)
const embed=doors||fixed||dresser||rooms
const pieces=doors&&new Set(Object.values(JSON.parse(readFileSync('dist/form/decks.json'))).flatMap(Object.keys))
const fixtures=(doors||dresser)&&JSON.parse(readFileSync('dist/form/fixtures395.json'))
const masks=tables||embed
const familyName=lower?'LowerLeaf':middle?'MidLeaf':rooms?'RoomLeaf':dresser?'Dresser392':fixed?'Fixed':tables?'PassengerTable':'Furnace92'
const region=lower?'bridge|after|amidships|bow|stern|well':middle||rooms?'bridge|amidships|after':dresser?'room-bridge-392-[0-9]':fixed?'bridge|amidships|after|stern|bow':tables?'bridge|amidships|after':'bridge|amidships'
const pattern=new RegExp('^('+region+')[.]'+familyName+'[.][^.]+$')
const groups=new Map(),seenFiles=new Map()
const br=data=>brotliCompressSync(data,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
// Group families before reading. Dining25 and PassengerTable travel together
// amidships. Read each file once, and keep all offsets in that same buffer.
const bids=new Map()
for(const line of readFileSync('docs/spaces/whole495.csv','utf8').trim().split('\n')){
 const [family,file,,,original,,local]=line.split(',')
 if(combined||forward||trim||aft||rail||plant||cabin||berth||firing||seat||rim||berthcase||bunkcase||press){
   if(!(press?['PressLeaf','TandemLeaf331','RoomLeaf']:bunkcase?['CabinBunk63','Case130']:berthcase?['Case130','PermanentBerth496','PermanentEdge496']:rim?['Port244.E','FixedJamb.LowerLeaf','LowerLeaf']:seat?['CaneChair','GalleryFurniture','Accommodation.Seat.T','Parlour.Bed']:firing?['Pressure96', 'Level96', 'Smokebox92', 'Order96', 'Furnace92']:berth?['Bed382', 'Parlour.Bed', 'Cabin26Bed', 'ThirdWash59']:cabin?['Accommodation.Basin.B','BasinMirrorWash63','Accommodation.Bed.B']:plant?['Duplex578','AshEjector','BunkerLeaf','PlantGate','PlantTurbine','PlantMain','PlantPlatforms','PlantFrames']:rail?['LowerLeaf','Fixed']:aft?['RoomLeaf','PassageTrim','PassengerTable']:trim?['RoomLeaf','PassageTrim']:forward?['ForwardLeaf','MidLeaf']:['PassengerTable','Dining25','Second.LongTable']).includes(family))continue
   const bid=bids.get(file)??{families:[],original,local}
   assert.equal(bid.original,original)
   bid.families.push(family)
   bid.local=Math.min(+bid.local,+local)
   bids.set(file,bid)
   continue
 }
 if(dining?!['Dining25','Second.LongTable'].includes(family):family!==familyName)continue
 bids.set(file,{families:[family],original,local})
}
for(const [file,{families,original,local}] of bids){
 const [family]=families
 const source=readFileSync('dist/form/'+file+'.glb')
 // Follow reuse414. The bow is delivered with full precision normals.
 // Dresser detail travels in a room file after fixture selection.
 const base=doors&&pieces.has(file)?packNormals(source):source
 const b=doors?(fixtures[file]?deliveryFixtures(file,base,fixtures[file]):base):dresser?deliveryFixtures(file,source,fixtures[file]):file==='bow'?source:packNormals(source),items=[]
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
  if((combined||forward||trim||aft||rail||plant||cabin||berth||firing||seat||rim||berthcase||bunkcase||press)?!families.some(k=>name.startsWith(file.split('-')[0]+'.'+k+'.')):dining?!name.startsWith((family==='Dining25'?'amidships.':'after.')+family+'.'):!pattern.test(name))continue
  for(const p of mesh.primitives){
   assert(p.mode===undefined||p.mode===4)
   const pos=read(p.attributes.POSITION),norm=read(p.attributes.NORMAL),idx=read(p.indices)
   assert(pos instanceof Float32Array&&idx.length%3===0)
   const stride=norm.length/(pos.length/3)
   assert(stride===3||stride===4)
   const mat=doc.materials[p.material].name
   items.push({mat,pos,norm,idx,stride,isForward:forward&&name.startsWith('bridge.ForwardLeaf.')})
  }
 }

 // Every range must belong exclusively to this primitive. Shared views
 // cannot be erased behind the back of an unrelated mesh.
 const owners=new Map()
 for(const m of doc.meshes)for(const p of m.primitives)for(const i of [p.indices,...Object.values(p.attributes)]){
   const v=doc.bufferViews[doc.accessors[i].bufferView],start=b.byteOffset+end+8+(v.byteOffset||0)
   owners.set(start,(owners.get(start)??0)+1)
 }
 if(doors){
   // Do not use a range shared by another primitive even as a template.
   for(let i=items.length-1;i>=0;i--){
     const {pos,idx,norm}=items[i]
     if([pos,idx,norm].some(a=>owners.get(a.byteOffset)!==1))items.splice(i,1)
   }
 }
 const used=new Set()
 for(const item of items)for(const block of blocks(item)){
   for(const a of [item.idx,item.norm,item.pos])used.add(a.byteOffset)
   if(block.f.length<36||block.f.length>=60000)continue
   const k=key(block)
   if(!seenFiles.has(k))seenFiles.set(k,new Set())
   seenFiles.get(k).add(file)
 }
 for(const start of used)assert.equal(owners.get(start),1,file)
 assert.equal(used.size,items.length*3)
 groups.set(file,{items,b,original:+original,local:+local})
}
assert.equal(groups.size,bunkcase?21:berthcase?15:rim?7:press?5:seat?9:firing?8:berth?17:cabin?38:plant?5:rail?8:aft?5:trim||forward?3:combined?4:dining?2:lower?6:middle||rooms?3:dresser?4:fixed?5:tables?3:8)
const samples=[],localBest=new Map()
const rows=[(masks?'mask':'minimum_files')+',templates,raw_dictionary,encoded_dictionary,file,original_br,local_br,shared_br,mixed_br'+(embed?',embedded_shared_br,embedded_mixed_br':'')]
// Stable bit order follows first occurrence in the registered files.
const keys=[...seenFiles].filter(([,files])=>files.size>=2).map(([k])=>k)
if(masks&&!doors)assert.equal(keys.length,rooms?47:dresser?26:fixed?1:7)
function dresserMasks(){
 // Price all singletons and pairs, then each possible addition to pair 192.
 const sizes=[0,2**keys.length-1]
 for(let a=0;a<keys.length;a++){
   sizes.push(1<<a)
   for(let b=0;b<a;b++)sizes.push((1<<a)|(1<<b))
   if(a!==6&&a!==7)sizes.push(192|(1<<a))
 }
 return sizes
}
// A 47-bit mask cannot use JavaScript's 32-bit bitwise operators.
// Try each single shape, all of them, the common core and each partner
// for the most effective single in the baseline survey.
function roomMasks(){
 const common=keys.reduce((v,k,i)=>v+(seenFiles.get(k).size===3?2**i:0),0)
 const singles=keys.map((_,i)=>2**i),winner=2**34
 return [0,...singles,2**keys.length-1,common,...singles.filter(n=>n!==winner).map(n=>n+winner)]
}
// Decimal strings preserve masks beyond the safe integer range. Include
// the local control, every singleton and each file-frequency threshold.
function machineryPairs(){
 const all=new Set(movingMasks())
 for(let i=0n;i<BigInt(keys.length);i++)
   for(let j=0n;j<i;j++)all.add((1n<<i)|(1n<<j))
 return [...all]
}
function pressPairs(){
 assert.equal(keys.length,88)
 const sizes=new Set(movingMasks())
 for(let i=0n;i<88n;i++)sizes.add(1048576n|(1n<<i))
 return [...sizes]
}
function rimPairs(){
 assert.equal(keys.length,90)
 const sizes=new Set(movingMasks())
 for(const pivot of [72n,88n])for(let i=0n;i<90n;i++)sizes.add((1n<<pivot)|(1n<<i))
 return [...sizes]
}
function bunkMasks(){
 assert.equal(keys.length,213)
 const sizes=new Set(movingMasks())
 for(const pivot of [16384n,1n<<69n,590295810358705668096n])
  for(let i=0n;i<213n;i++)sizes.add(pivot^(1n<<i))
 return [...sizes]
}
function caseMasks(){
 assert.equal(keys.length,70)
 const sizes=new Set(movingMasks())
 const seed=8388607n
 assert(sizes.has(seed))
 for(const pivot of [8388607n,4194303n,4161535n,4161407n])for(let i=0n;i<70n;i++)sizes.add(pivot^(1n<<i))
 return [...sizes]
}
function movingMasks(){
 const sizes=new Set([0n])
 for(let i=0;i<keys.length;i++)sizes.add(1n<<BigInt(i))
 for(let n=2;n<=groups.size;n++)
   sizes.add(keys.reduce((m,k,i)=>seenFiles.get(k).size>=n?m|(1n<<BigInt(i)):m,0n))
 return [...sizes]
}
// Study 566. Search every pair involving the best isolated candidate
// from the initial joint trial, and every pair of recurring shapes used in ForwardLeaf.
function forwardMasks(){
 const masks=new Set(movingMasks())
 assert.equal(keys.length,30)
 const extra=new Set()
 for(const item of groups.get('bridge-deck-upper').items)if(item.isForward)
   for(const b of blocks(item)){
     if(b.f.length<36||b.f.length>=60000)continue
     const i=keys.indexOf(key(b))
     if(i>=0)extra.add(i)
   }
 assert.equal(extra.size,16)
 const pivot=2097152n
 for(let i=0;i<keys.length;i++)masks.add(pivot|(1n<<BigInt(i)))
 for(const i of extra)for(const j of extra)if(i<j)masks.add((1n<<BigInt(i))|(1n<<BigInt(j)))
 return [...masks]
}
// 572. Follow the strongest two isolated shared choices through all
// pairings. Use BigInt because 54 eligible shapes exceed exact Number masks.
function trimMasks(){
 const masks=new Set(movingMasks())
 assert.equal(keys.length,54)
 for(const pivot of [32768n,2199023255552n]){
   for(let i=0;i<keys.length;i++)masks.add(pivot|(1n<<BigInt(i)))
 }
 return [...masks]
}
if(combined)assert.equal(keys.length,7)
// 576. Price every pair involving a passenger table template. Two
// table-only regions distinguish these from the 54 cabin door shapes.
function aftMasks(){
 const masks=new Set(movingMasks())
 const tables=keys.filter(k=>['amidships-deck-service','bridge-deck-lower'].some(f=>seenFiles.get(k).has(f)))
 assert.equal(keys.length,61)
 assert.equal(tables.length,7)
 for(const k of tables){
   const bit=1n<<BigInt(keys.indexOf(k))
   for(let i=0;i<keys.length;i++)masks.add(bit|(1n<<BigInt(i)))
 }
 return [...masks]
}
// 582. Test all pairings with the most frequent fixed rail foot.
function railMasks(){
 const masks=new Set(movingMasks())
 const feet=keys.filter(k=>seenFiles.get(k).has('amidships-deck-weather')&&seenFiles.get(k).has('bridge-deck-weather'))
 assert(feet.length>0)
 const foot=feet.sort((a,b)=>seenFiles.get(b).size-seenFiles.get(a).size)[0]
 assert.equal(seenFiles.get(foot).size,4)
 const bit=1n<<BigInt(keys.indexOf(foot))
 for(let i=0;i<keys.length;i++)masks.add(bit|(1n<<BigInt(i)))
 console.log('582',keys.length,bit,masks.size)
 return [...masks]
}
const trials=bunkcase?bunkMasks():berthcase?caseMasks():rim?rimPairs():press?pressPairs():seat||firing||berth||cabin?movingMasks():plant?machineryPairs():rail?railMasks():aft?aftMasks():trim?trimMasks():forward?forwardMasks():combined?Array.from({length:2**keys.length},(_,i)=>BigInt(i)):doors?movingMasks():rooms?roomMasks():dresser?dresserMasks():masks?Array.from({length:2**keys.length},(_,i)=>i):[2,3,4,5,6,7,8]
for(const minimum of trials){
 const db=new Map(),parts=[]
 let size=0
 for(const {items} of groups.values())for(const item of items)for(const block of blocks(item)){
  const k=key(block)
  if(db.has(k))continue
  if(masks){
    const bit=keys.indexOf(k)
    if(bit<0||(doors?!(minimum&(1n<<BigInt(bit))):Math.floor(minimum/2**bit)%2===0))continue
  }else if((seenFiles.get(k)?.size??0)<minimum)continue
  const {x,n,f}=block
  db.set(k,{block,offsets:[size,size+x.byteLength,size+x.byteLength+n.byteLength]})
  parts.push(bytes(x),bytes(n),bytes(f))
  size+=x.byteLength+n.byteLength+f.byteLength
 }
 const dict=concat(parts)
 if((aft||combined)&&minimum===24n){
   // Both trials must deliver exactly the same two table templates at mask 24.
   assert.equal(createHash('sha256').update(dict).digest('hex'),'a8128dd70a760d67a5140aa106b07a334e9f46bf90af736652c668129181e1ec')
 }
 const cost=dict.length?br(dict):0
 let benefit=0
 for(const [file,{items,b,original,local}] of groups){
  assert.equal(br(await packShell(b)),original)
  const results=[],embedded=[]
  for(const mixed of [false,true]){
   const buf=Buffer.from(b),parts=[],localBlocks=new Map()
   const offset=a=>a.byteOffset-b.byteOffset
   for(const item of items)for(const block of blocks(item)){
    if(block.f.length<36||block.f.length>=60000)continue
    const k=key(block)
    let spec=db.get(k)
    if(!spec&&mixed){
     spec=localBlocks.get(k)
     if(!spec){
       // Flag bit 31 of the first offset to select this same GLB.
       localBlocks.set(k,{block,offsets:[offset(block.x)+2**31,offset(block.n),offset(block.f)]})
       continue
     }
    }
    if(!spec)continue
    const prior=spec.block
    const patch=patches(block,prior)
    if(!patch)continue
    const {x,n,f}=block
    const head=new Uint32Array([...spec.offsets,offset(x),offset(n),offset(f),x.length,n.byteLength,f.length,f.BYTES_PER_ELEMENT,block.base-prior.base])
    parts.push(bytes(head),bytes(x.subarray(0,3)),patch)
    for(const a of [x,n,f])buf.fill(0,offset(a),offset(a)+a.byteLength)
   }
   if(!parts.length){results.push(original);embedded.push(original);continue}
   const packed=await packShell(buf)
   await verifyShell(buf,packed)
   // Version tag, count and a record of the original geometry ranges.
   const count=parts.length/3,header=bytes(new Uint32Array([503,count]))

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
   if(embed)embedded.push(br(concat([packed,refs,dict])))
   if(press?process.argv.includes('--browser619')&&mixed&&[0n,17825792n].includes(minimum):bunkcase?process.argv.includes('--browser635')&&mixed&&[0n,590295810358705668096n].includes(minimum):berthcase?process.argv.includes('--browser629')&&mixed&&[0n,4161407n].includes(minimum):rim?process.argv.includes('--browser625')&&mixed&&[0n,4722366482869645213696n,309485009821345068724781056n].includes(minimum):seat?process.argv.includes('--browser614')&&mixed&&[0n,8n].includes(minimum):firing?process.argv.includes('--browser606')&&mixed&&[0n,73786976294838206464n].includes(minimum):berth?process.argv.includes('--browser599')&&mixed&&[0n,18889465931478580854784n].includes(minimum)&&['amidships-deck-fit-c10', 'amidships-deck-fit-b14', 'amidships-deck-fit-b13', 'amidships-deck-fit-c11', 'bridge-deck-fit-b7'].includes(file):cabin?process.argv.includes('--browser592')&&mixed&&[0n,78580325848903486032575992n].includes(minimum)&&['after-deck-fit-e14','amidships-deck-fit-b18','bridge-deck-fit-b5'].includes(file):plant?process.argv.includes('--browser587')&&mixed&&[0n,1n,256n,260n,272n,320n,1048578n].includes(minimum):rail?process.argv.includes('--browser582')&&mixed&&[0n,1n,274877906944n,274877906945n,2251799813685249n,9007199254740992n,9007199254740993n,281474976710657n].includes(minimum):aft?process.argv.includes('--browser576')&&mixed&&[0n,24n,4194304n,4194320n].includes(minimum):trim?process.argv.includes('--browser572')&&mixed&&[0n,32770n,2199023255553n].includes(minimum):forward?process.argv.includes('--browser566')&&mixed&&(minimum===0n||minimum===2097152n):combined?process.argv.includes('--browser560')&&mixed&&(minimum===0n||minimum===24n):dining?process.argv.includes("--browser555")&&mixed&&minimum===0n:doors?process.argv.includes('--browser547')&&mixed&&(middle?minimum===0n:[1n<<45n,1n<<48n].includes(minimum)):rooms?process.argv.includes('--browser538')&&[8,256,2**34,2**34+8,2**34+32].includes(minimum)&&mixed:dresser?minimum===192&&process.argv.includes('--browser533'):fixed?process.argv.includes('--browser525'):tables?process.argv.includes('--browser515')&&[0,16,24].includes(minimum)&&mixed:process.argv.includes('--browser503')&&minimum===2&&!mixed)
     samples.push({file:embed?file+' mask '+minimum+(mixed?' mixed':' shared'):masks?file+' mask '+minimum:file,buf:buf.toString('base64'),refs:refs.toString('base64'),dict:dict.toString('base64'),expected:b.toString('base64')})
   restore(buf,refs,dict)
   assert(buf.equals(b))
   results.push(after)
  }
  if(embed&&!minimum)localBest.set(file,Math.min(local,...results))
  const control=embed?localBest.get(file):local
  benefit+=control-Math.min(control,...results)
  rows.push([minimum,db.size,size,cost,file,original,local,...results,...(embed?embedded:[])].join(','))
 }
 // A subset can save at most the sum of all positive differences.
 console.log(masks?'mask': 'minimum files','/ templates / cost / maximum savings / deficit',minimum,db.size,cost,benefit,cost-benefit)
}
const csv=rows.join('\n')+'\n',path=bunkcase?'docs/spaces/bunk635.csv':berthcase?'docs/spaces/case629.csv':rim?'docs/spaces/rim625.csv':press?'docs/spaces/press619.csv':seat?'docs/spaces/seat614.csv':firing?'docs/spaces/firing606.csv':berth?'docs/spaces/berth599.csv':cabin?'docs/spaces/cabin592.csv':plant?'docs/spaces/plant587.csv':rail?'docs/spaces/rail582.csv':aft?'docs/spaces/aft576.csv':trim?'docs/spaces/trim572.csv':forward?'docs/spaces/forward566.csv':combined?'docs/spaces/combined560.csv':dining?'docs/spaces/dining555.csv':doors?'docs/spaces/'+(middle?'mid547':'lower547')+'.csv':rooms?'docs/spaces/room538.csv':dresser?'docs/spaces/dresser533.csv':fixed?'docs/spaces/fixed525.csv':tables?'docs/spaces/tables515.csv':'docs/spaces/furnace503.csv'
if(process.argv.includes(bunkcase?'--write635':berthcase?'--write629':rim?'--write625':press?'--write619':seat?'--write614':firing?'--write606':berth?'--write599':cabin?'--write592':plant?'--write587':rail?'--write582':aft?'--write576':trim?'--write572':forward?'--write566':combined?'--write560':dining?'--write555':doors?'--write547':rooms?'--write538':dresser?'--write533':fixed?'--write525':tables?'--write515':'--write503'))writeFileSync(path,csv)
else assert.equal(readFileSync(path,'utf8'),csv)
console.log(rows.length-1,bunkcase?'Cabin bunks and cases':berthcase?'Berths and cases':rim?'E ports and door frames':press?'Cabin leaves':seat?'Seating and gallery fittings':firing?'Firing equipment':berth?'Cabin beds and third-class basins':cabin?'Cabin washstands and beds':plant?'Machinery':rail?'Fixed rails and lower doors':aft?'Cabin doors, passage trim and tables':trim?'Cabin doors and passage trim':forward?'Forward and mid doors':combined?'Joint tables':dining?'Dining25 + Second.LongTable':familyName,'file trials, both decoders byte-exact')

// Accept byte views in Node and Chromium. In each record the source is
// either an intact local range or a range in the external dictionary.
function restore(out,refs,templates){
 const view=a=>new DataView(a.buffer,a.byteOffset,a.byteLength)
 const dst=view(out),src=view(refs),table=view(templates)
 if(src.getUint32(0,true)!==503)throw Error('Invalid reference version')
 const total=src.getUint32(4,true),fields=new Uint32Array(11)
 const tmp=new Float32Array(1),bits=new Uint32Array(tmp.buffer)
 let patch=8+56*total
 for(let i=0;i<total;i++){
   for(let j=0;j<11;j++)fields[j]+=src.getUint32(8+4*(j*total+i),true)
   const [flagged,pn,pf,x,n,f,count,size,k,w,d]=fields
   const local=flagged>>>31,dict=local?dst:table,px=flagged&0x7fffffff
   const anchor=8+44*total+12*i
   const delta=[0,4,8].map(j=>src.getFloat32(anchor+j,true)-dict.getFloat32(px+j,true))
   for(let j=0;j<count;j++,patch+=4){
     tmp[0]=dict.getFloat32(px+4*j,true)+delta[j%3]
     dst.setUint32(x+j*4,bits[0]^src.getUint32(patch,true),true)
   }
   out.set((local?out:templates).subarray(pn,pn+size),n)
   if(w===2)for(let j=0;j<k;j++)dst.setUint16(f+2*j,dict.getUint16(pf+2*j,true)+d,true)
   else if(w===4)for(let j=0;j<k;j++)dst.setUint32(f+4*j,dict.getUint32(pf+4*j,true)+d,true)
   else throw Error('Unexpected index width')
 }
 if(patch!==refs.length)throw Error('Incorrect reconstruction length')
}

if(samples.length){
 const {chromium}=await import('playwright')
 const browser=await chromium.launch()
 try{
   for(const width of [1200,390]){
     const page=await browser.newPage({viewport:{width,height:780},hasTouch:width===390,isMobile:width===390})
     await page.addScriptTag({content:restore.toString()})
     for(const sample of samples){
       const result=await page.evaluate(data=>{
         const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
         const raw=decode(data.buf),refs=decode(data.refs),dict=decode(data.dict),expected=decode(data.expected)
         const out=new Uint8Array(raw.length),times=[]
         for(let i=0;i<24;i++){
           out.set(raw)
           const start=performance.now()
           globalThis.restore(out,refs,dict)
           if(i>=4)times.push(performance.now()-start)
         }
         if(!out.every((n,i)=>n===expected[i]))throw Error(data.file)
         times.sort((a,b)=>a-b)
         return [refs.length,dict.length,times[9].toFixed(1),times[18].toFixed(1)]
       },sample)
       console.log(width,sample.file,...result)
     }
     await page.close()
   }
 }finally{await browser.close()}
}
