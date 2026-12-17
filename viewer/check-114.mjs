import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {nav,q,clear,move} from './walk.js'

const file=readFileSync('dist/form/after-deck-hold.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh)return
 const name=o.userData.name
 if(!/^after\.(PumpFlat|FlatSeat114)\./.test(name))return
 o.material.side=DoubleSide
 parts.set(name,o)
})
const tank=q.keel+q.plant.tank-q.levels.ER
let posts=0
function levels(mesh,x,s,...targets){
 const ray=new Raycaster(new Vector3(x,q.levels.ER+2,s),new Vector3(0,-1,0))
 const heights=ray.intersectObject(parts.get('after.'+mesh),false).map(h=>h.point.y-q.levels.ER)
 for(const z of targets)assert(heights.some(v=>Math.abs(v-z)<.001),[mesh,x,s,z,heights])
}
for(const hand of [-1,1]){
 const [x0,a,h,x1,b]=nav.plant.shaftLines.find(([x])=>Math.sign(x)===hand)
 const shaft=s=>Math.abs(x0+(x1-x0)*(s-a)/(b-a))
 const top=h+q.keel-q.levels.ER
 const radius=26.25*.0254/2
 assert(top+radius<1.07&&top+.49<1.24)
 for(const s of [143.32,145.8,146.65,148.39,150.01,151.63,153.48,154.45,156.17,157.48]){
   const wide=s<146.18||s>153.86
   for(const bearing of [144,153,b-.45])assert(Math.abs(s-bearing)>.29+.155)
   const inner=s===143.32?4.79:4.81
   for(const u of wide?[inner,5.86,7.32,9.12]:[inner,5.86]){
     posts++
     for(const d of [-.058,.058])assert(Math.abs(u-shaft(s+d))>radius+.047+.02)
     levels('FlatSeat114.port',u*hand,s,tank,tank+.055,1.03,1.07)
     levels('FlatSeat114.iron',u*hand,s,1.07,1.093,1.217,1.24)
     levels('PumpFlat.iron',u*hand,s,1.24,1.36)
     for(const i of [-1,1])for(const j of [-1,1])
       levels('FlatSeat114.iron',u*hand+i*.069,s+j*.112,tank+.084)
   }
 }
 const p={level:'ER',x:hand*3.87,y:-146.98}
 for(const d of [-1,1]){
   for(let i=0;i<30;i++)move(p,0,d*.05)
   assert(clear(p.x,p.y,p.level)&&Math.abs(p.y+146.98+(d===-1?1.5:0))<.001)
 }
}
assert.equal(posts,60)
console.log('20 bridges, 60 seat stacks, 240 fasteners, shaft clearances and two aisle returns passed')
