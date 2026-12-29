// No. 5, immediately forward of F. One swing in the passage, sealed above.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,floor,clear,walk,zone,guidance,ladderTrip,useDoorCollision,travelSpeed,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
const system=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const gate=system.leaves.find(d=>d.gate586==='X1869')
assert(gate&&gate.level==='ER'&&gate.us===1&&gate.turn===1&&Math.abs(gate.w-.765)<.001)
assert.equal(nav.lowerRooms[374][5],gate.label)
const [,u,v,yaw,,level]=views[shortcuts.indexOf('PUMP586')]
assert(level==='ER'&&Math.sin(yaw)<-.99&&Math.abs(v+gate.s)<.0001)
assert.match(zone(0.32,-54.45,level),/pump room/)
assert.match(guidance({x:0.32,y:-54.45,level}),/ballast/)
assert(!clear(.3,-55.45,level))
const [px,ps,width,length]=nav.reserve586
assert.deepEqual([px,ps,width,length],[.18,53.27,.90,.82])
// Keep this a tested reservation only. The lane and the floor remain walkable.
for(let i=0;i<=10;i++)for(let j=0;j<=10;j++)assert(clear(px+width*(i/10-.5),-ps-length*(j/10-.5),level))
const samples=[]
let trips=0,steps=0
useDoorCollision(system.blocks)
try{
 for(let i=0;i<=40;i++){
   const x=-.39+i*.055
   assert(!clear(x,-52.5592,level)&&!clear(x,-56.0092,level))
   const s=52.65+i*.08
   assert(!clear(s<55.02?-.545:-.785,-s,level))
 }
 for(const hz of [20,30,60])for(const speed of [1,3,6]){
   const p={x:u,y:v,level}
   const eye=()=>({x:p.x,y:floor(p.x,p.y,level)+1.55,z:-p.y})
   function to(x,s){
    const dx=x-p.x,dy=-s-p.y,seconds=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(seconds*hz)
    for(let j=0;j<count;j++){
      walk(p,1,0,Math.atan2(dx,dy),seconds/count,speed)
      assert(clear(p.x,p.y,p.level)&&p.level===level)
      assert(Math.abs(p.x-px)>=width/2+.21||Math.abs(-p.y-ps)>=length/2+.21)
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
   cross(1.42)
   to(1.42,54.45);to(0.32,54.45);to(1.42,54.45);to(1.42,gate.s)
   cross(u)
   assert(system.set(gate,true,eye()))
   system.advance(1)
   to(u,53.89);to(2.794,53.89);to(u,53.89);to(u,gate.s)
   assert(system.set(gate,false,eye()))
   system.advance(1)
   // Link the entrance to both ladder feet and to the refitted ash view.
   to(u,53.89);to(2.794,53.89);to(2.794,51.39);to(-6.30,51.39);to(2.794,51.39)
   to(2.794,42.4388);to(-7.04,42.4388);to(7.04,42.4388);to(2.794,42.4388)
   to(2.794,53.89);to(u,53.89);to(u,gate.s)
   trips++
 }
}finally{useDoorCollision(null)}
console.log({steps,trips})
const {check,results}=await import('./check-mesh.mjs')
for(const p of samples)check(p)
for(let i=0;i<=10;i++)for(let j=0;j<=10;j++)check({x:px+width*(i/10-.5),y:-ps-length*(j/10-.5),level})
assert.equal(nav.aux49.filter(([name])=>name==='BallastBilge').length,5)
results()
assert.equal(trips,9)
// Use the same per-region body clearance logic as 531, including closed covers.
const {DoubleSide,Raycaster,Vector3,Box3}=await import('three')
const {MeshBVH,acceleratedRaycast}=await import('three-mesh-bvh')
const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
const {assets}=await import('./sections.js')

const meshes=[]
const bounds=new Box3(new Vector3(-8,-22,41),new Vector3(8,-13,57))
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
for(const [n,x,s,t] of nav.ladders51.filter(([n])=>n===5)){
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
 const S=52.67+j*.072,X=(S<55.02?-.45:-.69)+i*(S<55.02?.084:.092)
 const o=cast(X,S,-19.28,0,1,.5)
 assert(o&&Math.abs(o.point.y+19.07)<.0001,[X,S])
 cover++
}
console.log({count,cover})
assert.equal(count,2898)
assert.equal(cover,1305)

// Check the stepped side and valve handwheel in the geometry.
for(const [x,s] of [[-.545,53.2],[-.785,55.6]]){
 const r=new Raycaster(new Vector3(1.45,-20.35,s),new Vector3(-1,0,0),0,3)
 const hit=r.intersectObjects(meshes,false).find(h=>h.object.userData.name.includes('.PumpRoom578.'))
 assert(hit&&Math.abs(hit.point.x-(x+.035))<.001,[x,s,hit?.point.x])
}
for(let i=0;i<16;i++){
 const a=2*Math.PI*i/16
 const hit=cast(.19+.119*Math.cos(a),54.90,-21.35+1.44+.119*Math.sin(a),1,0,.16)
 assert(hit?.object.userData.name.includes('.Duplex578.')&&Math.abs(hit.point.z-55.049)<.015)
}
const reserve=new Box3(new Vector3(px-width/2,-21.349,ps-length/2),new Vector3(px+width/2,-19.071,ps+length/2))
assert.deepEqual(meshes.filter(m=>m.geometry.boundsTree.intersectsBox(reserve,m.matrixWorld.clone().invert())).map(m=>m.userData.name),[])
assert(!nav.leaves.some(d=>d.level==='ER'&&d.s>70.73&&d.s<73.38&&d.family==='LowerLeaf'))
const data=JSON.parse(readFileSync('docs/spaces/manifest.json'))
assert.deepEqual(data.links.find(r=>r.id==='X1869').spaces,['Hold008','Hold026'])
assert.deepEqual(data.spaces.find(r=>r.id==='Hold026').access,['X1869'])
assert.equal(data.spaces.find(r=>r.id==='Hold007').returnBox[3],-.785)
assert(!data.spaces.find(r=>r.id==='Orlop010').access.includes('X1869'))
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const root=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
assert(root>=0)
const nodes=new Set([root])
for(const i of nodes)for(const j of graph[i].slice(4))nodes.add(j)
assert([...nodes].some(i=>graph[i][2]==='ER'&&Math.hypot(graph[i][0]/10-0.32,graph[i][1]/10-54.45)<.1))
