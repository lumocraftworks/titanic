import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {clear,move,q,nav} from './walk.js'

const [,x,s,w,length,z,dims]=nav.aux50.find(([name])=>name==='AuxAir')
assert.deepEqual(dims,{bore:17,stroke:15,steam:10})
const data=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
  const name=o.userData.name??''
  if(!o.isMesh||!name.includes('.Twin148.'))return
  const pos=o.geometry.attributes.position
  const points=[]
  for(let i=0;i<pos.count;i++){
    const v=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    v.x-=x
    v.z-=s
    v.y-=q.levels.ER+z
    assert(Math.abs(v.x)<w/2&&Math.abs(v.z)<length/2&&v.y>.099&&v.y<1.94)
    // Recover local cylinder coordinates from the fore-and-aft bed.
    points.push(new Vector3(v.z,v.y,-v.x))
  }
  parts.set(name.split('.').at(-1),points)
})
const near=(a,b)=>Math.abs(a-b)<.0001
function ring(mat,u,v,h,r,n=24){
  const rows=parts.get(mat).filter(p=>near(p.y,h)&&near(Math.hypot(p.x-u,p.z-v),r))
  assert(rows.length>=n,[mat,u,v,h,r,rows.length])
  return rows[0].y
}
const travel=dims.stroke*.0254/2
const bottom=ring('port',0,0,.965,.084)
const top=ring('port',0,0,1.055,.084)
const upper=ring('buff',0,0,1.269,.064)
assert(near(upper-top-travel,.0235))
ring('iron',0,0,1.91,dims.steam*.0254/2+.030)
for(const x of [-.29,.29]){
  ring('iron',x,0,.69,dims.bore*.0254/2+.025)
  const lower=ring('buff',x,0,.751,.064)
  assert(near(bottom-lower-travel,.0235))
  for(const z of [-.335,.335]){
    ring('iron',x,z,.147,.031,12)
    ring('iron',x,z,1.33,.031,12)
  }
}
for(const [x,h,d] of [[-.29,.69,1],[.29,.69,1],[0,1.33,-1]])
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3
    ring('port',x+.086*Math.cos(a),-.086*Math.sin(a),h+d*.042,.011,6)
  }
assert(!clear(x,-s,'ER'))
const p={x:8.36,y:-132.54,level:'ER'}
for(const d of [1,-1]){
  if(d===1)move(p,0,.31)
  move(p,.18*d,0)
  if(d===-1)move(p,0,-.31)
  assert(near(p.x,d===1?8.54:8.36)&&near(p.y,d===1?-132.23:-132.54))
  assert(clear(p.x,p.y,p.level))
}
console.log('Twin air pump, three glands, 18 fasteners, four standards, 23.5 mm axial margin and auxiliary condenser return')
