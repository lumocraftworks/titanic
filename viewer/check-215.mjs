import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,floor} from './walk.js'

const rows=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(','))
const rooms=rows('grand215'),access=rows('access')
assert.equal(new Set(rooms.map(r=>r[0])).size,9)
const flights=new Set()
for(const [id,deck,,ids,count] of rooms){
  const at=access.filter(r=>r[5].split(' ').includes(id))
  for(const key of ids.split(' ')){
    assert(at.some(r=>r[0]===key&&r[1]==='flight'&&r[7]===deck),id+' '+key)
    flights.add(key)
  }
  const gates=at.filter(r=>r[1]==='lift'&&r[7]===deck)
  assert.equal(new Set(gates.map(r=>r[9])).size,+count,id)
}
assert.equal(flights.size,16)
const bytes=readFileSync('dist/form/fine-bridge.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
scene.updateMatrixWorld(true)
let screens=0,hits=0
scene.traverse(mesh=>{
  const match=/^bridge\.Detail\.Lift\.(.)\.buff$/.exec(mesh.userData.name)
  if(!match)return
  const level=match[1]
  assert('ABCde'.includes(level))
  mesh.material.side=DoubleSide
  for(const x of [-1.84,0,1.84]){
    const base=floor(x,-q.liftFront,level)
    function probe(u,h){
      const ray=new Raycaster(new Vector3(x+u,base+h,q.liftFront-.09),new Vector3(0,0,1),0,.06)
      return ray.intersectObject(mesh,false).length>0
    }
    for(const [a,b] of [[.144,.597],[.597,1.04],[1.04,1.448]]){
      for(let j=-2;j<=2;j++){
        for(const side of [-1,1]){
          assert(probe(.264*j+.066*side,a+(b-a)*.25),[level,x,a,j,side])
          hits++
        }
        assert(!probe(.264*j,a+(b-a)*.25))
      }
      for(const side of [-1,1]) assert(!probe(.72*side,a+(b-a)*.5))
    }
    screens++
  }
})
assert.equal(screens,15)
console.log(rooms.length,'Grand reservations,',flights.size,'flight IDs,',screens,'lift fronts,',hits,'diagonal probes')
