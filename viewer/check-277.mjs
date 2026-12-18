import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,floor,clear,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const [s,foot,head,width]=q.bathStair
const [a,,w,len]=q.grand.forward
const cross=q.passage.doors.find(([k])=>k==='e')[1]
const index=nav.stairs.findIndex(([label])=>label==='Baths')
assert.deepEqual(nav.stairs[index],['Baths','Bath','e',s,foot,head,width,'x'])
const {links,bulkheads}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const flight=links.find(o=>o.name==='Baths'&&o.kind==='flight')
assert.deepEqual(flight.spaces,['F032','F033','E055'])
assert.deepEqual(flight.points,[['F',s,foot,'Bath'],['E',s,head,'e']])
// The F bulkhead, landing and lobby are independent constraints.
assert(s-width/2>bulkheads.F+.09&&s-width/2>a&&s+width/2<a+len)
assert(head< -w&&head>-4.32+1&&foot>0)
assert(!clear(0,-s,'e')&&!clear(0,-s,'Bath'))
assert(clear(0,-s,index))

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
const service=sys.leaves.find(d=>d.family==='GrandService')
const pool=sys.leaves.find(d=>d.label==='Swimming bath')
for(const leaf of [service,pool]){
  assert(!clear(leaf.x,-leaf.s,leaf.level))
  for(const side of [-1,1]){
    const eye={x:leaf.x+leaf.us*.60*side,z:leaf.s+leaf.ux*.6*side,y:leaf.z+1.5}
    const deck=leaf===service&&side>0?'e':leaf.level
    assert.equal(sys.target(eye,{x:-leaf.us*side,z:-leaf.ux*side},deck),leaf)
  }
  sys.set(leaf,true)
}
for(let i=0;i<30;i++)sys.advance(.016)
let walks=0
for(const offset of [-.28,0,.28]){
  const t=s+offset
  const descent=[[-3.68,cross,'e'],[-3.68,t,'e'],[2.35,t,'Bath']]
  const routes=[
    [[-5.78,cross,'E'],...descent,[5.98,t,'Bath'],[5.98,55.12,'Bath']],
    [[6.85,cross,'E'],...descent,[7.36,t,'Bath'],[7.36,61.47,'Bath']]
  ]
  for(const path of routes)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
    const pos={x:route[0][0],y:-route[0][1],level:route[0][2]}
    assert(clear(pos.x,pos.y,pos.level))
    let onStair=false
    for(const [x,t,level] of route.slice(1)){
      const dx=x-pos.x,ds=t+pos.y,d=Math.hypot(dx,ds),n=Math.ceil(d/(.022*speed))
      for(let j=0;j<n;j++){
        walk(pos,1,0,Math.atan2(dx,-ds),d/(1.4*speed*n),speed)
        if(pos.level===index)onStair=true
      }
      assert(Math.hypot(pos.x-x,pos.y+t)<.01&&pos.level===level,JSON.stringify({pos,x,t,level}))
    }
    assert(onStair)
    walks++
  }
}
useDoorCollision()

// Measure between real tread tops and the landing or return above.
// A clear nav path alone can hide a solid floor or a low soffit.
const meshes=[]
const bounds=new Box3(new Vector3(head-.7,floor(foot,-s,'Bath')-.2,s-width/2-.15),
                      new Vector3(foot+.7,floor(head,-s,'d')+.2,s+width/2+.15))
for(const file of ['shell','fine-bridge']){
  const bytes=readFileSync('dist/form/'+file+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
    o.material.side=DoubleSide
    o.geometry.boundsTree=new MeshBVH(o.geometry)
    o.raycast=acceleratedRaycast
    meshes.push(o)
  })
}
function cast(x,y,t,dy,dz,range){
  const ray=new Raycaster(new Vector3(x,y,t),new Vector3(0,dy,dz),0,range)
  ray.firstHitOnly=true
  const hit=ray.intersectObjects(meshes,false)[0]
  assert(hit,JSON.stringify({x,y,t,dy,dz}))
  return hit
}
const rise=q.levels.e-q.levels.Bath,n=Math.ceil(rise/q.maxRiser)
let min=Infinity,probes=0
for(let i=0;i<n;i++)for(const off of [-.4,0,.4]){
  const x=foot+(head-foot)*(i+.5)/n,t=s+off,h=floor(x,-t,index)
  const top=cast(x,h+.3,t,-1,0,.4).point.y
  assert(Math.abs(top-h-rise/(2*n))<.02,[i,off,top,h])
  const upper=cast(x,top+.01,t,1,0,6)
  assert(upper.point.y-top>2,[i,off,upper.point.y-top,upper.object.userData.name])
  min=Math.min(min,upper.point.y-top)
  probes++
}
// Both cheeks below E Deck should be closed to the unfinished void.
for(const x of [.2,.9])for(const side of [-1,1]){
  const hit=cast(x,floor(x,-s,'e')-.3,s,0,side,1)
  assert.equal(hit.object.userData.name,'shell.chalk')
  assert(Math.abs(hit.distance-width/2)<.002)
}
console.log(walks,'E–F traversals,',probes,'tread clearances, minimum',min.toFixed(3),'m, four cheek checks')
