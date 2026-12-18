import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,floor,clear,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const [s,foot,head,width]=q.bathStair
const [a,,,len]=q.grand.forward
const cross=q.passage.doors.find(([k])=>k==='e')[1]
const index=nav.stairs.findIndex(([label])=>label==='Baths')
const upper=nav.stairs.findIndex(([label])=>label==='Baths upper')
const port=head-width/2,tail=q.grandCurves.lower.foot,back=s+width/2
assert.deepEqual(nav.stairs[index],['Baths','Bath','8',s,foot,head,width,'x'])
assert.deepEqual(nav.stairs[upper],['Baths upper','8','e',port,back,tail,width])
const {links,bulkheads}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const flight=links.find(o=>o.name==='Baths'&&o.kind==='flight')
assert.deepEqual(flight.spaces,['F032','F033','E055'])
assert.deepEqual(flight.points,[['F',s,foot,'Bath'],['E',tail,port,'e']])
// The F bulkhead, landing and lobby are independent constraints.
assert(s-width/2>bulkheads.F+.09&&s-width/2>a&&back<a+len)
assert(head< -q.grandCurves.lower.half-.25&&head-width>-4.32+1&&foot>0)
assert(clear(port,-s,'8')&&!clear(port,-s,'e'))
assert(!clear(0,-s,'e')&&!clear(0,-s,'Bath'))
assert(clear(0,-s,index)&&clear(port,-59,upper))

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
const service=sys.leaves.find(d=>d.family==='GrandService')
const pool=sys.leaves.find(d=>d.label==='Swimming bath')
const inner=sys.leaves.find(d=>d.gate305==='X154')
for(const leaf of [service,pool,inner]){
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
  const descent=[[port+offset,cross,'e'],[port+offset,t,'8'],[2.35,t,'Bath']]
  const routes=[
    [[-5.78,cross,'E'],...descent,[inner.x,t,'Bath'],[inner.x,53.266,'Bath'],[pool.x,53.266,'Bath'],[pool.x,51.08,'Bath']],
    [[6.85,cross,'E'],...descent,[7.36,t,'Bath'],[7.36,61.47,'Bath']]
  ]
  for(const path of routes)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
    const pos={x:route[0][0],y:-route[0][1],level:route[0][2]}
    assert(clear(pos.x,pos.y,pos.level))
    const stages=new Set()
    for(const [x,t,level] of route.slice(1)){
      const dx=x-pos.x,ds=t+pos.y,d=Math.hypot(dx,ds),n=Math.ceil(d/(.022*speed))
      for(let j=0;j<n;j++){
        walk(pos,1,0,Math.atan2(dx,-ds),d/(1.4*speed*n),speed)
        if([index,upper,'8'].includes(pos.level))stages.add(pos.level)
      }
      assert(Math.hypot(pos.x-x,pos.y+t)<.01&&pos.level===level,JSON.stringify({pos,x,t,level}))
    }
    assert.equal(stages.size,3)
    walks++
  }
}
useDoorCollision()

// Measure between real tread tops and the landing or return above.
// A clear nav path alone can hide a solid floor or a low soffit.
const meshes=[]
const bounds=new Box3(new Vector3(head-width-.7,floor(foot,-s,'Bath')-.2,s-width/2-.15),
                      new Vector3(foot+.7,floor(head,-s,'d')+.2,tail+.15))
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
let min=Infinity,probes=0
for(const stair of [index,upper]){
 const [name,lo,hi,c,u,v,,lateral]=nav.stairs[stair]
 const rise=q.levels[hi]-q.levels[lo],n=q.bathRisers[name]
 assert(rise>0&&rise/n<=q.maxRiser)
 for(let i=0;i<n;i++)for(const off of [-.4,0,.4]){
   const step=u+(v-u)*(i+.5)/n,x=lateral?step:c+off,t=lateral?c+off:step,h=floor(x,-t,stair)
   const top=cast(x,h+.3,t,-1,0,.4).point.y
   assert(Math.abs(top-h-rise/(2*n))<.02,[name,i,off,top,h])
   // The new upper flight can look up into the open well. Test that no
   // surface crosses the visitor, even when there is no local ceiling.
   const ray=new Raycaster(new Vector3(x,top+.01,t),new Vector3(0,1,0),0,6)
   const soffit=ray.intersectObjects(meshes,false)[0]
   if(!soffit)assert.equal(stair,upper)
   else{
     assert(soffit.point.y-top>2,[name,i,off,soffit.point.y-top,soffit.object.userData.name])
     min=Math.min(min,soffit.point.y-top)
   }
   probes++
 }
}
// Both cheeks below E Deck should be closed to the unfinished void.
for(const x of [.2,.9])for(const side of [-1,1]){
  const hit=cast(x,floor(x,-s,'e')-.3,s,0,side,1)
  assert.equal(hit.object.userData.name,'shell.chalk')
  assert(Math.abs(hit.distance-width/2)<.002)
}
assert.equal(probes,48)
console.log(walks,'E–F traversals,',probes,'tread clearances, minimum',min.toFixed(3),'m, four cheek checks')
