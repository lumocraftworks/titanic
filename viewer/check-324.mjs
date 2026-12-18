import assert from 'node:assert/strict'
import {routes324} from './routes324.js'
import {nav,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'

const marks=nav.sanitary324
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const gates=sys.leaves.filter(o=>o.study===316)
assert.equal(gates.length,5)
const paths=routes324(nav)
assert.equal(paths.length,14)
let walks=0
useDoorCollision(sys.blocks)
try{
 for(const [i,path] of paths.entries()){
   const d=gates[Math.min(i,4)]
   assert(!clear(d.x,-d.s,'d'))
   sys.set(d,true)
   sys.advance(1)
   for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
      const [[x,s,level],...steps]=route.map(v=>[...v])
      const p={x,y:-s,level}
      for(let i=0;steps.length&&i<500;i++)assert(!stepRoute(p,steps,.045,speed).blocked,JSON.stringify([route,p]))
      assert(!steps.length)
      walks++
   }
   sys.set(d,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log(walks,'fixture approach walks')
const b=readFileSync('dist/form/bridge.glb')
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
scene.updateMatrixWorld(true)
const counts=marks.map(()=>0)
let probes=0
scene.traverse(o=>{
 const name=o.userData.name||''
 if(!o.isMesh||!name.includes('.D324'))return
 const kind=name.split('.')[1].slice(4)
 const pos=o.geometry.attributes.position
 for(let n=0;n<pos.count;n++){
  const p=new Vector3().fromBufferAttribute(pos,n).applyMatrix4(o.matrixWorld)
  const i=marks.findIndex(([label,x,s,w,d])=>label.replace(' ','')===kind&&Math.abs(x-p.x)<w/2+.022&&Math.abs(s-p.z)<d/2+.022)
  assert(i>=0,JSON.stringify([kind,p]))
  counts[i]++
  for(const d of gates){
    const dx=(p.x-d.hx)*d.ux,ds=(d.s-p.z)*d.turn*d.ux
    if(dx<-.07||ds<-.07)continue
    assert(Math.hypot(dx,ds)>d.w+.045,JSON.stringify([p,d.label]))
  }
  probes++
 }
})
assert(counts.every(n=>n>0),counts)
console.log(probes,'fitting vertices checked against the five door sweeps')
