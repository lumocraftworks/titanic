import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {nav,q,clear,move} from './walk.js'

const shells=nav.aux50.filter(([name])=>name==='Quiggin')
assert.equal(shells.length,3)
const bytes=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
scene.updateMatrixWorld(true)
const rows=shells.map(()=>[])
const near=(a,b)=>Math.abs(a-b)<.0001
scene.traverse(o=>{
  if(!o.isMesh)return
  o.material.side=DoubleSide
  const name=o.userData.name??''
  if(!/(Grid172|Quiggin)\./.test(name))return
  const pos=o.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
    const p=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    const matches=shells.filter(([,x,s,w,l])=>Math.abs(p.x-x)<w/2&&Math.abs(s-p.z)<l/2)
    assert.equal(matches.length,1,JSON.stringify(p))
    const [,x,s,,,z]=matches[0]
    const h=p.y-q.levels.ER-z
    if(name.includes('.Quiggin.')){
      assert(h<.161,'old shell or repeating doors remain')
      continue
    }
    rows[shells.indexOf(matches[0])].push([name.split('.').at(-1),p.x-x,s-p.z,h])
  }
})
for(const pts of rows){
  function rim(m,z,r,x=0,y=0,n=32){
    assert(pts.filter(([part,u,v,h])=>part===m&&near(h,z)&&near(Math.hypot(u-x,v-y),r)).length>=n,[m,z,r])
  }
  function face(m,y,r,x,h,n=20){
    assert(pts.filter(([part,u,v,z])=>part===m&&near(v,y)&&near(Math.hypot(u-x,z-h),r)).length>=n,[m,x,h,r])
  }
  rim('iron',1.493,.649)
  rim('iron',1.80,.591)
  rim('iron',2.99,.586)
  rim('iron',3.32,.118)
  for(const j of [-1,1]){
    for(let i=-2;i<=2;i++)face('buff',.755,.021,i*.145,.877+j*.424,6)
    for(let i=-1;i<=1;i++)face('buff',.755,.021,j*.382,.877+i*.214,6)
  }
  face('chalk',.676,.068,0,2.237,24)
  face('iron',.632,.062,0,2.043)
  for(const x of [.152,.363,.574])rim('buff',2.81,.016,x,.597,10)
}
const eye=new Vector3(4.00,q.levels.ER+1.65,155.88)
const [,x,s,,,rise]=shells[0]
for(const [y,h] of [[.749,.877],[.676,2.237]]){
  const t=new Vector3(x,q.levels.ER+rise+h,s-y)
  const r=new Raycaster(eye,t.clone().sub(eye).normalize(),0,eye.distanceTo(t)+.02)
  const hit=r.intersectObject(scene,true)[0]
  assert(hit?.object.userData.name.includes('.Grid172.'),hit?.object.userData.name)
  assert(hit.point.distanceTo(t)<.045,hit.point.toArray())
}
const p={level:'ER',x:4.00,y:-155.88}
assert(clear(p.x,p.y,p.level))
for(const d of [-1,1]){
  for(let i=0;i<40;i++)move(p,0,d*.05)
  assert(near(p.y,d===-1?-157.88:-155.88)&&near(p.x,4.00))
}
console.log('Three stepped shells, 48 cover fasteners, nine rods, three dials, two inspection rays and 2 m aisle return')
