// Study 609. Verify the actual centre run, fitted shaft sleeves,
// packing, seats and both walks against every loaded piece of steel.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {assets,plantRegion} from './sections.js'
import {q,nav,clear,walk,floor,zone,travelSpeed,views,shortcuts,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const near=(x,y,tol=.001)=>assert(Math.abs(x-y)<tol,[x,y,tol])
const line=nav.runs51.find(([[x]])=>x===0)
const {tail,tailRadius,tube,tubeRadius}=nav.centre609
near(line[2],20.5*.0254/2,1e-7)
near(tailRadius,22.5*.0254/2,1e-7)
near(tubeRadius,.343)
near(tail,208.975)
near(tube,atlas.bulkheads.P-.26)
const [,,M]=q.plant.limits
const axis=([[x,a,h],[X,b,H]],s)=>[x+(X-x)*(s+a)/(a-b),q.keel+h+(H-h)*(s+a)/(a-b)]
const volume=new Box3(new Vector3(-7,-22,155),new Vector3(7,-18,217))
const mesh=[],parts=new Map()
for(const name of assets){
 const bytes=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!volume.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   mesh.push(o)
   parts.set(o.userData.name,o)
 })
}
const hit=(group,x,s,h,dx,ds,dh,r)=>new Raycaster(new Vector3(x,h,s),new Vector3(dx,dh,ds),0,r).intersectObjects(group,false)
const shaft='after.ShaftRun.iron',plate='shell.MachineryRoom.chalk'
function probe(key,...args){
 assert(parts.has(key),key)
 return hit([parts.get(key)],...args)[0]
}
const circle=Array.from({length:64},(_,i)=>[Math.cos(i*Math.PI/32),Math.sin(i*Math.PI/32)])
let radial=0,contacts=0,fasteners=0
function profile(s,r,key=shaft){
 const [,z]=axis(line,s)
 for(const [x,h] of circle){
   const d=.50-probe(key,x*.50,s,z+h*.50,-x,0,-h,.50)?.distance
   // 32-sided rod, plus the slope of the shaft in transverse slices.
   near(d,r,.0019)
   radial++
 }
}
for(const s of [156.4,157.6,M-.02])profile(s,line[2],'after.PlantTurbine.iron')
for(const s of [M+.02,162,170,175,178.68,182.65,188.52,193.02,195.10,199.5,207.5])profile(s,line[2])
for(const s of [209.5,210.6,tube-.02])profile(s,tailRadius)
for(const s of [tube+.02,atlas.bulkheads.P,216.2])profile(s,tubeRadius)
for(const t of [180,185.4,191.6]){
 for(const offset of [.735,.815])profile(t+offset,.355,'after.ShaftRun.port')
 profile(t+.775,.285)
 const [,centre]=axis(line,t)
 for(const side of [-1,1]){
   const s=t+side*.25
   const [,z]=axis(line,s)
   const crown=probe('after.ShaftRun.port',0,s,z-.27,0,0,-1,.06).point.y
   near(crown,centre-.30)
   const bottom=probe(shaft,0,s,z,0,0,-1,.30).point.y
   assert(bottom-crown>.034)
   for(let i=0;i<12;i++){
     const a=i*Math.PI/6,s=t+(side>0?.862:.688)
     const [,h]=axis(line,s)
     const p=probe('after.ShaftRun.buff',.316*Math.cos(a),s+side*.04,h+.316*Math.sin(a),0,-side,0,.06)
     near(p?.point.z,s,.001)
     fasteners++
   }
 }
}
// The two plates have four penetrations altogether. Sample just
// inside and just outside the edge and verify overlapping packing.
for(const [letter,,s] of nav.plantGates.slice(-2))for(const run of nav.runs51){
 if(letter==='O'&&run!==line)continue
 for(const side of [-1,1])for(const [a,b] of circle){
   const t=s+side*.065
   const [x,h]=axis(run,t)
   const through=(key,r)=>probe(key,x+a*r,t-side*.022,h+b*r,0,side,0,.044)
   const r=run[2]
   assert(!through(plate,r+.002))
   near(through(plate,r+.010)?.point.z,t)
   near(through((letter==='N'?'after':'stern')+'.Seal161.iron',r+.010)?.point.z,s+side*.05)
   const [X,H]=axis(run,s+side*.135)
   const radius=probe(shaft,X,s+side*.135,H,a,0,b,r+.01).distance
   const packing=probe((letter==='N'?'after':'stern')+'.Seal161.port',X,s+side*.135,H,a,0,b,r+.01).distance
   assert(radius>=packing&&radius-packing<.006,[letter,t,radius,packing])
   contacts++
 }
}
// Check against the actual hub sleeve. The end of the proxy has
// 40 mm axial overlap although the sloping axis is still above it.
const end=-line[1][1]
const barrel=probe('shell.Screw.C.red',.12,end-.1,axis(line,end)[1],0,1,0,.2)
near(end-barrel?.point.z,.04)
for(const [a,b] of circle){
 const h=axis(line,end-.02)[1]
 const radius=probe('shell.Screw.C.red',0,end-.02,h,a,0,b,.7)?.distance
 assert(radius>tubeRadius+.18)
}
// Sweep the surrounding plate, including the join between the port
// wing and centre shaft. Test the inboard edge of the door separately.
let plateTests=0
for(const [letter,x,s,w] of nav.plantGates.slice(-2)){
 const span=letter==='N'?6.82:2.98
 for(const side of [-1,1]){
   const t=s+side*.065
   const cuts=nav.runs51.map(r=>[...axis(r,t),r[2]])
   for(let i=0;i<310;i++)for(let j=0;j<61;j++){
     const u=span*((i+.5)/155-1),h=q.levels.ER+2.72*(j+.5)/61
     if(Math.abs(u-x)<w/2)continue
     if(cuts.some(([X,H,r])=>Math.hypot(u-X,h-H)<r+.01))continue
     const pt=probe(plate,u,t+.015*side,h,0,-side,0,.03)
     near(pt?.point.z,t)
     plateTests++
   }
 }
}
// Even between fittings the raised ER plate is too high to walk
// under the shaft. The same spot is open down to a solid floor.
let bestUnder=0,bestOver=0
for(let i=0;i<=780;i++){
 const s=178.1+i*.02
 const [x,h]=axis(line,s)
 const under=probe(shaft,x,s,h,0,0,-1,.48).point.y
 const above=probe(shaft,x,s,h,0,0,1,.48).point.y
 const bottom=probe('shell.MachineryRoom.port',x,s,under-.01,0,0,-1,2)
 const roof=probe(plate,x,s,above+.01,0,0,1,2.2)
 near(bottom?.point.y,q.levels.ER)
 near(roof?.point.y,q.levels.ER+2.72)
 bestUnder=Math.max(bestUnder,under-bottom.point.y)
 bestOver=Math.max(bestOver,roof.point.y-above)
}
assert(bestUnder<1.1&&bestOver<1.5)
console.log({plateTests,bestUnder,bestOver})
const [,vx,vy,yaw,pitch,k]=views[shortcuts.indexOf('LINE609')]
assert(clear(vx,vy,k)&&plantRegion(nav,k,-vy)==='after')
assert(evidence(zone(vx,vy,k)).links.some(([link])=>link.includes('/n247/')))
for(const h of [1.65,1.15]){
 const seen=hit(mesh,vx,-vy,floor(vx,vy,k)+h,Math.sin(yaw)*Math.cos(pitch),-Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),3)[0]
 assert(seen?.object.userData.name?.includes('.ShaftRun.'))
}
const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
const connected=new Set([root])
for(const i of connected)for(const j of graph[i].slice(4))connected.add(j)
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const boxes=mesh.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name])
const collisions=b=>boxes.filter(([box,tree,inv])=>box.intersectsBox(b)&&tree.intersectsBox(b,inv)).map(r=>r[3])
let walks=0,poses=0
useDoorCollision(doors.blocks)
try{
 for(const hand of [-1,1]){
   const line=nav.plantWalks.find(t=>t[1]?.[0]===hand*.94&&t[1]?.[1]===193.5)
   assert(line)
   const start=graph.findIndex(([x,s,k])=>k==='ER'&&Math.hypot(x/10-hand*.94,s/10-193.5)<.13)
   assert(root>=0&&start>=0&&connected.has(start)===(hand>0))
   const seen=new Set([start])
   for(const i of seen)for(const j of graph[i].slice(4))seen.add(j)
   if(hand<0)assert([...seen].every(i=>graph[i][0]<0&&graph[i][2]==='ER'))
   for(let j=1;j<line.length;j++){
     const [x,s]=line[j-1],[X,S]=line[j]
     const n=Math.ceil(Math.hypot(x-X,s-S)/.01)
     for(let i=0;i<=n;i++){
       const u=x+(X-x)*i/n,t=s+(S-s)*i/n,h=floor(u,-t,'ER')
       assert(clear(u,-t,'ER')&&!clear(0,-t,'ER'))
       const body=new Box3(new Vector3(u-.21,h+.02,t-.21),new Vector3(u+.21,h+1.82,t+.21))
       assert.deepEqual(collisions(body),[],[u,t])
       for(const dx of [-.21,.21])for(const ds of [-.21,.21])
         near(probe('shell.MachineryRoom.port',u+dx,t+ds,h+.05,0,0,-1,.1)?.point.y,h)
       poses++
     }
   }
   for(const speed of [1,3,6])for(const rate of [20,30,60])for(const route of [line,[...line].reverse()]){
     const p={x:route[0][0],y:-route[0][1],level:'ER'}
     for(const [X,S] of route.slice(1)){
       const dx=X-p.x,dy=-S-p.y,dt=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(dt*rate)
       for(let i=0;i<n;i++)walk(p,1,0,Math.atan2(dx,dy),dt/n,speed)
       assert(p.level==='ER'&&p.x*hand>0)
       near(p.x,X)
       near(-p.y,S)
     }
     walks++
   }
 }
}finally{useDoorCollision(null)}
assert.equal(atlas.links.find(r=>r.id==='X325').kind,'proposed')
assert.equal(walks,36)
assert.equal(contacts,512)
assert.equal(fasteners,72)
console.log({radial,contacts,fasteners,walks,poses})
