import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor} from './walk.js'

const bytes=readFileSync('dist/form/room-bridge-1.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
  if(!o.isMesh||!o.userData.name?.startsWith('room-bridge-1.Cabin.2.'))return
  o.material.side=DoubleSide
  o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
  o.raycast=acceleratedRaycast
  parts.set(o.userData.name,o)
})
let probes=0
for(const room of ['C-9','C-10']){
  const rows=nav.fit28.filter(t=>t[0]===room)
  const [,,bx,bs,,,d]=rows[0]
  const [,,wx,ws]=rows.find(t=>t[1]==='Basin')
  const [,a,b,l,r]=nav.accommodation.find(t=>t[0]===room)
  const wall=d===1?l+.05:r-.05
  assert(Math.abs((bx-wall)*d-.47)<.0001)
  assert(Math.abs(b-ws-.34)<.0001)
  function probe(m,x,s,z,dx,ds,expected){
    const part=parts.get('room-bridge-1.Cabin.2.'+(d===1?'S.':'P.')+m)
    const ray=new Raycaster(new Vector3(x,z,s),new Vector3(dx,0,ds),0,.7)
    const distance=ray.intersectObject(part,false)[0]?.distance
    assert(Math.abs(distance-expected)<.0005,[room,m,x,s,z,distance,expected])
    probes++
  }
  const z=floor(wx,-ws,'C')
  probe('iron',wx,ws-.3,z+1.36,0,1,.422)
  for(const j of [-1,1]){
    const u=wx+j*.251
    probe('buff',u,ws-.3,z+1.222,0,1,.400)
    for(const h of [1.263,1.401]){
      probe('deck',u,ws-.3,z+h+.012,0,1,.3885)
      probe('buff',u+j*.032,ws-.3,z+h+.060,0,1,.3895)
      for(const k of [-1,0,1])probe('buff',u+k*.058,ws-.3,z+h+.04,0,1,.3904)
    }
    const station=bs+j*d*.805,base=floor(bx,-bs,'C')
    probe('deck',wall-d*.09,station,base+1.60,d,0,.086)
    probe('deck',bx,station,base+1.201,-d,0,.406)
    probe('buff',bx,station,base+1.221,-d,0,.293)
    probe('buff',bx,station,base+1.965,-d,0,.279)
    probe('buff',bx,station,base+1.897,-d,0,.27)
  }
}
console.log(probes,'C-9 and C-10 stowed supports, glasses and tray gallery checks')
