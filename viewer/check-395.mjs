// Compare every original face and owner to its restored delivery counterpart.
// Run with --published after build.mjs --static to inspect final files as well.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {brotliCompressSync,constants,gzipSync} from 'node:zlib'
import validator from 'gltf-validator'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {packShell} from './pack-shell.mjs'
import {coded418} from './codec418.mjs'
import {packFixtures,shareFixtures} from './pack-fixtures.mjs'
import {expandFixtures} from './expand-fixtures.js'

const read=name=>readFileSync('dist/form/'+name)
const records=JSON.parse(read('fixtures395.json'))
const {fit28,bathStrips407}=JSON.parse(read('routes.json'))
const loader=new GLTFLoader()
const br=b=>brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
const total={packs:0,draws:0,faces:0,bytes:0,wire:0,gzipSaved:0,brSaved:0,basins:0,tubs:0,sharedTubs:0}
const register=['deck,room,starboard_m,station_m,variant,pack,copies_in_pack,delivery,comparison,placement']
const seen=new Set()
let maxPosition=0,maxNormal=0,maxAngle=0
async function scene(buf){
 const {scene}=await loader.parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')
 expandFixtures(scene)
 scene.updateMatrixWorld(true)
 return scene
}
for(const [name,rows] of Object.entries(records)){
 if(!name.startsWith('room-'))continue // Required B Deck packs are checked by 399.
 const source=read(name+'.glb')
 const wire=packFixtures(source,rows)
 const selected=shareFixtures(name)?wire:source
 if(process.argv.includes('--published'))assert((coded418.has(name)?await packShell(selected):selected).equals(readFileSync('dist/pages/explore/'+name+'.glb')),name)
 const result=await validator.validateBytes(wire)
 assert(!result.issues.numErrors&&!result.issues.numWarnings,JSON.stringify(result.issues.messages.slice(0,3)))
 const original=await scene(source),decoded=await scene(wire)
 const expected=original.children
 assert.equal(expected.length,decoded.children.length)
 const before=decoded.children.map(o=>o.geometry)
 expandFixtures(decoded)
 for(const [i,o] of decoded.children.entries())assert.equal(o.geometry,before[i])
 for(const r of rows){
   if(/^(frame|case|glass)-/.test(r.variant))continue // Registered separately in 403 and 435.
   const [x,,s]=r.origin
   const [label,style,,,w,h,d,axis]=fit28.find(([id,kind,a,b])=>id===r.room&&
     kind===(r.variant==='basin'?'Basin':'Bath')&&Math.abs(a-x)<.00002&&Math.abs(b-s)<.00002)
   assert.deepEqual(r.axis,axis?[d,0]:[0,d])
   if(style==='Bath')assert.equal(r.variant,'tub-'+Math.round((axis?w:h)*1000)+'x'+Math.round((axis?h:w)*1000))
   assert(r.owner.startsWith(name+'.Cabin.'))
   if(r.owner.endsWith('.chalk')){
     const key=[label,style,x,s].join()
     assert(!seen.has(key))
     seen.add(key)
     const copies=rows.filter(t=>t.variant===r.variant&&t.owner.endsWith('.chalk')).length
     const basis=['C-69','C-71'].includes(label)?'431':label==='C-75'||/^(?:Port bath (?:64|68|80)|Starboard bath (?:57|61|67|73))$/.test(label)?'423':
       ['C-77','C-79'].includes(label)||label in bathStrips407&&/ (79|81)$/.test(label)?'419':
       ['C-83','C-85'].includes(label)||label in bathStrips407&&/ (83|85)$/.test(label)?'411':
       label in bathStrips407?'407':label==='Port barber shop'?'398':['C-87','C-89'].includes(label)?'404':
       ['C-123','C-125','C-127','Starboard steward'].includes(label)?'400':'67'
     register.push(['C','"'+label.replaceAll('"','""')+'"',x.toFixed(3),s.toFixed(3),
       r.variant,name,copies,copies>1?'shared':'unique','sprint'+basis+'.md','fitted'].join(','))
     if(style==='Bath'){
       total.tubs++
       if(rows.filter(t=>t.variant===r.variant).length>2)total.sharedTubs++
     }
     else total.basins++
   }
 }
 const deltas=new Vector3(),other=new Vector3()
 let faces=0
 for(const [i,o] of expected.entries()){
   const m=decoded.children[i]
   const id=o.userData.name
   assert.equal(id,m.userData.name)
   assert.equal(m.material.name,o.material.name)
   assert(o.matrixWorld.equals(m.matrixWorld))
   const a=o.geometry,b=m.geometry
   a.computeBoundingBox()
   if(!b.boundingBox)b.computeBoundingBox()
   assert(a.boundingBox.equals(b.boundingBox),id+' visibility gate')
   const A=a.index,B=b.index
   assert.equal(A.array.byteLength,B.array.byteLength)
   faces+=A.count/3
   const changed=new Uint8Array(A.count/3)
   for(const r of rows.filter(r=>r.owner===id))changed.fill(1,r.first,r.first+r.count)
   for(const key of ['position','normal']){
     const left=a.attributes[key],right=b.attributes[key]
     assert.equal(left.array.byteLength,right.array.byteLength)
     for(let j=0;j<A.count;j++){
       deltas.fromBufferAttribute(left,A.getX(j))
       other.fromBufferAttribute(right,B.getX(j))
       const delta=deltas.distanceTo(other)
       if(!changed[Math.floor(j/3)])assert.equal(delta,0,id+' retained geometry')
       if(key==='position')maxPosition=Math.max(maxPosition,delta)
       else if(delta){
         maxNormal=Math.max(maxNormal,delta)
         maxAngle=Math.max(maxAngle,deltas.angleTo(other))
       }
     }
   }
 }
 assert(wire.length<source.length,name)
 const saved=source.length-wire.length
 console.log(name,expected.length,'owners',faces,'faces',saved,'bytes saved')
 total.packs++
 total.draws+=expected.length
 total.faces+=faces
 total.bytes+=source.length
 total.wire+=wire.length
 total.gzipSaved+=gzipSync(source).length-gzipSync(wire).length
 total.brSaved+=br(source)-br(wire)
}
assert.equal(total.basins,fit28.filter(r=>r[1]==='Basin').length)
assert.equal(total.tubs,fit28.filter(r=>r[1]==='Bath').length)
assert(maxPosition<.00003&&maxNormal<.004&&maxAngle<.004)
assert(total.gzipSaved>0&&total.brSaved>0)

// A wrong axis, stale range, or missing component must not pass silently.
const sample=read('room-bridge-2.glb'),rows=records['room-bridge-2']
for(const patch of [{axis:[0,0]},{first:-1},{count:1},{owner:'missing'},{origin:[1,2,3]}]){
 const bad=structuredClone(rows)
 Object.assign(bad[0],patch)
 assert.throws(()=>packFixtures(sample,bad))
}
assert.throws(()=>packFixtures(sample,rows.slice(1)))
assert.throws(()=>packFixtures(sample,[...rows,rows[0]]))
const damaged=await loader.parseAsync(Uint8Array.from(packFixtures(sample,rows)).buffer,'')
const item=damaged.scene.children.find(o=>o.userData.owner395)
damaged.scene.remove(item)
assert.throws(()=>expandFixtures(damaged.scene))
console.log(total,{maxPosition,maxNormal,maxDegrees:maxAngle*180/Math.PI})

const csv=register.join('\n')+'\n',path='docs/spaces/fixtures395.csv'
if(process.argv.includes('--write395'))writeFileSync(path,csv)
else assert.equal(readFileSync(path,'utf8'),csv,'Review fixture locations and regenerate with --write395')
