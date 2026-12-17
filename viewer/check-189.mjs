import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,DoubleSide,Raycaster} from 'three'
import {nav,q,clear,move} from './walk.js'

const file=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(!o.isMesh)return
 o.material.side=DoubleSide
 parts.set(o.userData.name,o)
})
const tank=q.keel+q.plant.tank-q.levels.ER
function levels(mesh,x,s,...targets){
 const ray=new Raycaster(new Vector3(x,q.levels.ER+2.8,s),new Vector3(0,-1,0))
 const heights=ray.intersectObject(parts.get('after.'+mesh),false).map(h=>h.point.y-q.levels.ER)
 for(const z of targets)assert(heights.some(v=>Math.abs(v-z)<.001),[mesh,x,s,z,heights])
}
const tanks=nav.aux49.filter(([n])=>n==='FeedTank'||n==='ControlTank')
assert.equal(tanks.length,4)
for(const [n,x,s,w,l,,rise] of tanks){
 const control=n==="ControlTank",bottom=control?0:tank
 const beam=w/2-.16
 const hand=Math.sign(x),L=q.plant.limits[1]
 assert((s-L)*(n==='FeedTank'?1:-1)>l/2+.16)
 const [x0,a,,x1,b]=nav.plant.shaftLines.find(([X])=>Math.sign(X)===hand)
 for(const t of [s-l/2,s+l/2]){
   const shaft=Math.abs(x0+(x1-x0)*(t-a)/(b-a))
   assert(Math.abs(x)-w/2>shaft+.49)
 }
 for(const u of [-beam,0,beam]){
   const X=x+u
   for(const k of [-1,1]){
     const S=s+k*.452
     levels(control?'PlantPlatforms.port':'PlantFrames.port',X,S,bottom)
     levels('Seat189.iron',X,S,bottom,bottom+.033,rise-.208,rise-.184,rise-.165,rise-.019,rise)
     levels('Seat189.port',X,S,bottom+.033,rise-.208,rise-.165,rise-.019)
     levels(n+'.iron',X,S,rise,rise+1.86)
     for(const i of [-1,1])for(const j of [-1,1])
       levels('Seat189.buff',X+i*.084,S+j*.084,bottom+.061)
   }
 }
 for(const k of [-1,1]){
   levels('Tank189.iron',x+k*.16,s,rise+2.027+.013*Math.cos(Math.PI/8))
   levels('Tank189.port',x+k*(w/2-.01),s+.556,rise,rise+1.86)
 }
 // A plain hatch face between the two ends of the central strap.
 const v=new Vector3(x,q.levels.ER+rise+2.15,s)
 const top=new Raycaster(v,new Vector3(0,-1,0),0,.4)
 const hits=top.intersectObject(parts.get('after.'+n+'.port'),false)
 assert(hits.length>0&&hits.every(h=>h.point.y>=q.levels.ER+rise+1.86-.001))
}
const p={level:'ER',x:4,y:-141.99}
assert(clear(p.x,p.y,p.level))
for(const sign of [1,-1]){
 for(let i=0;i<20;i++)move(p,0,-sign*.025)
 assert(Math.abs(p.y+(sign>0?142.49:141.99))<.001)
}
const eye=new Vector3(p.x,q.levels.ER+1.65,-p.y)
const target=new Vector3(5.97,q.levels.ER+1.09,141.9884)
const hit=new Raycaster(eye,target.sub(eye).normalize(),0,3).intersectObject(scene,true)[0]
assert(hit?.object.userData.name.includes('FeedTank.'),hit?.object.userData.name)
console.log('Four tanks, 12 beams, 24 bed contacts, 96 bolts, eight lid handles and a starboard sightline and return')
