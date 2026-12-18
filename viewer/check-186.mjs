import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const schedule=JSON.parse(readFileSync('exterior/openings.json'))
const parts=new Map(),layers=[]
const bounds=new Box3(new Vector3(-12.3,-1,25.79),new Vector3(12.3,2.5,26.19))
for(const zone of ['shell','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   const named=/^shell\.(chalk|deck|iron|B\.Window\.pane|ForwardLeaf\.|B\.Front\.|StairLight\.)|^bridge\.FixedJamb\.ForwardLeaf\./.test(name)
   const local=bounds.intersectsBox(new Box3().setFromObject(o))
   if(!named&&!local)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   if(named)parts.set(name,o)
   if(local)layers.push(o)
 })
}
function hit(group,x,s,h,dx,ds,dy,max=.45){
 const p=new Vector3(x,floor(x,-s,'B')+h,s)
 const ray=new Raycaster(p,new Vector3(dx,dy,ds),0,max)
 ray.firstHitOnly=true
 return ray.intersectObject(parts.get(group),false)[0]?.distance
}
const cabins=nav.forwardCabins.filter(([n])=>!/^B-(?:[1-9]|10)$/.test(n))
assert.equal(cabins.length,50)

let samples=0
const abs=Math.abs
for(const [name,a,b,l,r] of cabins){
 // Sample both slabs independently of furniture. Include the two
 // rectangular landing recesses inside the B-14 and B-15 envelopes.
 for(let i=0;i<16;i++)for(let j=0;j<16;j++){
   const x=l+.1+(r-l-.2)*i/15,s=a+.1+(b-a-.2)*j/15
   const top=hit('shell.chalk',x,s,2.16,0,0,1,.75)
   const low=hit('shell.deck',x,s,.11,0,0,-1,.3)
   assert(abs(top-.41)<.003,[name,x,s,'deckhead',top])
   assert(abs(low-.11)<.001,[name,x,s,'floor',low])
 }
 const leaf=nav.leaves.find(d=>d.label===name)
 const doors=[leaf]
 if(name==='B-42'||name==='B-43')doors.push(nav.leaves.find(d=>d.label==='Wardrobe room · '+(name==='B-42'?'port':'starboard')))
 const hand=Math.sign(l+r)
 const step=name==='B-14'||name==='B-15'
 const wing=nav.forwardReturns284[name]
 const end=name==='B-16'||name==='B-17'
 for(const along of [true,false])for(const sign of [-1,1]){
   const line=along?(sign===-1?l:r):(sign===-1?a:b)
   const edge=abs(line)
   const low=along?a:l,high=along?b:r
   for(let i=0;i<=40;i++){
     const t=low+.10+(high-low-.20)*i/40
     const out=step&&((along&&edge===9.53&&t<27.12)||(!along&&line===a&&abs(t)>8.39))
     // Continue across the outboard returns of B-38/39 and B-42/43.
     // The transverse face at x > 9.53 is sampled in the strip loop.
     const inWing=wing&&along&&edge===9.53&&t>wing[0]&&t<wing[1]
     const axis=inWing?hand*13.36:out?(along?8.39*hand:27.12):end&&along&&edge===13.4?hand*13.398:line
     const x=along?axis:t,s=along?t:axis
     const dx=along?sign:0,ds=along?0:sign
     const door=doors.some(d=>abs((along?d.x:d.s)-axis)<.001&&abs(t-(along?d.s:d.x))<=(d.w+.035)/2+.002)
     for(const h of [.005,.40,1.30,1.72,2.10,2.545]){
       if(door&&h<2.065)continue
       for(const side of [-1,1]){
         // B-16/17 have an unusually deep front wall with a through light.
         const front=end&&!along&&line===26.08
         if(front&&abs(abs(x)-11.86)<.298&&h>1.16&&h<2.13)continue
         // Study 190. At side lights require the outer pane instead
         // of the removed lining. Keep testing both faces of all sills.
         if(along&&abs(axis)>=13.36&&h>.96&&h<1.855&&
            schedule[hand>0?'starboard':'port'].bays.some(([c,w])=>abs(s-c)<w/2)){
           const d=hit('shell.B.Window.pane',x-side*dx*.21,s,h,dx*side,0,0,.41)
           assert(abs(d-.21-side*(13.471-abs(x)))<.001,[name,x,s,h,side,d])
           samples++
           continue
         }
         // The casing face coincides with the boundary.
         const casing=!along&&(line===29.76||line===44.45)&&abs(x)<3.06
         const start=front && side<0 ? .012 : .11
         const pos=side*start-(front&&side<0 ? .18 : 0)
         const d=hit('shell.chalk',x-pos*dx,s-pos*ds,h,dx*side,ds*side,0,.24)
         const want=front||casing?start:start-.042
         assert(abs(d-want)<.001,[name,x,s,h,side,d,want])
         samples++
       }
     }
   }
 }
}
// Verify a single pane from both directions through both stair returns.
// Cast through all three exported layers, including internal frame detail.
for(const hand of [-1,1])for(const side of [-1,1]){
 for(const u of [-.13,0,.13])for(const h of [1.39,1.60,1.88]){
   const x=hand*11.86+u,s=25.99-side*.20
   const ray=new Raycaster(new Vector3(x,floor(x,-s,'B')+h,s),new Vector3(0,0,side),0,.40)
   const hits=ray.intersectObjects(layers,false)
   assert.deepEqual(hits.map(v=>v.object.userData.name),['shell.pane','shell.pane'])
   assert(abs(hits[0].point.z-26+.004*side)<.001)
 }
}
console.log(cabins.length,'forward B rooms,',samples,'wall probes, 36 stair light rays')
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
let returns=0
try{
 for(const [name] of cabins){
   const leaf=doors.leaves.find(d=>d.label===name)
   const {x,s,z,ux,us,w}=leaf
   // The fixed jamb, moving panel and head must close the same opening.
   for(const side of [-1,1])for(const u of [0,-.25,.25,-w/2-.008,w/2+.008]){
     const X=x+ux*u-us*side*.18,S=s+us*u+ux*side*.18
     for(const h of [.008,.24,1.37,1.96,2.035]){
       const material=h<.02?'bridge.FixedJamb.ForwardLeaf.iron':h>2||Math.abs(u)>w/2?
           'bridge.FixedJamb.ForwardLeaf.chalk':'shell.ForwardLeaf.deck'
       const d=hit(material,X,S,h+z-floor(X,-S,'B'),us*side,-ux*side,0,.36)
       assert(d!==undefined,[name,material,side,h,u])
     }
   }
   // Cross one leaf at a time with the remainder closed.
   for(const speed of [1,3,6]){
     const p={x:x-us*.40,y:-s-ux*.40,level:'B'}
     assert(clear(p.x,p.y,p.level),name)
     for(const side of [1,-1]){
       assert(!clear(x,-s,'B'))
       const eye={x:p.x,y:z+1.55,z:-p.y}
       const dir={x:us*side,z:-ux*side}
       assert.equal(doors.target(eye,dir,'B'),leaf,name)
       doors.set(leaf,true)
       doors.advance(1)
       const dt=.8/travelSpeed(speed),n=Math.ceil(dt*30)
       for(let i=0;i<n;i++)walk(p,1,0,Math.atan2(dir.x,-dir.z),dt/n,speed)
       assert(p.level==='B'&&Math.hypot(p.x-x-dir.x*.4,-p.y-s-dir.z*.4)<.001,name)
       doors.set(leaf,false)
       doors.advance(1)
       assert(clear(p.x,p.y,p.level),name)
     }
     returns++
   }
 }
}finally{useDoorCollision(null)}
console.log(returns,'two-way local B door trials')
