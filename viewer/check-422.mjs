import assert from 'node:assert/strict'
import {PerspectiveCamera,Scene,Matrix4} from 'three'
import {doorSystem} from './doors.js'
import {nav,views,shortcuts,floor,clear} from './walk.js'
import {mirrorPool,surface220} from './mirror220.js'
import {projected422,hidden422,masked422} from './sight422.js'

// Include all streamed owners to force competition through cabin walls.
const rows=nav.mirrors220,doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const mirrorHinges=new Map(doors.leaves.filter(d=>d.kind==='wardrobe').map(d=>[d.label,d]))
const group={userData:{plates220:new Set(rows.map(r=>r.owner)),mirrorHinges}}
const manager={live:new Map([['test',group]])},scene=new Scene()
let draws=0
const pool=mirrorPool(scene,rows,manager,{shadowMap:{needsUpdate:true},getRenderTarget(){},setRenderTarget(){},render(){draws++}},nav,doors)
assert(nav.mirrorWalls422.length>600)
for(const n of [36,37]){
 const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf('B'+n)]
 const [,a,b,l,r]=nav.forwardCabins.find(([key])=>key==='B-'+n)
 for(const compact of [false,true]){
   const camera=new PerspectiveCamera(61,compact?390/760:820/550,.035,3500)
   let count=0
   const seen=new Set()
   for(const h of [1.15,1.65])for(let offset=0;offset<36;offset++){
     camera.position.set(x,floor(x,y,k)+h,-y)
     camera.rotation.set(pitch,-yaw+offset*Math.PI/18,0,'YXZ')
     draws=0
     pool.update(camera,true,compact)
     assert(draws<=(compact?1:2))
     assert.equal(draws,scene.children.length)
     for(const face of scene.children){
       const {x:X,z:S}=face.position
       assert(X>l&&X<r&&S>a&&S<b,face.name)
       seen.add(face.name)
       count++
     }
   }
   assert(seen.has('Mirror · Single wardrobe')&&seen.has('Mirror · Single dresser'))
   console.log('B-'+n,compact?'compact':'desktop',count,'selections inside the cabin')
 }
}
// A closed panel screens the opposite dresser, then reveals it on opening.
const doorway=doors.leaves.find(d=>d.label==='B-37')
const panel=surface220(rows.find(r=>r.family==='Single dresser'&&Math.abs(r.center[0]-4.505)<.01&&Math.abs(r.center[2]-40.04)<.01))
panel.panels=[doorway]
const eye={x:5.09,z:43.59}
assert(masked422(eye,panel))
doors.set(doorway,true);doors.advance(1)
assert(!masked422(eye,panel))
const rectangle=surface220({center:[0,0,0],normal:[0,0,1],width:1,height:1})
rectangle.walls=[[-.55,-.45,-1,1]]
assert(hidden422({x:0,z:-1},rectangle))
rectangle.walls[0][3]=0
assert(!hidden422({x:0,z:-1},rectangle))
const identity=new Matrix4()
for(const [x,area] of [[0,.25],[1,.125],[1.51,0]]){
 rectangle.center.x=x
 assert.equal(projected422(rectangle,identity),area)
}

for(const key of ['BGLASS422P','BGLASS422S']){
 const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k))
 for(const h of [1.15,1.65]){
   const camera=new PerspectiveCamera(61,390/760,.035,3500)
   camera.position.set(x,floor(x,y,k)+h,-y)
   camera.rotation.set(pitch,-yaw,0,'YXZ')
   pool.update(camera,true,true)
   assert.equal(scene.children.length,1)
   assert.equal(scene.children[0].name,'Mirror · Single dresser')
   assert(Math.abs(scene.children[0].position.x-Math.sign(x)*4.505)<.001)
 }
}
