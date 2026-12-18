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
const targets=[
  [848,133,36.5],[849,137],[850,139],[851,146,99],[852,151],
  [854,154,132.42],[855,156,143.9],[857,158],[864,163,173.89],
  [1529,null,34.71,1093],[1530,null,73.875,1090],[1531,null,107.95,1111]
]
try{
  for(const [id,cabin,former,duplicate] of targets){
    const gate=atlas.links[id-1],[[deck,s,x,k]]=gate.points
    assert.equal(gate.kind,'door')
    assert.equal(deck,'E')
    assert.equal(k,'E')
    assert.equal(gate.spaces.length,2)
    assert(openings.includes('X'+id+',Moving assembly,E,'),id)
    assert(markers.includes(['X'+id,1,'E',s,x,'yes','E',''].join(',')),id)
    if(cabin){
      const [level,a,b,left]=nav.lowerRooms[cabin-1]
      // Study 259 keeps X851 at its original station as the room narrows.
      const station=cabin===146?100.956:(a+b)/2
      assert(level==='E'&&left===x&&Math.abs(station-s)<.0001&&a+.43<s&&s<b-.43)
    }else{
      const record=atlas.links[duplicate-1]
      assert.equal(record.kind,'review')
      assert.deepEqual(new Set(record.spaces),new Set(gate.spaces))
      assert(record.name.endsWith('X'+id))
      assert.deepEqual(record.points[0].slice(0,3),['E',former,x])
    }
    const leaves=sys.leaves.filter(d=>d.level==='E'&&d.family==='LowerLeaf'&&Math.hypot(d.x-x,d.s-s)<.001)
    assert.equal(leaves.length,1,id)
    const [leaf]=leaves
    assert(!clear(x,-s,'E'))
    if(former)assert(!clear(x,-former,'E'))
    assert(sys.set(leaf,true))
    sys.advance(1)
    assert(clear(x,-s,'E'))
    const start=cabin?x-.67:-5.78,end=cabin?x+1.15:-3.2923
    for(const speed of [1,3,6])for(const dir of [1,-1]){
      // X1530 opens beside the new galley stair. Turn inboard before its foot.
      const route=id===1530?[[start,69.7],[-4.81,69.7],[-4.81,s],[end,s]]:[[start,s],[end,s]]
      if(dir<0)route.reverse()
      const [[x0,s0],...destinations]=route
      const pos={x:x0,y:-s0,level:'E'}
      const steps=destinations.map(([u,v])=>[u,v,'E'])
      for(let i=0;i<400&&steps.length;i++)assert(!stepRoute(pos,steps,1/60,speed).blocked,id)
      assert(!steps.length,id)
      trials++
    }
    for(const h of [.12,.95,1.62,1.91]){
      for(const t of [former,s-.21,s,s+.21]){
        if(!t)continue
        const ray=new Raycaster(new Vector3(x-.35,floor(x,-t,'E')+h,t),new Vector3(1,0,0),0,.7)
        ray.firstHitOnly=true
        const hits=ray.intersectObjects(walls,false)
        assert.equal(hits.length>0,t===former,[id,t,h])
        if(hits.length)blocked++
        rays++
      }
    }
    sys.set(leaf,false)
    sys.advance(1)
  }
  for(const n of [853,856]){
    const record=atlas.links[n-1]
    assert.equal(record.grade,'inferred')
    assert.equal(record.width,null)
  }
}finally{useDoorCollision(null)}
console.log(trials,'E Deck transfers,',blocked,'retired centre wall hits and',rays-blocked,'clear rays passed')
