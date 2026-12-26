import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,floor,move,useDoorCollision} from './walk.js'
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
try{
  for(const [first,deck,k,s,prior,alley,landing] of [
    [1095,'F','l',163.32,168.0232,3.58,162.6],
    [1102,'F','l',181.42,185.854,3.58,181.72],
    [1104,'G','n',181.42,185.854,3.55,181.72]
  ])for(const hand of [-1,1]){
    const id='X'+(first+(hand>0?1:0)),x=hand*2.95
    const link=atlas.links.find(o=>o.id===id)
    assert.equal(link.kind,'open edge')
    assert.equal(link.width,null)
    assert.equal(link.spaces.length,2)
    assert.deepEqual(link.points,[[deck,s,x,k]])
    assert(markers.includes([id,1,deck,s,x,'yes',k,''].join(',')))
    const path=[[1.85*hand,landing,k],[1.85*hand,s,k],[alley*hand,s,k]]
    for(const room of atlas.spaces.filter(r=>link.spaces.includes(r.id))){
      const [a,b,l,r]=room.box
      assert.equal(room.deck,deck)
      assert(path.some(([u,v])=>u>l+.15&&u<r-.15&&v>a+.15&&v<b-.15))
    }
    assert(!clear(x,-prior,k))
    assert(clear(x,-s,k))
    // The two landings must not become a bypass through bulkhead N.
    const dir=s<atlas.bulkheads.N?1:-1
    const posN={x:hand*alley,y:dir>0?-177:-178.25,level:k}
    assert(clear(posN.x,posN.y,k))
    for(let i=0;i<60;i++)move(posN,0,-dir*.025)
    assert.equal(posN.level,k)
    // At the port F opening the closed plate sits 115 mm forward of N.
    // Require the same body clearance from the actual stopping surface.
    const stop=k==='l'&&hand<0?sys.leaves.find(d=>d.gate500==='X175').s:atlas.bulkheads.N
    assert((stop+posN.y)*dir>.2,[id,stop,posN.y])
    assert(Math.abs(posN.y+stop)<.5)
    for(const speed of [1,3,6])for(const points of [path,[...path].reverse()]){
      const [[u,v]]=points,steps=points.slice(1),pos={x:u,y:-v,level:k}
      for(let i=0;i<300&&steps.length;i++)assert(!stepRoute(pos,steps,1/60,speed).blocked,id)
      const [X,S]=points.at(-1)
      assert(!steps.length&&pos.level===k&&Math.hypot(pos.x-X,pos.y+S)<.001,id)
      trials++
    }
    for(const h of [.12,.95,1.62,1.94]){
      for(const t of [prior,s-.21,s,s+.21]){
        const ray=new Raycaster(new Vector3(hand*2.5,floor(x,-t,k)+h,t),new Vector3(hand,0,0),0,.85)
        ray.firstHitOnly=true
        const hits=ray.intersectObjects(walls,false)
        assert.equal(hits.length>0,t===prior,[id,t,h])
        if(t===prior)blocked++
        rays++
      }
    }
  }
}finally{useDoorCollision(null)}
assert.equal(blocked,24)
console.log(trials,'stair approach walks,',blocked,'old centre wall hits and',rays-blocked,'open rays passed')
