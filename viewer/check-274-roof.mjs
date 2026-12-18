import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q,nav,clear,walk,floor,travelSpeed} from './walk.js'
import {glaze219} from './glass219.js'

const near=(v,t,tol=.001)=>assert(Math.abs(v-t)<tol,[v,t])
const [a,b,r]=q.entranceRoof
const centre=(a+b)/2
// Sheet 3, 144 dpi crop (4060,420) to (4680,1150) in points.
const station=x=>92.06+(3712-4060-x/2)*.0508
near(a,station(725),.01)
near(b,station(400),.01)
near(2*r,240*.0254,.01)
const aperture=nav.wells.find(([level])=>level==='T')
near(aperture[2]-aperture[1],8.05,.01)
assert(aperture[2]<b)
assert(clear(-4.2,-62,'T')&&clear(0,-64.92,'T'))
assert(!clear(0,-66.15,'T')&&!clear(3.3,-63.52,'T'))
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
for(const id of [1019,1131,1166]){
  const gate=atlas.links[id-1]
  const [[,s,x]]=gate.points
  assert.equal(gate.kind,'open edge')
  assert(clear(x,-s,'T'),gate.id)
}
for(const id of [1157,1158])assert.equal(atlas.links[id-1].kind,'review')
const paths=[
 [[-8.9,58.23],[-4.2,58.23],[-4.2,64.92],[2.42,64.92]],
 [[8.9,58.23],[4.2,58.23],[4.2,56.68],[3.52,56.68]],
 [[8.9,58.23],[8.9,nav.gym.service],[5.7,nav.gym.service],[5.7,63.46]]
]
let traversals=0
for(const path of paths)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
  const pos={x:route[0][0],y:-route[0][1],level:'T'}
  for(const [x,s] of route.slice(1)){
    const dx=x-pos.x,ds=s+pos.y,n=Math.ceil(Math.hypot(dx,ds)/.06)
    for(let j=0;j<n;j++)walk(pos,1,0,Math.atan2(dx,-ds),Math.hypot(dx,ds)/travelSpeed(speed)/n,speed)
    assert(Math.hypot(pos.x-x,pos.y+s)<.001&&pos.level==='T',JSON.stringify({x,s,pos}))
  }
  traversals++
}
const panes=[]
for(const file of ['shell','bridge']){
  const bytes=readFileSync('dist/form/'+file+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    if(!o.isMesh)return
    if(!/^shell\.(deck|chalk)$|\.Grand\.(Skylight|Cupola\.forward)\./.test(o.userData.name))return
    glaze219(o)
    o.material.side=DoubleSide
    o.geometry.boundsTree=new MeshBVH(o.geometry)
    o.raycast=acceleratedRaycast
    panes.push(o)
  })
}
for(const name of ['shell.Grand.Skylight.glass','bridge.Grand.Cupola.forward.glass']){
  const pane=panes.find(o=>o.userData.name===name)
  assert(pane?.material.transparent&&!pane.material.depthWrite,name)
  const {min,max}=pane.geometry.boundingBox
  near((min.z+max.z)/2,centre)
}
function check(x,s,open){
  const origin=new Vector3(x,floor(x,-s,'T')+3.3,s)
  const ray=new Raycaster(origin,new Vector3(0,-1,0),0,.51)
  const hits=ray.intersectObjects(panes,false)
  assert(hits.length,[x,s])
  assert.equal(hits[0].object.material.transparent,open,[x,s,hits[0].object.userData.name])
  if(open)assert(hits.every(h=>h.object.userData.name==='shell.Grand.Skylight.glass'))
}
for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++){
  check(j*1.131,centre+i*.864,!!(i||j))
  check(j*1.131,centre+i*.864+.35,false)
}
console.log(traversals,'traversals, 44 transmitting fields, centre cap and 45 solid frame probes')
