import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,walk,views,shortcuts,useDoorCollision,travelSpeed,guidance,floor,zone} from './walk.js'
import {doorSystem} from './doors.js'
import {routes330} from './routes330.js'
import {evidence} from './evidence.js'
const {links,spaces}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const stair=spaces.find(o=>o.id==='B028')
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(doors.blocks)
const near=(v,w)=>assert(Math.abs(v-w)<.001,[v,w])
assert.equal(nav.side330.length,2)
for(const [i,[name,a,b,l,r,x,w]] of nav.side330.entries()){
 const [title,X,y,,,level]=views[shortcuts.indexOf(i?'STBD330':'PORT330')]
 assert(title.endsWith(name)&&evidence(title).links.length===2)
 assert(level==='B'&&clear(X,y,level))
 assert.equal(evidence(zone(X,y,level)).links.length,2)
 assert.match(guidance({x:X,y,level}),/locker/)
 near(X,x)
 near(a,stair.box[0])
 near(b+1.14,stair.box[1])
 near(x,(l+r)/2)
 assert(w<r-l&&w>.42)
 const gate=links.find(g=>g.id===(i?'X1388':'X1379'))
 near(gate.points[0][1],b+.57)
 // This model retains a reach-in storage footprint. Preserve both the
 // transverse return and the clear landing beyond each end of the stair.
 for(const s of [a+.1,(a+b)/2,b-.1]){
   assert(!clear(x,-s,'B'))
   assert(clear(Math.sign(x)*3.96,-s,'B'))
 }
 for(const u of [-1.92,1.92])assert(clear(u,-nav.stairs.find(r=>r[0]==='Stewards')[3],'B'))
}
let count=0
for(const path of routes330(nav))for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const pos={x:route[0][0],y:-route[0][1],level:'B'}
 for(const [x,s] of route.slice(1)){
   const dx=x-pos.x,dy=-s-pos.y,t=Math.hypot(dx,dy)/travelSpeed(speed)
   for(let i=0,n=Math.ceil(t*20);i<n;i++)walk(pos,1,0,Math.atan2(dx,dy),t/n,speed)
   assert(pos.level==='B'&&Math.hypot(pos.x-x,pos.y+s)<.001,JSON.stringify({pos,x,s,speed}))
 }
 count++
}
console.log(count+' directed approaches to both stair lockers with accommodation doors shut')
if(process.argv.includes('--mesh')){
 const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
 const {DoubleSide,Raycaster,Vector3}=await import('three')
 const objects=[]
 for(const key of ['shell','amidships']){
   const file=readFileSync('dist/form/'+key+'.glb')
   const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
   scene.updateMatrixWorld(true)
   scene.traverse(o=>{if(o.isMesh){o.material.side=DoubleSide;objects.push(o)}})
 }
 for(const [,a,b,,,x,w] of nav.side330){
   const hit=(u,h)=>new Raycaster(new Vector3(u,floor(x,-b,'B')+h,b+.5),new Vector3(0,0,-1),0,1.75)
     .intersectObjects(objects,false)[0]?.point.z
   // Look into the actual bay, then at the jambs and retaining lips.
   for(const z of [.41,1.04,1.58]){
     assert(Math.abs(hit(x,z)-a-.04)<.015,[x,z,'back'])
     for(const d of [-1,1])assert(Math.abs(hit(x+d*(w/2+.05),z)-b)<.015,[x,z,'jamb'])
   }
   for(const z of [.74,1.32])assert(Math.abs(hit(x,z+.047)-b+.0825)<.02,[x,z,'lip'])
 }
 console.log('22 B Deck mesh rays · both backs, jambs and shelf lips')
}
