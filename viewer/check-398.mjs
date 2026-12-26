// C285. Test the working side of the counter and the aisle behind both chairs.
import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const name='Port barber shop'
const fittings=nav.fit28.filter(row=>row[0]===name)
const glasses=nav.mirrors220.filter(r=>r.family==='Barber glass')
assert.equal(glasses.length,2)
assert.equal(fittings.length,7)
for(const station of [125.55,127.65]){
 const glass=glasses.find(g=>Math.abs(g.center[2]-station)<.001)
 assert(!!glass&&glass.normal[0]===1)
 for(const [style,sign] of [['Barber chair',-1],['Barber counter',1]]){
  const part=fittings.find(f=>f[1]===style&&f[3]===station)
  assert(part&&part[6]===sign&&part[7]===0&&!clear(part[2],-station,'C'))
 }
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const door=sys.leaves.find(d=>d.label===name)
useDoorCollision(sys.blocks)
assert(!clear(door.x,-door.s,'C'))
sys.set(door,true)
sys.advance(1)
const from=[[-4.26,129.7],[-4.26,128.52]]
let trials=0
for(const end of [[-4.26,127.65],[-4.26,125.55],[-4.26,126.60],[-4.26,125.03]]){
 const path=[...from,end]
 if(end[1]===126.60)path.push([-6.02,126.60])
 for(const speed of [1,3,6])for(const line of [path,path.toReversed()]){
  const [[x,s],...rest]=line,pos={x,y:-s,level:'C'}
  const steps=rest.map(([x,s])=>[x,s,'C'])
  for(let i=0;i<1000&&steps.length;i++)
    assert(!stepRoute(pos,steps,i%2?.016:.08,speed).blocked,JSON.stringify({pos,steps}))
  assert(!steps.length)
  trials++
 }
}
useDoorCollision(null)
console.log('Two chairs with facing glasses and',trials,'barber approaches and exits')

// A compact device has one reflection slot. The two glasses use it together.
import {Scene,PerspectiveCamera,Vector3} from 'three'
import {mirrorPool} from './mirror220.js'
import {floor,views,shortcuts} from './walk.js'
const scene=new Scene(),camera=new PerspectiveCamera(61,1.49,.035,3500)
const manager={live:new Map([[1,{userData:{plates220:new Set(nav.mirrors220.map(r=>r.owner))}}]])}
let draws=0
const pool=mirrorPool(scene,nav.mirrors220,manager,{
 shadowMap:{needsUpdate:true},getRenderTarget(){},setRenderTarget(){},render(){draws++}
})
const [,x,y,yaw,pitch]=views[shortcuts.indexOf('CPORTBARBERSHOP')]
for(const h of [1.15,1.65]){
 camera.position.set(x,floor(x,y,'C')+h,-y)
 camera.rotation.set(pitch,-yaw,0,'YXZ')
 pool.update(camera,true,true)
 assert.equal(scene.children.length,1)
 const face=scene.children[0]
 assert.equal(face.name,'Mirror · Barber glass')
 assert.equal(face.geometry.index.count,12)
 face.updateMatrixWorld()
 const pos=face.geometry.attributes.position
 for(let i=0;i<2;i++){
   const center=new Vector3().fromBufferAttribute(pos,4*i)
    .lerp(new Vector3().fromBufferAttribute(pos,4*i+2),.5).applyMatrix4(face.matrixWorld)
   assert(center.distanceTo(new Vector3(...glasses[i].center))<.001)
 }
}
assert.equal(draws,2)
manager.live.clear()
pool.update(camera,true,true)
assert.equal(scene.children.length,0)
console.log('Two disjoint barber reflections in one slot at both eye heights')
