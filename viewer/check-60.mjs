// The refrigeration stack and its actual ER service lane, Study 60.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {q,nav,clear,walk,views,shortcuts} from './walk.js'

const b=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
scene.updateMatrixWorld(true)
function points(name){
 const mesh=scene.children.find(o=>o.userData.name==='after.'+name)
 assert(mesh,name)
 const out=[]
 mesh.traverse(o=>{
   if(!o.isMesh)return
   const v=o.geometry.attributes.position
   for(let i=0;i<v.count;i++)out.push(new Vector3().fromBufferAttribute(v,i).applyMatrix4(o.matrixWorld))
 })
 return out
}
const bounds=name=>new Box3().setFromPoints(points(name))
const base=q.levels.ER,K=q.plant.limits[0]
const standby=bounds('HallStandby.buff'),bed=bounds('HallDuplex.port')
assert(standby.max.x<bed.min.x&&bed.max.x<0)
assert(!clear(-12.77,-135.31,'ER'))
const pump=bounds('BrinePump.port'),evap=bounds('HallRecess.port'),tank=bounds('BrineReturn.iron')
assert(Math.abs(pump.min.y-q.levels.EP-.11)<.001)
assert(pump.min.y>bed.max.y&&tank.min.y>evap.max.y)
assert(tank.min.x<evap.min.x&&tank.max.x>evap.min.x&&tank.max.z<evap.max.z)
assert(bounds('BrineRack.port').max.z<evap.min.z)
// Each pump foot has two distinct outer edges. Each evaporator barrel
// contributes one crown, repeated at both ends of its axis.
function edges(name,height,axis='x'){
 return new Set(points(name).filter(p=>Math.abs(p.y-height)<.001).map(p=>p[axis].toFixed(3))).size
}
assert.equal(edges('BrinePump.port',pump.min.y),6)
assert.equal(edges('HallRecess.port',evap.max.y,'z'),4)
const lane=-11.89
const hardware=['iron','buff','port'].flatMap(m=>points('HallDuplex.'+m))
assert(hardware.every(p=>Math.abs(p.x-lane)>.37))
const [,x,y,,,level]=views[shortcuts.indexOf('HALL')]
for(const speed of [1,3,6]){
 const pos={x,y,level}
 for(const sign of [-1,1]){
   for(let i=0;i<1200&&sign*(pos.y-(sign===-1?-139.85:y))<0;i++){
     walk(pos,sign,0,0,.008,speed)
     assert.equal(pos.level,'ER')
   }
   assert(Math.abs(pos.y-(sign===-1?-139.85:y))<.13)
 }
}
assert(!clear(lane,-K,'ER'))
console.log('Hall standby, four evaporators, three brine pumps, tank elevations and two-way service lane passed')
