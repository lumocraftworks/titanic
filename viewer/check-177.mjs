// Study 177: inspect both chunks. The pumps are now outboard on the two wings.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Raycaster,DoubleSide} from 'three'
import {nav,q,clear,move} from './walk.js'

const pumps=nav.aux49.filter(([name])=>name==='MainFeed')
assert.equal(pumps.length,8)
const near=(a,b)=>Math.abs(a-b)<.0001
const pairs=[]
for(const sign of [-1,1]){
  const bank=pumps.filter(([,x])=>Math.sign(x)===sign).sort((a,b)=>a[2]-b[2])
  assert.equal(bank.length,4)
  for(const i of [0,2]){
    const [,x,a]=bank[i],b=bank[i+1][2]
    assert(near(b-a,1.63))
    pairs.push({x,s:(a+b)/2})
  }
}
const rows=pairs.map(()=>[])
const scenes=[]
for(const zone of ['amidships','after']){
  const b=readFileSync('dist/form/'+zone+'-deck-hold.glb')
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
  scenes.push(scene)
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    if(!o.isMesh)return
    o.material.side=DoubleSide
    const name=o.userData.name??''
    if(!/(Pair177|Feed177)\./.test(name))return
    const pos=o.geometry.attributes.position
    for(let i=0;i<pos.count;i++){
      const p=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
      const matches=pairs.filter(({x,s})=>Math.abs(x-p.x)<.41&&Math.abs(s-p.z)<1.225)
      assert.equal(matches.length,1,JSON.stringify(p))
      const {x,s}=matches[0]
      const z=p.y-q.levels.ER
      assert(z>.129&&z<3.026)
      rows[pairs.indexOf(matches[0])].push([name,(x-p.x)*Math.sign(x),s-p.z,z])
    }
  })
}
for(const pts of rows){
  function chest(m,x,y,h,r,n=16){
    const rim=pts.filter(([name,u,v,z])=>name.includes(m)&&near(u,x)&&near(Math.hypot(v-y,z-h),r))
    assert(rim.length>=n,[m,x,y,h,r,rim.length])
  }
  function end(m,y,h,r,n=24){
    const rim=pts.filter(([name,u,v,z])=>name.includes(m)&&near(h,z)&&near(Math.hypot(v-y,u),r))
    assert(rim.length>=n,[m,y,h,r,rim.length])
  }
  for(let i=0;i<6;i++)chest('Pair177.buff',.389,(i-2.5)*.224,.924,.021,10)
  for(const y of [-.093,.093])for(const z of [1.035,1.231])
    chest('Pair177.iron',.331,y,z,.073)
  const stroke=28*.0254,lower=.13+stroke+.14,upper=lower+.91
  for(const y of [-.815,.815]){
    end('Feed177.iron',y,lower,14*.0254/2+.035)
    end('Feed177.iron',y,upper,19*.0254/2+.04)
    chest('Feed177.port',.371,y,2.035,.079,20)
    for(const sign of [-1,1])end('Feed177.port',y,(lower+upper)/2+sign*.029,.089)
  }
  assert((upper-lower-stroke)/2>.041+.029)
  assert(pts.filter(([name,,,z])=>name.includes('Pair177.iron')&&z>2.99).length>=18)
  assert(pts.filter(([name,,,z])=>name.includes('Pair177.port')&&near(z,2.78)).length>=32)
}
const eye=new Vector3(10.66,q.levels.ER+1.65,121.665)
const target=new Vector3(12.1-.364,q.levels.ER+1.231,121.665-.093)
const ray=new Raycaster(eye,target.clone().sub(eye).normalize(),0,eye.distanceTo(target)+.025)
const hit=ray.intersectObjects(scenes,true)[0]
assert(hit?.object.userData.name.includes('Pair177.'),hit?.object.userData.name)
assert(hit.point.distanceTo(target)<.039)
for(const {x,s} of pairs){
  assert(!clear(x,-s,'ER'),'joined frontage cannot be walked through')
  const p={level:'ER',x:10.64*Math.sign(x),y:-s+.815}
  for(const d of [-1,1]){
    for(let i=0;i<20;i++)move(p,0,d*.0815)
    assert(near(p.y,-s+(d===1?.815:-.815))&&near(p.x,10.64*Math.sign(x)))
  }
}
assert(clear(10.66,-121.665,'ER'))
console.log('Four paired fronts, 24 catches, 16 central controls, eight steam jackets, four loops, sightline and aisle returns')
