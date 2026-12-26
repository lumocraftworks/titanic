import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {clear,move,q} from './walk.js'

const bytes=readFileSync('dist/form/after-deck-engine.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const points=[]
scene.traverse(o=>{
  const name=o.userData.name??''
  if(!o.isMesh||!/(Dynamo|Field132)\./.test(name))return
  const pos=o.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
    const v=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
    points.push([name,v.x,v.z,v.y-q.levels.ER-1.36])
  }
})
const near=(a,b)=>Math.abs(a-b)<.001
for(const hand of [-1,1])for(const station of [167.34,173.71]){
  const x=3.33*hand
  const hardware=points.filter(([,u,t])=>Math.sign(u)===hand&&Math.abs(t-station)<3)
  for(const [name,u,t,z] of hardware)if(name.includes('Field132.')){
    assert(Math.abs(u-x)<1.051&&z>=-1.051&&z<=1.051&&t<station-.56&&t>station-2)
  }
  function rim(part,a,r,n){
    const ring=hardware.filter(([name,u,t,z])=>name.includes(part)&&near(t-station,a)&&near(Math.hypot(u-x,z),r))
    const unique=ring.filter(([,u,,z],i)=>ring.findIndex(([,v,,h])=>near(u,v)&&near(z,h))===i)
    assert.equal(unique.length,n,[part,a,r,x,station].join(' '))
    return ring
  }
  rim('Dynamo.port',-.50,1.048,40)
  rim('Field132.iron',-.595,.661,40)
  for(const [m,a,r,n,offset] of [['port',-.562,.684,7,0],['iron',-.566,.684,3,.5],
                                 ['buff',-.603,1.018,7,0],['buff',-.603,1.018,3,.5]]){
    const ring=rim('Field132.'+m,a,r,m==='buff'?100:10*n)
    for(let i=0;i<10;i++){
      const theta=(i+offset)*Math.PI/5
      assert(ring.some(([,u,,z])=>near(u-x,r*Math.cos(theta))&&near(z,r*Math.sin(theta))))
    }
  }
  const p={level:'ER',x:hand*1.50,y:-station-.82}
  assert(clear(p.x,p.y,p.level))
  for(const d of [1,-1]){
    for(let i=0;i<46;i++)move(p,0,d*.05)
    assert(near(p.y,-station-.82+(d===1?2.3:0)))
  }
}
console.log('Four annular frames, 40 main shoes, 40 comparative interpoles, 80 coil packs and four 2.30 m aisle returns')
