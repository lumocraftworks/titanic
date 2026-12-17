import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {clear,move,q,nav} from './walk.js'

const [,x,s,w,length,z,spec]=nav.aux50.find(([name])=>name==='AuxCirculator')
assert.deepEqual(spec,{inlet:12,steam:8,stroke:9})
const data=readFileSync('dist/form/amidships-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
  const name=o.userData.name??''
  if(!o.isMesh||!name.includes('.AuxDrive152.'))return
  const pos=o.geometry.attributes.position
  const points=[]
  for(let i=0;i<pos.count;i++){
    const v=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    v.x-=x
    v.z=s-v.z
    v.y-=q.levels.ER+z
    assert(Math.abs(v.x)<w/2&&Math.abs(v.z)<length/2&&v.y>.105&&v.y<1.565,JSON.stringify(v))
    points.push(v)
  }
  parts.set(name.split('.').at(-1),points)
})
const near=(a,b)=>Math.abs(a-b)<.0001
function axle(mat,u,v,h,r,n=20){
  const ring=parts.get(mat).filter(p=>near(p.z,v)&&near(Math.hypot(p.x-u,p.y-h),r))
  assert(ring.length>=n,[mat,u,v,h,r,ring.length])
}
function vertical(mat,v,h,r,n=24){
  const ring=parts.get(mat).filter(p=>near(p.y,h)&&near(Math.hypot(p.x,p.z-v),r))
  assert(ring.length>=n,[mat,v,h,r,ring.length])
}
const r=spec.inlet*.0254/2
for(const R of [r,r+.014]){
  axle('iron',0,.264,.6,R,24)
  vertical('iron',.454,.11,R)
}
for(const y of [.061,-.265,-.574])axle('buff',0,y+.04,.6,.068)
const crank=spec.stroke*.0254/2
for(const [y,u,h] of [[-.111,-crank,.6],[-.418,0,.6+crank]]){
  for(const sign of [-1,1]){
    axle('buff',u,y+sign*.065,h,.031)
    axle('buff',0,y+sign*.06,h+Math.sqrt(.327**2-u*u),.04)
  }
  for(const H of [1.165,1.165+2*crank+.153])
    vertical('iron',y,H,spec.steam*.0254/2+.019)
  vertical('port',y,1.12,.049,16)
}
assert(.6+.327-crank-.04>.765 && .6+.327+crank+.04<1.12)
assert(!clear(x,-s,'ER'))
const p={x:3.54,y:-122.14,level:'ER'}
for(const d of [1,-1]){
  if(d===1)move(p,0,.31)
  move(p,.72*d,0)
  if(d===-1)move(p,0,-.31)
  assert(near(p.x,d===1?4.26:3.54)&&near(p.y,d===1?-121.83:-122.14))
  assert(clear(p.x,p.y,p.level))
}
console.log('Auxiliary circulating pump, 12 in suction bend, three bearings, two 9 in strokes and condenser aisle return')
