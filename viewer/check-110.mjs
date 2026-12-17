import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {floor,nav,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {pilotFixtures} from './pilot-fixtures.mjs'

const room=nav.suiteRooms.find(t=>t[0]==='C-80')
const [,a,b,l,r]=room
const fit=pilotFixtures(room)
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
const doors=sys.leaves.filter(d=>['C-80','Communicating C-80','Port bath lobby 80','Port wardrobe 80 fore'].includes(d.label))
assert.equal(doors.length,4)
useDoorCollision(sys.blocks)
try{
 // From inside, reach the communication, bath lobby and wardrobe with the alley door shut.
 const entry=doors.find(d=>d.label==='C-80')
 const x0=Math.round((entry.x-1)*40),s0=Math.round(entry.s*40)
 assert(clear(x0/40,-s0/40,'C'))
 const queue=[[x0,s0]],seen=new Set([x0+1000*s0])
 for(const [X,S] of queue)for(const [dx,ds] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const x=X+dx,s=S+ds,k=x+1000*s
   if(x<=40*l||x>=40*r||s<=40*a||s>=40*b||seen.has(k))continue
   seen.add(k)
   if(clear(x/40,-s/40,'C'))queue.push([x,s])
 }
 for(const d of doors){
   assert(queue.some(([u,v])=>{
     const x=u/40,s=v/40,dx=d.x-x,ds=d.s-s,len=Math.hypot(dx,ds)
     return len<1.35&&Math.hypot(d.hx-x,d.hs-s)>d.w+.26&&
       sys.target({x,y:floor(x,-s,'C')+1.6,z:s},{x:dx/len,z:ds/len},'C')===d
   }),d.label)
   sys.set(d,true)
   for(let i=0;i<=21;i++){
     if(i)sys.advance(1/60)
     for(let j=0;j<=40;j++){
       const x=d.hx+d.dx*d.w*j/40,s=d.hs+d.ds*d.w*j/40
       for(const [,kind,X,S,w,h] of fit)
         assert(Math.abs(x-X)>w/2+.035||Math.abs(s-S)>h/2+.035,d.label+' '+kind)
     }
   }
   assert(clear(d.x,-d.s,'C'),d.label)
   sys.set(d,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}

const file=readFileSync('dist/form/amidships.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
scene.updateMatrixWorld(true)
for(const [,kind,x,s] of fit){
 const parts=[]
 scene.traverse(o=>{
   if(o.isMesh&&o.userData.name.includes('.Cabin26'+kind+'.')){
     o.material.side=DoubleSide
     parts.push(o)
   }
 })
 const z=floor(x,-s,'C')
 function top(dx,ds){
   const hit=new Raycaster(new Vector3(x+dx,z+2,s+ds),new Vector3(0,-1,0),0,2).intersectObjects(parts)[0]
   assert(hit,kind)
   return hit.point.y-z
 }
 assert(top(0,0)>.25,kind)
 if(kind==='Bed')assert(top(0,-.984)>1&&top(0,.984)<.85)
 if(kind==='Sofa')assert(top(-.26,.35)>.8&&top(.12,.35)<.55)
 if(kind==='Vanity')assert(top(0,.226)>1.8&&top(0,0)>.95)
}
console.log('C-80 four door targets and sampled swings, fore bed heads, outboard settee and after vanity passed')
