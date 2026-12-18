import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {nav,useDoorCollision,walk,clear,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const bytes=readFileSync('dist/form/room-after-9.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
scene.updateMatrixWorld(true)
useDoorCollision(sys.blocks)
const pieces=nav.fit28.filter(([name])=>name.includes('aft WC '))
assert.equal(pieces.length,7)
let walks=0
for(const [name,kind,x,s,w,h] of pieces){
  assert.equal(kind,'WC')
  const leaf=sys.leaves.find(d=>d.label===name)
  const bounds=nav.obstacles.find(([level,a,b,l,r])=>level==='C'&&Math.abs(a-s+h/2)<.001&&Math.abs(x-(l+r)/2)<.001)
  const [,a,b,l,r]=bounds
  assert(Math.abs(b-s-.30)<.001&&Math.abs(r-l-w)<.001)
  // Compare every ceramic and seat vertex to the fitted stop.
  // Keep the original reservation as the independent sampling box.
  const aft=new Map()
  scene.traverse(o=>{
    if(!o.isMesh||!o.userData.name.includes('.Cabin.18.'))return
    const pts=o.geometry.attributes.position
    for(let i=0;i<pts.count;i++){
      const p=new Vector3().fromBufferAttribute(pts,i).applyMatrix4(o.matrixWorld)
      if(Math.abs(p.x-x)>w/2||Math.abs(p.z-s)>h/2)continue
      assert(p.z>=a&&p.z<=b&&p.x>=l&&p.x<=r,name)
      const mat=o.userData.name.split('.').at(-1)
      aft.set(mat,Math.max(aft.get(mat)??-Infinity,p.z))
    }
  })
  assert(aft.has('chalk')&&aft.has('deck')&&aft.get('deck')>aft.get('chalk'))
  assert(b-aft.get('deck')>.018&&b-aft.get('deck')<.025)
  assert(!clear(x,-leaf.s,'C'))
  sys.set(leaf,true)
  sys.advance(1)
  for(const speed of [1,3,6]){
    const pos={x,y:-leaf.s-.36,level:'C'}
    assert(clear(x,pos.y,pos.level))
    for(const sign of [1,-1]){
      walk(pos,sign,0,0,1.16/travelSpeed(speed),speed)
      assert(Math.abs(pos.y+leaf.s-(sign===1?.80:-.36))<.001&&pos.level==='C',name)
      if(sign===1)assert(!clear(x,pos.y+.06,'C'))
      walks++
    }
  }
  sys.set(leaf,false)
  sys.advance(1)
}
useDoorCollision()
console.log(pieces.length,'C aft WC envelopes,',walks,'one-way approaches and returns')
