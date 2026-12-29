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
const rooms=readFileSync('docs/spaces/rooms36.csv','utf8').trim().split('\n').map(line=>line.split(','))
const openings=readFileSync('docs/spaces/openings53.csv','utf8')
const face=(x,s,h,hand)=>{
  const ray=new Raycaster(new Vector3(x-.20*hand,floor(x,-s,'i')+h,s),new Vector3(hand,0,0),0,.40)
  ray.firstHitOnly=true
  return ray.intersectObjects(walls,false)[0]?.distance
}
const data=[
  [892,233,480,162.92,-3.09],
  [895,221,298,169.98,-4.81],
  [897,222,212,173.32,-4.81],
  [898,235,197,173.90,-3.09]
]
let rays=0,trips=0
try{
  for(const [id,room,col,s,x] of data){
    const hand=x> -3.95?1:-1
    const projected=177.6244-(col-101)*(177.6244-158.422)/495
    assert(Math.abs(projected-s)<.025,id)
    const link=atlas.links[id-1]
    assert.deepEqual(link.points,[['G',s,x,'i']])
    assert.equal(link.width,.86)
    assert(openings.includes('X'+id+',Moving assembly,G,'),id)
    assert(markers.includes(['X'+id,1,'G',s,x,'yes','i',''].join(',')),id)
    const [,a,b,,,label]=nav.lowerRooms[room-1]
    assert(Math.abs((a+b)/2-s)>.1)
    const record=rooms[room]
    assert(record[0]==='R36-'+room&&Math.abs(+record[8]-s)<.001&&+record[9]===x)
    const leaf=sys.leaves.find(d=>d.family==='LowerLeaf'&&d.label===label&&d.level==='i')
    assert(leaf&&Math.hypot(leaf.x-x,leaf.s-s)<.001,id)
    for(const h of [.12,1.02,1.91]){
      for(const offset of [-.47,.47]){
        assert(Math.abs(face(x,s+offset,h,hand)-.136)<.002,id+' jamb')
        rays++
      }
      for(const offset of [-.21,0,.21]){
        assert.equal(face(x,s+offset,h,hand),undefined)
        rays++
      }
    }
    assert(Math.abs(face(x,s,2.055,hand)-.128)<.002,id+' head')
    rays++
    const lane=-3.95,bay=x+hand*1.15
    assert(nav.lowerPaths.some(path=>path.at(-1)[2]==='i'&&Math.hypot(path.at(-1)[0]-bay,path.at(-1)[1]-s)<.001))
    for(const speed of [1,3,6]){
      for(const dir of [1,-1]){
        const origin=dir===1?lane:bay,goal=dir===1?bay:lane
        const eye={x:origin,y:floor(origin,-s,'i')+1.55,z:s}
        assert.equal(sys.target(eye,{x:hand*dir,z:0},'i'),leaf)
        assert(!clear(x,-s,'i')&&sys.set(leaf,true,eye))
        sys.advance(1,eye)
        assert(clear(x,-s,'i'))
        const pos={x:origin,y:-s,level:'i'},steps=[[goal,s,'i']]
        for(let t=0;t<300&&steps.length;t++)assert(!stepRoute(pos,steps,1/60,speed).blocked,id)
        assert(!steps.length&&Math.abs(pos.x-goal)<.001)
        sys.set(leaf,false)
        sys.advance(1)
        trips++
      }
    }
  }
  for(const id of [893,894,896])assert.equal(atlas.links[id-1].grade,'inferred')
}finally{useDoorCollision(null)}
console.log(rays,'cold-store casing and opening rays,',trips,'door transfers passed')

// Exercise the actual E–F–G service stairs. Begin and end inside the crew
// bay with both independently operable doors shut. Never teleport at landings.
const provisions=nav.lowerPaths.find(p=>p[0][2]==='E'&&p.at(-1)[2]==='i'&&p.at(-1)[1]===159.1)
assert.deepEqual([...new Set(provisions.map(p=>p[2]))],['E','l','i'])
const crew=sys.leaves.find(d=>d.level==='E'&&d.family==='LowerLeaf'&&Math.abs(d.s-77.81)<.001)
const portL=sys.leaves.find(d=>d.gate512==='X167')
assert(portL)
let through=0
useDoorCollision(sys.blocks)
try{
 for(const id of [221,222,233,235]){
   const row=rooms[id],s=+row[8],x=+row[9],into=x< -3.95?-1:1
   const store=sys.leaves.find(d=>d.level==='i'&&d.family==='LowerLeaf'&&Math.hypot(d.s-s,d.x-x)<.001)
   const route=[[-5.78,crew.s,'E'],[-5.78,123.8,'E'],[-8.54,123.8,'E'],[-8.54,148.1,'E'],...provisions,[-3.95,s,'i']]
   for(const speed of [1,3,6]){
     const pos={x:-8.2254,y:-crew.s,level:'E'}
     function follow(steps){
       const points=steps.slice()
       for(let i=0;i<7000&&points.length;i++){
         const result=stepRoute(pos,points,1/60,speed,sys)
         sys.advance(1/60)
         assert(!result.to&&!result.blocked,JSON.stringify([id,speed,pos,points[0]]))
       }
       assert.equal(points.length,0)
     }
     function pass(d,end){
       const eye={x:pos.x,y:floor(pos.x,pos.y,pos.level)+1.55,z:-pos.y}
       assert(sys.target(eye,{x:Math.sign(end[0]-pos.x),z:0},pos.level)===d,id)
       assert(!clear(d.x,-d.s,d.level)&&sys.set(d,true,eye))
       sys.advance(1,eye)
       follow([end])
       sys.set(d,false)
       sys.advance(1)
       assert(!clear(d.x,-d.s,d.level))
     }
     pass(crew,route[0])
     assert.equal(portL.progress,0)
     follow(route.slice(1))
     assert.equal(portL.progress,1)
     sys.set(portL,false)
     sys.advance(1)
     pass(store,[x+into*1.15,s,'i'])
     pass(store,route.at(-1))
     follow(route.slice(0,-1).reverse())
     assert.equal(portL.progress,1)
     sys.set(portL,false)
     sys.advance(1)
     pass(crew,[-8.2254,crew.s,'E'])
     through++
   }
 }
}finally{useDoorCollision(null)}
console.log(through,'continuous E–F–G–F–E service round trips passed')
