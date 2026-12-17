import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {nav,q,clear,move} from './walk.js'

const [,x,s,w,l,z]=nav.aux50.find(([name])=>name==='ContactHeater')
const base=q.levels.ER+z
const bytes=readFileSync('dist/form/amidships-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
scene.updateMatrixWorld(true)
const rows=[]
scene.traverse(o=>{
  if(!o.isMesh)return
  o.material.side=DoubleSide
  const name=o.userData.name??''
  if(!name.includes('.ContactHeater.'))return
  const pos=o.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
    const p=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    const u=p.x-x,h=p.y-base,v=p.z-s
    assert(h+z>3.10,'heater branches too low')
    assert(p.y<q.keel+13.55,'overhead plate')
    if(h>.8)assert(Math.abs(u)<w/2&&v>=-l/2&&v<1.214)
    rows.push([name.split('.').at(-1),u,v,h])
  }
})
const near=(a,b)=>Math.abs(a-b)<.0001
function ring(m,h,r,c=0,n=40){
  assert(rows.filter(([mat,u,v,a])=>m===mat&&near(h,a)&&near(Math.hypot(u-c,v),r)).length>=n,[m,h,r])
}
ring('port',.125,.623)
ring('iron',.318,.81)
ring('iron',2.858,.81)
ring('port',3.239,.226)
ring('port',3.125,.261,.749,20)
ring('iron',3.883,.024,.749,20)
for(const [h,r] of [[.703,.157],[1.081,.201],[3.341,.101]]){
  const y=h>3?.97:1.213
  assert(rows.filter(([,u,v,a])=>near(y,v)&&near(Math.hypot(u,a-h),r)).length>=20)
}
const eye=new Vector3(.79,q.levels.ER+1.65,125.55)
for(const [u,v,h] of [[0,1.213,1.081],[.749,.074,3.69]]){
  const target=new Vector3(u,base+h,s+v)
  const r=new Raycaster(eye,target.clone().sub(eye).normalize(),0,eye.distanceTo(target)+.02)
  const hit=r.intersectObject(scene,true)[0]
  assert(hit?.object.userData.name.includes('.ContactHeater.'),hit?.object.userData.name)
  assert(Math.abs(hit.point.y-base-h)<.02,'lower chest or exposed spring obscured')
}
const p={level:'ER',x:.35,y:-125.1}
for(const [dx,dy] of [[.44,0],[0,-.45],[0,.45],[-.44,0]]){
  move(p,dx,dy)
  assert(clear(p.x,p.y,p.level))
  if(dy<0)assert(near(p.x,.79)&&near(p.y,-125.55))
}
assert(near(p.x,.35)&&near(p.y,-125.1))
console.log('Contact heater heads, chest, nozzle, spring support, two sightlines and heater aisle return')
