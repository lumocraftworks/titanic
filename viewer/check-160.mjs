import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,q,clear,move} from './walk.js'

const filters=nav.aux49.filter(([name])=>name==='FeedFilter')
assert.equal(filters.length,4)
const rows=filters.map(()=>[])
const near=(a,b)=>Math.abs(a-b)<.0001
let checkedFrames=false
for(const zone of ['after','after-deck-hold','amidships-deck-hold']){
  const bytes=readFileSync('dist/form/'+zone+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    const name=o.userData.name??''
    if(!o.isMesh||!/(FeedFilter\.|PlantFrames\.port)/.test(name))return
    const pos=o.geometry.attributes.position
    for(let i=0;i<pos.count;i++){
      const p=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
      p.y-=q.levels.ER
      if(name.includes('PlantFrames.')){
        checkedFrames=true
        if(near(p.y,2.37))for(const [,x,s] of filters)
          assert(!near(Math.hypot(p.x-x,p.z-s),.424),'old upright filter remains')
        continue
      }
      const matches=filters.filter(([,x,s,w,l])=>Math.abs(p.x-x)<w/2&&Math.abs(p.z-s)<l/2)
      assert.equal(matches.length,1,JSON.stringify(p))
      const [,x,s]=matches[0]
      assert(p.y>-.001&&p.y<1.89)
      rows[filters.indexOf(matches[0])].push([name.split('.').at(-1),p.x-x,s-p.z,p.y])
    }
  })
}
assert(checkedFrames)
for(const pts of rows){
  function rim(m,y,r,x=0,z=.94,n=40){
    const ring=pts.filter(([mat,u,v,h])=>mat===m&&near(y,v)&&near(Math.hypot(u-x,h-z),r))
    assert(ring.length>=n,[m,y,r,x,z,ring.length])
  }
  for(const y of [.42,-.318])rim('iron',y,.39)
  rim('buff',-.367,.446)
  for(let i=0;i<28;i++){
    const a=2*Math.PI*(i+.5)/28
    rim('port',-.407,.025,.398*Math.cos(a),.94+.398*Math.sin(a),6)
  }
  for(const y of [-.137,.23]){
    const hub=pts.filter(([m,u,v,h])=>m==='port'&&near(h,1.877)&&near(Math.hypot(u,v-y),.043))
    assert(hub.length>=18)
  }
}
for(const side of [-1,1]){
  const p={level:'ER',x:side*3.18,y:-122.68}
  assert(clear(p.x,p.y,p.level))
  for(const d of [1,-1]){
    for(let i=0;i<18;i++)move(p,d*side*.05,0)
    assert(near(p.x,side*(d===1?4.08:3.18)))
    assert(near(p.y,-122.68))
  }
}
console.log('Four horizontal feed filters, 112 cover nuts, eight handwheels, upright proxies removed and two aisle returns')
