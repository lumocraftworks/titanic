import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {clear,move,q,nav} from './walk.js'

const vessels=nav.aux50.filter(([name])=>name==='Quiggin')
assert.equal(vessels.length,3)
const data=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const rows=vessels.map(()=>[])
scene.traverse(o=>{
  const name=o.userData.name??''
  if(!o.isMesh||!name.includes('.Regulator156.'))return
  const pos=o.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
    const p=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    const matches=vessels.filter(([,x,s,w,l])=>Math.abs(p.x-x)<w/2&&Math.abs(s-p.z)<l/2)
    assert.equal(matches.length,1,JSON.stringify(p))
    const [,x,s,,,z]=matches[0]
    const u=p.x-x,v=s-p.z,h=p.y-q.levels.ER-z
    assert(h>.45&&h<2.093)
    // Keep the rectangular heater faces and their withdrawal direction free.
    assert(v<.515||u<-.45,[u,v,h])
    rows[vessels.indexOf(matches[0])].push([name.split('.').at(-1),u,v,h])
  }
})
const near=(a,b)=>Math.abs(a-b)<.0001
for(const pts of rows){
  function rim(m,h,r,x=-.588,y=.602,n=20){
    const ring=pts.filter(([name,u,v,z])=>name===m&&near(h,z)&&near(Math.hypot(u-x,v-y),r))
    assert(ring.length>=n,[m,h,r,ring.length])
  }
  rim('iron',1.053,.092)
  rim('port',1.642,.05)
  rim('buff',1.809,.066)
  rim('iron',2.03,.056)
  for(const z of [1.026,1.563]){
    rim('port',z,.113)
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4
      rim('buff',z+.042,.009,-.588+.099*Math.cos(a),.602+.099*Math.sin(a),6)
    }
  }
  // Check pipe termini at the common header and inside the lower shell.
  for(const [x,y,z,r] of [[0,-.79,1.86,.021],[-.496,.363,.48,.024]])
    assert(pts.filter(([m,u,v,h])=>m==='buff'&&near(Math.hypot(u-x,v-y,h-z),r)).length>=12)
}
const p={level:'ER',x:4.15,y:-155.85}
assert(clear(p.x,p.y,p.level))
for(const d of [-1,1]){
  for(let i=0;i<36;i++)move(p,0,d*.05)
  assert(near(p.y,d===-1?-157.65:-155.85))
  assert(near(p.x,4.15))
}
console.log('Three evaporator feed controls, 48 chamber fasteners, six pipe ends, clear withdrawal faces and 1.80 m aisle return')
