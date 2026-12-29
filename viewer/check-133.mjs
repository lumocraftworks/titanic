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
const expected=[
 [164,'K',-5.78],[165,'K',6.85],[167,'L',-8.54],[168,'L',8.31],
 [171,'M',-5.78],[172,'M',6.85],[176,'N',-3.70],[177,'N',3.7338],[179,'O',-3.429]
]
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
  for(const [id,name,x] of expected){
    const s=atlas.bulkheads[name]
    const link=atlas.links.find(row=>row.id==='X'+id)
    assert.equal(link.kind,'bulkhead')
    if(name==='L'||name==='N'||id===179){
      assert.equal(link.width,id===167||id===176?1.3716:id===179?1.2192:.9144)
      const d=sys.leaves.find(o=>(o.gate512||o.gate544||o.gate551||o.gate553)===link.id)
      assert(d&&!clear(x,-s,'E')&&sys.set(d,true))
      sys.advance(1)
    }else assert.equal(link.width,null)
    assert.match(link.grade,id===179?/Payne offset and size · centre and gear fitted/:/inferred/)
    assert.deepEqual(link.points,[['E',s,x,'E']])
    assert.equal(link.spaces.length,1)
    const room=atlas.spaces.find(r=>r.id===link.spaces[0])
    assert.equal(room.kind,'R')
    assert.match(room.name,x<0?/^Working passage/:/^Starboard passenger alley/)
    const box=id===179?room.aftBox:room.box
    assert(s>box[0]&&s<box[1]&&Math.abs((box[2]+box[3])/2-x-(id===179?.069:id===177?.0062:0))<.001)
    assert(markers.includes('X'+id+',1,E,'+s+','+x+',yes,E,'))
    const former=Math.sign(x)*5.78
    if(x!==former){
      if(id===179)assert(nav.lowerRooms.some(([k,a,b,l,r])=>k==='E'&&s>a&&s<b&&former>l&&former<r))
      else assert(!clear(former,-s,'E'))
      blocked++
    }
    for(const speed of [1,3,6])for(const k of [-1,1]){
      const pos={x,y:-s+k,level:'E'},steps=[[x,s+k,'E']]
      for(let i=0;i<200&&steps.length;i++)assert(!stepRoute(pos,steps,1/60,speed).blocked)
      assert(!steps.length&&pos.level==='E'&&Math.abs(pos.y+s+k)<.001)
      trials++
    }
    for(const X of [x-.21,x,x+.21])for(const h of [.12,.95,1.62,1.94]){
      const ray=new Raycaster(new Vector3(X,floor(X,-s,'E')+h,s-1),new Vector3(0,0,1),0,2)
      ray.firstHitOnly=true
      assert(!ray.intersectObjects(walls,false).length,'X'+id+' at '+h)
      rays++
    }
  }
}finally{useDoorCollision(null)}
assert.equal(blocked,7)
console.log(blocked,'retired centres,',trials,'E passage walks and',rays,'shell rays passed')
