import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const markers=readFileSync('docs/spaces/markers35.csv','utf8')
const shell=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(shell.buffer.slice(shell.byteOffset,shell.byteOffset+shell.byteLength),'')
scene.updateMatrixWorld(true)
const walls=scene.children.filter(o=>o.userData.name==='shell.chalk'||o.userData.name==='shell.deck')
assert.equal(walls.length,2)
for(const o of walls){
  o.material.side=DoubleSide
  o.geometry.boundsTree=new MeshBVH(o.geometry)
  o.raycast=acceleratedRaycast
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
let trials=0,blocked=0,rays=0
const openings=readFileSync('docs/spaces/openings53.csv','utf8')
const walkTo=(start,end,s,speed)=>{
  const pos={x:start,y:-s,level:'i'},steps=[[end,s,'i']]
  for(let i=0;i<300&&steps.length;i++)assert(!stepRoute(pos,steps,1/60,speed).blocked)
  assert(!steps.length&&pos.level==='i'&&Math.abs(pos.x-end)<.001)
  trials++
}
try{
  for(const [id,room,old,x,station] of [
    [892,233,160.711,-3.09,162.405],
    [897,222,174.8122,-4.81,173.73],
    [898,235,174.8122,-3.09,172.94]
  ]){
    const link=atlas.links[id-1],hand=x> -3.95?1:-1
    assert.deepEqual(link.points,[['G',station,x,'i']])
    assert.equal(link.width,.86)
    assert(openings.includes('X'+id+',Moving assembly,G,'))
    assert(markers.includes(['X'+id,1,'G',station,x,'yes','i',''].join(',')))
    const [k,a,b,l,r,label]=nav.lowerRooms[room-1]
    assert(k==='i'&&Math.abs((a+b)/2-station)<.001&&Math.abs((hand===1?l:r)-x)<.001)
    const matches=sys.leaves.filter(d=>d.level===k&&d.family==='LowerLeaf'&&d.label===label&&Math.hypot(d.x-x,d.s-station)<.001)
    assert.equal(matches.length,1)
    const [leaf]=matches
    assert(!clear(x,-old,k)&&!clear(x,-station,k))
    const aisle=-3.95,inside=x+hand*.70
    for(const speed of [1,3,6]){
      assert(sys.set(leaf,true))
      sys.advance(1)
      assert(clear(x,-station,k)&&!clear(x,-old,k))
      assert(!clear(-7.9-x,-station,k))
      walkTo(aisle,inside,station,speed)
      walkTo(inside,aisle,station,speed)
      sys.set(leaf,false)
      sys.advance(1)
      assert(!clear(x,-station,k))
    }
    for(const h of [.12,.95,1.62,1.91])for(const s of [old,station-.21,station,station+.21]){
      const ray=new Raycaster(new Vector3(x-.35*hand,floor(x,-s,k)+h,s),new Vector3(hand,0,0),0,.7)
      ray.firstHitOnly=true
      const hits=ray.intersectObjects(walls,false)
      assert.equal(hits.length>0,s===old,[id,s,h])
      if(hits.length)blocked++
      rays++
    }
  }
  for(const id of [893,894,896]){
    const record=atlas.links[id-1],[[,s,x]]=record.points
    assert.equal(record.grade,'inferred')
    assert.equal(record.width,null)
    assert(!clear(x,-s,'i'))
  }
}finally{useDoorCollision(null)}
console.log(trials,'G store transfers,',blocked,'old wall hits and',rays-blocked,'open rays passed')
