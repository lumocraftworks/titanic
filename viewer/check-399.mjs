import {coded418} from './codec418.mjs'
import {packShell} from './pack-shell.mjs'
// Study 399. Exercise packed-normal B fittings before and after viewer
// batching. Add --published to check deployed GLBs and Brotli sidecars.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {gzipSync,brotliCompressSync,brotliDecompressSync,constants} from 'node:zlib'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {Vector3,Group,Matrix4} from 'three'
import {doorSystem} from './doors.js'
import {glaze219} from './glass219.js'
import {deckPieces} from './sections.js'
import validator from 'gltf-validator'
import {nav,floor} from './walk.js'
import {packNormals} from './pack-normals.mjs'
import {packFixtures} from './pack-fixtures.mjs'
import {expandFixtures} from './expand-fixtures.js'

const root='dist/form/'
const br=b=>brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:7}})
const fits=[...nav.forwardFit,...nav.midFit].filter(([,t])=>t==='Bath'||t==='Basin').map(([room,kind,x,s,w,h,d,axis])=>{
 const zone=s<65?'bridge':s<128?'amidships':'after'
 const file=zone==='after'?'after-deck-upper':zone+'-deck-fit-b'+Math.floor(s/5)
 const stem=zone+'.Accommodation.'+kind+'.B'
 const variant=kind==='Basin'?'basin':'tub-'+Math.round(1000*(axis?w:h))+'x'+Math.round(1000*(axis?h:w))
 const origin=[Math.fround(x),Math.fround(floor(x,-s,'B')),Math.fround(s)]
 return {file,kind,stem,room,variant,origin,axis:axis?[d,0]:[0,d],w,h}
})
const records=JSON.parse(readFileSync(root+'fixtures395.json'))
const grouped=Object.groupBy(fits,f=>f.file)
// A five-metre bay may carry only lower bed joinery. Include its
// actual delivery in the merged face checks and keep the bath audit intact.
for(const [file,rows] of Object.entries(records)){
 if(file.startsWith('room-')||grouped[file])continue
 assert(rows.every(r=>r.variant.startsWith('frame-')))
 grouped[file]=[]
}
const parse=async b=>(await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')).scene
const results=[]
const register=['deck,room,starboard_m,station_m,variant,pack,copies_in_pack,delivery,comparison,placement']
const boxes=JSON.parse(readFileSync(root+'decks.json'))
const sizes=geo=>['position','normal'].reduce((s,k)=>s+geo.attributes[k].array.byteLength,geo.index.array.byteLength)
let positionError=0,normalError=0,angle=0,triangles=0,factored=0,totalDraws=0,totalBytes=0
const sum=(arr,k)=>arr.reduce((s,r)=>s+r[k],0)
for(const [file,items] of Object.entries(grouped)){
 const data=packNormals(readFileSync(root+file+'.glb'))
 const before=await parse(data)
 before.updateMatrixWorld(true)
 const rows=records[file]
 assert.equal(rows.filter(r=>!r.variant.startsWith('frame-')).length,items.length*2)
 for(const f of items)for(const material of ['chalk','buff']){
   const found=rows.filter(r=>r.owner===f.stem+'.'+material&&r.room===f.room&&r.variant===f.variant&&
     r.origin.every((v,i)=>Math.abs(v-f.origin[i])<.00002))
   assert.equal(found.length,1,f.room)
   assert.deepEqual(found[0].axis,f.axis)
   if(material==='chalk'){
     const copies=items.filter(other=>other.variant===f.variant).length
     const [x,,s]=found[0].origin
     register.push(['B','"'+f.room.replaceAll('"','""')+'"',x.toFixed(3),s.toFixed(3),
       f.variant,file,copies,copies>1?'shared':'unique','sprint67.md','fitted'].join(','))
   }
 }
 const wire=packFixtures(data,rows)
 const report=await validator.validateBytes(wire)
 assert(!report.issues.numErrors&&!report.issues.numWarnings,JSON.stringify(report.issues.messages.slice(0,3)))
 const trial=await parse(wire)
 expandFixtures(trial)
 trial.updateMatrixWorld(true)
 assert.equal(trial.children.length,before.children.length)
 const a=new Vector3(),b=new Vector3()

 for(const [i,orig] of before.children.entries()){
   const other=trial.children[i],id=orig.userData.name
   assert.equal(id,other.userData.name)
   assert(orig.matrixWorld.equals(other.matrixWorld),id)
   assert.equal(orig.material.name,other.material.name)
   const A=orig.geometry,B=other.geometry
   assert.equal(A.index.count,B.index.count)
   triangles+=A.index.count/3
   assert.equal(sizes(A),sizes(B))
   totalBytes+=sizes(A)
   assert(B.attributes.normal.isInterleavedBufferAttribute&&B.attributes.normal.normalized&&B.attributes.normal.data.stride===4)
   if(!rows.some(r=>r.owner===id)){
     for(const key of ['position','normal']) assert.deepEqual(A.attributes[key].array,B.attributes[key].array)
     assert.deepEqual(A.index.array,B.index.array)
     continue
   }
   A.computeBoundingBox()
   assert(A.boundingBox.equals(B.boundingBox),id)
   const mask=new Uint8Array(A.index.count/3)
   for(const r of rows.filter(r=>r.owner===id)){mask.fill(1,r.first,r.first+r.count);factored+=r.count}
   for(let j=0;j<A.index.count;j++)for(const key of ['position','normal']){
     a.fromBufferAttribute(A.attributes[key],A.index.getX(j))
     b.fromBufferAttribute(B.attributes[key],B.index.getX(j))
     const delta=a.distanceTo(b)
     if(!mask[Math.floor(j/3)])assert.equal(delta,0)
     if(key==='position')positionError=Math.max(positionError,delta)
     else{normalError=Math.max(normalError,delta);angle=Math.max(angle,a.angleTo(b))}
   }
 }
 // Match actual static batch traversal, excluding special renderers.
 function mergedGeometry(scene){
   const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
   const group=new Group(),map=new Map(),chairs=new Map(),id=new Matrix4()
   for(const obj of scene.children){
     const name=obj.userData.name
     if(/^(DiningSeat|(Dining|Cane|Saloon|Swivel)Chair)/.test(name)){
       chairs.set(obj.geometry,(chairs.get(obj.geometry)??0)+1)
       continue
     }
     assert(!name.startsWith('LifeboatFrames.'))
     const geo=obj.matrixWorld.equals(id)?obj.geometry:obj.geometry.clone().applyMatrix4(obj.matrixWorld)
     glaze219(obj)
     if(doors.bind(group,name,geo,obj.material))continue
     if(!map.has(obj.material))map.set(obj.material,[])
     map.get(obj.material).push({name,geo})
   }
   const geos=Array.from(map.values(),set=>{
     const geo=set.length===1?set[0].geo:mergeGeometries(set.map(o=>o.geo))
     assert(geo)
     geo.computeBoundingBox()
     return {geo,spans:set.map(o=>[o.name,o.geo.index.count/3])}
   })
   return {geos,doors:group.children.map(x=>x.name),chairs:Array.from(chairs.values())}
 }
 const original=mergedGeometry(before),after=mergedGeometry(trial)
 assert.deepEqual(original.doors,after.doors)
 assert.deepEqual(original.chairs,after.chairs)
 assert.equal(original.geos.length,after.geos.length)
 for(let i=0;i<original.geos.length;i++){
   const {geo:A,spans}=original.geos[i],{geo:B,spans:actual}=after.geos[i]
   assert.deepEqual(spans,actual)
   assert.equal(A.index.count,B.index.count)
   assert.equal(sizes(A),sizes(B))
   assert(A.boundingBox.min.distanceTo(B.boundingBox.min)<.00003)
   assert(A.boundingBox.max.distanceTo(B.boundingBox.max)<.00003)
   for(let j=0;j<A.index.count;j++){
     a.fromBufferAttribute(A.attributes.position,A.index.getX(j))
     b.fromBufferAttribute(B.attributes.position,B.index.getX(j))
     assert(a.distanceTo(b)<.00003)
   }
 }
 const merged=original.geos.length
 totalDraws+=merged
 const zone=file.split('-')[0]
 const [bottom,top,start,end]=boxes[zone][file]
 if(start!=null){
   assert(start<end&&bottom<top)
   for(const r of items)assert(r.origin[2]>=start&&r.origin[2]<=end)
   for(const shift of [-.001,0,.001]){
     for(const station of [start-9+shift,end+9-shift]){
       const hit=deckPieces(boxes,zone,(bottom+top)/2,undefined,station).includes(file)
       assert.equal(hit,shift>=0)
     }
   }
 }else assert.equal(zone,'after')
 for(const f of items)for(const rise of [1.15,1.65])assert(deckPieces(boxes,zone,f.origin[1]+rise,undefined,f.origin[2]).includes(file))
 const b0=br(data),b1=br(wire)
 assert(wire.length<data.length&&b1.length<b0.length,file)
 if(process.argv.includes('--published')){
   const path='dist/pages/explore/'+file+'.glb'
   const delivery=coded418.has(file)?await packShell(wire):wire
   assert(readFileSync(path).equals(delivery),file)
   assert(brotliDecompressSync(readFileSync(path+'.br')).equals(delivery),file+' Brotli')
 }
 const row={file,basins:items.filter(r=>r.kind==='Basin').length,tubs:items.filter(r=>r.kind==='Bath').length,
   data:data.length,wire:wire.length,br0:b0.length,br1:b1.length,gzipSaved:gzipSync(data).length-gzipSync(wire).length}
 console.log(file,merged,'static batches',row.basins,'basins',row.tubs,'baths',b0.length-b1.length,'Brotli bytes saved')
 results.push(row)
}
assert(positionError<.00003&&normalError<.004&&angle<.004)
console.log(results.length,'packs',Object.fromEntries(Object.keys(results[0]).slice(1).map(k=>[k,sum(results,k)])))
console.log({positionError,normalError,angle:angle*180/Math.PI,triangles,factored,totalDraws,totalBytes})

const csv=register.join('\n')+'\n',path='docs/spaces/fixtures399.csv'
if(process.argv.includes('--write399'))writeFileSync(path,csv)
else assert.equal(readFileSync(path,'utf8'),csv,'Review B fixture positions and regenerate with --write399')
