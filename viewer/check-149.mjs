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
const rows=[
  [829,88,31],[830,90,41],[831,92,51],[832,94,60],[833,96,69.5],
  [834,98,80.5],[835,100,90.5],[836,102,99.5],[837,104,108],[838,106,116],
  [840,109,123.7954],[842,111,134.5],[846,114,154],[847,116,159.475]
]
try{
  for(const [id,room,old] of rows){
    const gate=atlas.links[id-1],[[deck,s,x,k]]=gate.points
    const [level,a,b,,right,label]=nav.lowerRooms[room-1]
    assert.equal(gate.kind,'door')
    assert.equal(gate.width,.86)
    assert.equal(gate.spaces.length,2)
    assert(deck==='E'&&k==='E'&&level===k&&x===right&&Math.abs((a+b)/2-s)<.0001)
    assert(openings.includes('X'+id+',Moving assembly,E,'),id)
    assert(markers.includes(['X'+id,1,'E',s,x,'yes','E',''].join(',')),id)
    if(id<=838||id===846){
      const [,u,v,,r,name]=nav.lowerRooms[room]
      assert(name===label&&r===x&&Math.abs(u-b)<.001&&Math.abs(old-b)<.041)
      assert(Math.abs(s-old)<Math.abs((u+v)/2-old))
    }
    const leaves=sys.leaves.filter(d=>d.level===k&&d.family==='LowerLeaf'&&d.label===label&&Math.hypot(d.x-x,d.s-s)<.001)
    assert.equal(leaves.length,1,id)
    const [leaf]=leaves
    assert(!clear(x,-s,k)&&!clear(x,-old,k))
    assert(sys.set(leaf,true))
    sys.advance(1)
    assert(clear(x,-s,k)&&!clear(x,-old,k))
    const start=x< -8?-8.54:-5.78,end=x-.70
    for(const speed of [1,3,6])for(const dir of [1,-1]){
      const pos={x:dir>0?start:end,y:-s,level:k}
      const steps=[[dir>0?end:start,s,k]]
      for(let i=0;i<400&&steps.length;i++)assert(!stepRoute(pos,steps,1/60,speed).blocked,id)
      assert(!steps.length,id)
      trials++
    }
    for(const h of [.12,.95,1.62,1.91]){
      for(const t of [old,old-.21,s-.21,s,s+.21]){
        const ray=new Raycaster(new Vector3(x+.35,floor(x,-t,k)+h,t),new Vector3(-1,0,0),0,.7)
        ray.firstHitOnly=true
        const hits=ray.intersectObjects(walls,false)
        // The old storekeepers' point just fits a ray but clips a shoulder.
        assert.equal(hits.length>0,t===old-.21||(t===old&&id!==840),[id,t,h])
        if(hits.length)blocked++
        rays++
      }
    }
    sys.set(leaf,false)
    sys.advance(1)
  }
  for(const id of [844,845]){
    const gate=atlas.links[id-1]
    assert.equal(gate.grade,'inferred')
    assert.equal(gate.width,null)
  }
}finally{useDoorCollision(null)}
console.log(trials,'port returns and approaches,',blocked,'wall hits and',rays-blocked,'clear rays passed')
