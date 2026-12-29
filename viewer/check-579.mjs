// No. 6, immediately forward of E. One swing in the passage, sealed above.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,floor,clear,walk,zone,guidance,ladder,ladderTrip,useDoorCollision,travelSpeed,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
const system=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const gate=system.leaves.find(d=>d.gate579==='X1866')
assert(gate&&gate.level==='ER'&&gate.us===1&&gate.turn===1&&Math.abs(gate.w-.765)<.001)
assert.equal(nav.lowerRooms[372][5],gate.label)
const [,u,v,yaw,,level]=views[shortcuts.indexOf('PUMP579')]
assert(level==='ER'&&Math.sin(yaw)<-.99&&Math.abs(v+gate.s)<.0001)
assert.match(zone(1.14,-37.18,level),/pump room/)
assert.match(guidance({x:1.14,y:-37.18,level}),/return/)
assert(!clear(1.14,-38.04,level))
const samples=[]
let trips=0,steps=0
useDoorCollision(system.blocks)
try{
 for(let i=0;i<=40;i++){
   const x=.39+i*.036
   assert(!clear(x,-35.9856,level)&&!clear(x,-38.6356,level))
   assert(!clear(.285,-36.17-i*.055,level))
 }
 for(const hz of [20,30,60])for(const speed of [1,3,6]){
   const p={x:u,y:v,level}
   const eye=()=>({x:p.x,y:floor(p.x,p.y,level)+1.55,z:-p.y})
   function to(x,s){
    const dx=x-p.x,dy=-s-p.y,seconds=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(seconds*hz)
    for(let j=0;j<count;j++){
      walk(p,1,0,Math.atan2(dx,dy),seconds/count,speed)
      assert(clear(p.x,p.y,p.level)&&p.level===level)
      if(hz===60&&speed===1)samples.push({...p})
      steps++
    }
    assert(Math.hypot(p.x-x,p.y+s)<.001,[p.x,p.y,x,s])
   }
   function cross(x){
     assert(!clear(gate.x,-gate.s,level))
     assert(system.target(eye(),{x:Math.sign(x-p.x),z:0},level)===gate)
     assert(system.set(gate,true,eye()))
     for(let i=0;i<24;i++){system.advance(1/60,eye());assert(clear(p.x,p.y,level))}
     to(x,gate.s)
     assert(system.set(gate,false,eye()))
     for(let i=0;i<24;i++){system.advance(1/60,eye());assert(clear(p.x,p.y,level))}
   }
   cross(1.14)
   to(1.14,37.18);to(1.14,gate.s)
   cross(u)
   assert(system.set(gate,true,eye()))
   system.advance(1)
   to(u,35.70);to(2.794,35.70);to(u,35.70);to(u,gate.s)
   assert(system.set(gate,false,eye()))
   system.advance(1)
   // Return from each ladder foot along the original firing aisle.
   to(u,35.70);to(2.794,35.70);to(2.794,34.8656)
   for(const hand of [-1,1]){
     to(hand*7.04,34.8656)
     const top=ladder(p)
     assert(top&&top.level==='Bunker'&&Math.abs(top.y+33.7956)<.0001)
     const back=ladder(top)
     assert(back.level==='ER'&&Math.hypot(p.x-back.x,p.y-back.y)<1e-5)
     const up=ladderTrip(p,top),down=ladderTrip(top,back)
     for(let k=0;k<=160;k++){
       const [x,h,t]=up.at(k/160),v=down.at(1-k/160)
       assert(Math.hypot(v[0]-x,v[1]-h,v[2]-t)<1e-5)
     }
     to(2.794,34.8656)
   }
   to(2.794,35.70);to(u,35.70);to(u,gate.s)
   trips++
 }
}finally{useDoorCollision(null)}
console.log({steps,trips})
const {check,results}=await import('./check-mesh.mjs')
for(const p of samples)check(p)
results()
assert.equal(trips,9)
// Use the same per-region body clearance logic as 531, including closed covers.
const {DoubleSide,Raycaster,Vector3,Box3}=await import('three')
const {MeshBVH,acceleratedRaycast}=await import('three-mesh-bvh')
const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
const {assets}=await import('./sections.js')

const meshes=[]
const bounds=new Box3(new Vector3(-8,-22,33),new Vector3(8,-13,39))
for(const part of assets){
 const bytes=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function cast(x,s,z,ds,dz,length){
 const r=new Raycaster(new Vector3(x,z,s),new Vector3(0,dz,ds),0,length)
 r.firstHitOnly=true
 return r.intersectObjects(meshes,false)[0]
}


let count=0,cover=0
for(const [n,x,s,t] of nav.ladders51.filter(([n])=>n===6)){
 const start={x,y:-s,level:'ER'},top={x,y:-t,level:'Bunker'}
 const up=ladderTrip(start,top),down=ladderTrip(top,start)
 for(let i=0;i<=160;i++){
   const [a,b,c]=up.at(i/160),[X,H,S]=down.at(1-i/160)
   assert(Math.hypot(X-a,H-b,S-c)<1e-6)
   for(const dx of [-.21,0,.21])for(const ds of [-.21,0,.21]){
     assert(!cast(a+dx,c+ds,b+.04,0,1,1.78),[x,i,dx,ds])
     count++
   }
 }
}
for(let i=0;i<=28;i++)for(let j=0;j<=44;j++){
 const X=.39+i*.053,S=36.10+j*.054
 const o=cast(X,S,-19.28,0,1,.5)
 assert(o&&Math.abs(o.point.y+19.07)<.0001,[X,S])
 cover++
}
console.log({count,cover})
assert.equal(count,2898)
assert.equal(cover,1305)
const data=JSON.parse(readFileSync('docs/spaces/manifest.json'))
assert.deepEqual(data.links.find(r=>r.id==='X1866').spaces,['Hold006','Hold024'])
assert.equal(data.spaces.find(r=>r.id==='Hold005').returnBox[3],.285)
assert(!data.spaces.find(r=>r.id==='Orlop008').access.includes('X1866'))
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const root=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
assert(root>=0)
const nodes=new Set([root])
for(const i of nodes)for(const j of graph[i].slice(4))nodes.add(j)
assert([...nodes].some(i=>graph[i][2]==='ER'&&Math.hypot(graph[i][0]/10-1.14,graph[i][1]/10-37.18)<.1))
