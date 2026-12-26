import {coded418} from './codec418.mjs'
import {packShell} from './pack-shell.mjs'
// Compare against the existing sanitary-fitting delivery, including camera
// gates and triangle IDs. 395/399 also compare every face to inspection.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {brotliCompressSync,constants} from 'node:zlib'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor} from './walk.js'
import {packNormals} from './pack-normals.mjs'
import {packFixtures} from './pack-fixtures.mjs'
import {expandFixtures} from './expand-fixtures.js'

const records=JSON.parse(readFileSync('dist/form/fixtures395.json'))
const frame=r=>r.variant.startsWith('frame-')
const br=b=>brotliCompressSync(b,{params:{[constants.BROTLI_PARAM_QUALITY]:7}}).length
const loader=new GLTFLoader()
async function load(bytes){
 const {scene}=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 expandFixtures(scene)
 scene.updateMatrixWorld(true)
 return new Map(scene.children.map(o=>[o.userData.name,o]))
}
const beds=[...nav.forwardFit,...nav.midFit,...nav.fit28].filter(r=>r[1]==='Bed')
const seen=new Set()
const register=['deck,room,starboard_m,station_m,variant,pack,copies_in_pack,delivery']
const totals={B:{packs:0,shared:0,unique:0,raw:0,wire:0,br0:0,br1:0},C:{packs:0,shared:0,unique:0,raw:0,wire:0,br0:0,br1:0}}
let error=0,angle=0,picks=0
const a=new Vector3(),b=new Vector3()
for(const [name,rows] of Object.entries(records)){
 const frames=rows.filter(frame)
 if(!frames.length)continue
 const deck=name.startsWith('room-')?'C':'B',stat=totals[deck]
 const src=readFileSync('dist/form/'+name+'.glb')
 const data=deck==='C'?src:packNormals(src)
 const prev=packFixtures(data,rows.filter(r=>!frame(r)))
 const wire=packFixtures(data,rows)
 if(process.argv.includes('--published'))assert(readFileSync('dist/pages/explore/'+name+'.glb').equals(coded418.has(name)?await packShell(wire):wire),name)
 assert(wire.length<prev.length,name)
 stat.packs++
 stat.raw+=prev.length
 stat.wire+=wire.length
 stat.br0+=br(prev)
 stat.br1+=br(wire)
 const original=await load(prev),restored=await load(wire)
 assert.deepEqual([...original.keys()],[...restored.keys()])
 for(const r of frames){
   const [x,y,s]=r.origin,[u,v]=r.axis
   const bed=beds.find(([id,,X,S])=>id===r.room&&Math.abs(x-X)<.00002&&Math.abs(s-S)<.00002)
   assert(bed&&!seen.has(bed),r.room)
   seen.add(bed)
   const [,,,,w,h,d,axis]=bed
   assert.equal(r.variant,'frame-'+Math.round((axis?w:h)*1000)+'x'+Math.round((axis?h:w)*1000))
   assert.deepEqual(r.axis,axis?[d,0]:[0,d])
   assert(Math.abs(floor(x,-s,deck)-y)<.00002)
   assert.equal(r.count,726)
   const copies=frames.filter(f=>f.variant===r.variant).length
   const mode=copies>1?'shared':'unique'
   stat[mode]++
   register.push([deck,'"'+r.room.replaceAll('"','""')+'"',x.toFixed(3),s.toFixed(3),r.variant,name,copies,mode].join(','))
   const owner=original.get(r.owner),other=restored.get(r.owner)
   const A=owner.geometry,B=other.geometry
   assert(A.boundingBox.equals(B.boundingBox))
   assert.equal(A.index.count,B.index.count)
   for(let j=3*r.first;j<3*(r.first+r.count);j++){
     for(const k of ['position','normal']){
       a.fromBufferAttribute(A.attributes[k],A.index.getX(j))
       b.fromBufferAttribute(B.attributes[k],B.index.getX(j))
       if(k==='position')error=Math.max(error,a.distanceTo(b))
       else angle=Math.max(angle,a.angleTo(b))
     }
   }
   owner.material.side=other.material.side=DoubleSide
   // Ray from above the centre of the mattress toward each end panel.
   // Keep the foot ray inside the field, clear of its 582 mm upper edge.
   for(const end of [-1,1]){
     const from=new Vector3(x+.51*end*u+.031*v,y+(end<0?.535:.738),s+.51*end*v-.031*u)
     const ray=new Raycaster(from,new Vector3(end*u,0,end*v),0,.58)
     const face=ray.intersectObject(owner,false)[0]?.faceIndex
     assert(face>=r.first&&face<r.first+r.count,r.room+' '+end)
     assert.equal(ray.intersectObject(other,false)[0]?.faceIndex,face,r.room)
     picks++
   }
 }
}
assert(error<.00003&&angle<.004)
for(const d of Object.values(totals))assert(d.shared>0&&d.br1<d.br0)
console.log(totals,{picks,error,maxDegrees:angle*180/Math.PI})
const path='docs/spaces/fixtures403.csv',csv=register.join('\n')+'\n'
if(process.argv.includes('--write403'))writeFileSync(path,csv)
else assert.equal(readFileSync(path,'utf8'),csv,'Review frame positions before --write403')
