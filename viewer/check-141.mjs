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
const routes=[
  [1089,866,182.03,-2.90,-3.70,-1.85,'k'],
  [1097,867,173.89,3.07,3.74,1.85,'k'],
  [1163,871,201.335,-4.86,-5.78,-3.08,'N'],
  [1175,858,57.825,-4.4846,-5.78,-3.68,'e'],
  [1176,859,57.825,6.18,6.85,3.68,'e']
]
try{
  for(const [id,gate,old,x,start,end,level] of routes){
    const approach=atlas.links[id-1],opening=atlas.links[gate-1]
    const [[,s,u]]=opening.points
    assert(!clear(x,-old,'E'))
    if(id<1175){
      assert.equal(approach.kind,'open edge')
      const edge=id===1089?-2.58:id===1097?2.58:x,side=id===1089||id===1097?'k':'E'
      assert.deepEqual(approach.points,[['E',s,edge,side]])
      assert.equal(approach.spaces.filter(r=>opening.spaces.includes(r)).length,1)
      assert(markers.includes(['X'+id,1,'E',s,edge,'yes',side,''].join(',')))
      assert(clear(edge,-s,side))
    }else{
      assert.equal(approach.kind,'review')
      assert.deepEqual(new Set(approach.spaces),new Set(opening.spaces))
      assert(approach.name.endsWith('X'+gate))
      assert.deepEqual(approach.points[0].slice(0,3),['E',old,x])
    }
    const leaves=sys.leaves.filter(o=>o.gate55==='X'+gate||o.entrance54===s&&Math.abs(o.x-u)<.001)
    assert.equal(leaves.length,gate===859?0:1)
    if(leaves.length){
      assert(!clear(u,-s,leaves[0].level))
      assert(sys.set(leaves[0],true))
      sys.advance(1)
    }
    for(const speed of [1,3,6])for(const dir of [1,-1]){
      const pos={x:dir>0?start:end,y:-s,level:dir>0?'E':level}
      const steps=[[dir>0?end:start,s,dir>0?level:'E']]
      for(let i=0;i<400&&steps.length;i++)assert(!stepRoute(pos,steps,1/60,speed).blocked,id)
      assert(!steps.length,id)
      trials++
    }
    for(const h of [.12,.95,1.62,1.94]){
      for(const t of [old,old+.21,s-.21,s,s+.21]){
        const ray=new Raycaster(new Vector3(x-.35,floor(x,-t,'E')+h,t),new Vector3(1,0,0),0,.7)
        ray.firstHitOnly=true
        const hits=ray.intersectObjects(walls,false)
        // X1089 passes the old centreline by only 10 mm beside the jamb.
        const hitExpected=t===old+.21||(t===old&&id!==1089)
        assert.equal(hits.length>0,hitExpected,[id,t,h])
        if(hits.length)blocked++
        rays++
      }
    }
    if(leaves.length){
      sys.set(leaves[0],false)
      sys.advance(1)
    }
  }
}finally{useDoorCollision(null)}
console.log(trials,'E stair walks,',blocked,'retired approach wall hits and',rays-blocked,'clear rays passed')
