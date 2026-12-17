// Follow the port connection and both aft entrances with the actual door manager.
import {nav,q,walk,travelSpeed,clear,useDoorCollision,floor} from './walk.js'
import {doorSystem} from './doors.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
const [start,end,door,width]=q.court
const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
let trips=0
useDoorCollision(system.blocks)
try{
 for(const gate of ['X788','X789','X367','X368']){
   const d=system.leaves.find(o=>o.gate55===gate)
   assert(!clear(d.x,-d.s,'A'))
   system.set(d,true)
   system.advance(1)
 }
 assert(!clear(door,-start,'A'))
 const paths=[
   [[-door,167.2],[-door,150.62],[-4.24,150.62],[-4.24,134.83]],
   [[door,167.2],[door,start+.6]],
   [[4.24,134.83],[4.24,150.62],[-4.24,150.62],[-4.24,134.83]]
 ]
 for(const path of paths)for(const route of [path,[...path].reverse()])for(const speed of [1,3,6]){
   const p={x:route[0][0],y:-route[0][1],level:'A'}
   assert(clear(p.x,p.y,p.level))
   for(const [x,s] of route.slice(1)){
     const dx=x-p.x,dy=-s-p.y
     assert(!walk(p,1,0,Math.atan2(dx,dy),Math.hypot(dx,dy)/travelSpeed(speed),speed))
     assert(p.level==='A'&&Math.hypot(p.x-x,p.y+s)<.001,JSON.stringify({p,x,s}))
   }
   trips++
 }
}finally{useDoorCollision(null)}

const meshes=new Map()
for(const name of ['after','fine-after']){
 const b=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   meshes.set(o.userData.name,o)
 })
}
let rays=0
function cast(name,x,s,z,dir,length,hit=true){
 const m=meshes.get('after.'+name)
 assert(m,name)
 const ray=new Raycaster(new Vector3(x,z,s),new Vector3(...dir),0,length)
 assert.equal(ray.intersectObject(m,false).length>0,hit,[name,x,s,z].join(' '))
 rays++
}
const up=[0,1,0],aft=[0,0,1]
for(const side of [-1,1]){
 const x=side*door,z=floor(x,-end,'A')
 for(const k of [-1,1])cast('CourtEntry.deck',x+k*width/2,end-.24,z+1,aft,.48)
 for(const dx of [-.75,0,.75])cast('CourtEntry.deck',x+dx,end-.24,z+1,aft,.48,false)
 const h=floor(x,-start,'A')
 cast('Detail.Pediment236.deck',x,start-.32,h+2.54,aft,.35,side<0)
 for(const u of [4.04,7.871]){
   const a=side*u,b=floor(a,-start-.148,'A')
   for(const dx of [-.699,.699])cast('Detail.Lattice236.chalk',a+dx,start,b+1.08,aft,.28)
 }
 for(const u of [4.35,8.17])for(const s of q.courtTables){
   const a=side*u
   cast('Detail.Band236.deck',a+.406,s,floor(a,-s,'A')+.65,up,.12)
   for(const j of [-1,1]){
     const station=s+j*.762,h=floor(a,-station,'A')
     for(const dx of [-.169,.169]){
       cast('Detail.Cane236.deck',a+dx,station,h+.1,up,.14)
       cast('Detail.Cane236.deck',a+dx,station-j*.162,h+.425,up,.14)
     }
   }
 }
}
const H=q.publicA.hearth,base=floor(0,-H,'A')
for(let i=-7;i<=7;i++)cast('Detail.Fire236.iron',i*.066,H-.32,base+.127,up,.03)
for(const u of [-2,-1.3,1.3,2])cast('Detail.Fire236.deck',u,H-.27,base+1.53,aft,.11)
console.log(trips,'directed café and smoking room trials and',rays,'entrance, chair, trellis, table and hearth probes')
