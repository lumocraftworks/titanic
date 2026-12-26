// Restored triangles must still select the same mirror on the same moving leaf.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {Group,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {verifyShell} from './pack-shell.mjs'
import {packFixtures,deliveryFixtures} from './pack-fixtures.mjs'
import {expandFixtures} from './expand-fixtures.js'
import {nav} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge} from './fixture-audit.mjs'

const records=JSON.parse(readFileSync('dist/form/fixtures395.json'))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const loader=new GLTFLoader()
const size=b=>gzipSync(b,{level:6}).length
const log=['pack,straight_cases,shared_leaves,gzip_original,gzip_cases,gzip_cases_and_leaves,saved_bytes']
const labels=new Set()
let picks=0,bytes=0
async function bind(data){
 const {scene}=await loader.parseAsync(Uint8Array.from(data).buffer,'')
 expandFixtures(scene)
 const g=new Group()
 for(const m of scene.children)if(m.userData.name.includes('.GlassPress392.')){
   assert(sys.bind(g,m.userData.name,m.geometry,m.material))
 }
 return g
}
for(const [pack,rows] of Object.entries(records)){
 if(!pack.startsWith('room-bridge-392-'))continue
 const fixed=rows.filter(r=>r.variant.startsWith('case-'))
 const leaf=rows.filter(r=>r.variant.startsWith('glass-'))
 const src=readFileSync('dist/form/'+pack+'.glb')
 const first=packFixtures(src,fixed),all=packFixtures(src,rows)
 if(process.argv.includes('--published'))await verifyShell(deliveryFixtures(pack,src,rows),readFileSync('dist/pages/explore/'+pack+'.glb'))
 assert(size(first)<size(src)&&size(all)<=size(first),pack)
 const a=await bind(src),b=await bind(all)
 assert.deepEqual(a.userData.doors.map(o=>o.ranges),b.userData.doors.map(o=>o.ranges))
 const names=[...a.userData.mirrorHinges.keys()]
 const cases=fixed.filter(r=>r.owner.endsWith('.deck'))
 assert.equal(leaf.length,3*cases.length)
 let shared=0
 for(const row of cases){
   const name=row.room+' wardrobe'
   const d=a.userData.mirrorHinges.get(name)
   const inches=d.study===432?24:26
   assert.notEqual(d.study,434)
   assert.equal(row.variant,'case-'+inches)
   const mirror=leaf.find(r=>r.room===row.room&&r.owner.endsWith('.iron'))
   assert.equal(mirror.variant,'glass-'+inches+'-'+Number(d.turn<0))
   if(leaf.filter(r=>r.variant===mirror.variant).length>3)shared++
 }
 for(const label of names){
   assert(!labels.has(label))
   labels.add(label)
   const d=a.userData.mirrorHinges.get(label)
   assert.equal(d,b.userData.mirrorHinges.get(label))
   const m=nav.mirrors220.find(o=>o.hinge===label)
   assert.equal(m.owner,pack+'.GlassPress392.iron')
   sys.set(d,true)
   for(let i=0;i<=12;i++){
     if(i)sys.advance(1/36)
     const normal=new Vector3(...m.normal).applyAxisAngle(new Vector3(0,1,0),d.angle)
     const origin=new Vector3(...m.center).add(new Vector3(.013,.057,.019)).applyMatrix4(hinge(d)).addScaledVector(normal,.08)
     const ray=new Raycaster(origin,normal.negate(),0,.15)
     const hit=g=>{
       sys.sync(g)
       const h=ray.intersectObjects(g.children).find(t=>t.object.name===m.owner)
       assert(h,label)
       return h
     }
     const u=hit(a),v=hit(b)
     assert.equal(u.faceIndex,v.faceIndex)
     assert(u.point.distanceTo(v.point)<.00003)
     picks++
   }
   assert(Math.abs(d.angle)>1.57)
   sys.set(d,false)
   sys.advance(1)
 }
 bytes+=size(src)-size(all)
 log.push([pack,cases.length,shared,size(src),size(first),size(all),size(src)-size(all)].join(','))
}
assert.equal(labels.size,24)
assert.equal(log.length,5)
const path='docs/spaces/wardrobes435.csv',csv=log.join('\n')+'\n'
if(process.argv.includes('--write435'))writeFileSync(path,csv)
assert.equal(readFileSync(path,'utf8'),csv)
console.log('435 ·',picks,'moving mirror selections,',bytes,'gzip bytes saved')
