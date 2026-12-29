// Closed O–P return outside the lining. Verify a moving gate can pass into
// its blind pocket without intersecting the shaft tunnel roof.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,clear} from './walk.js'
const O=194.0836,P=211.4572,C=2.2987,Z=q.levels.AftStore
const movers=[],fixed=[],hull=[],plate=[],guides=[]
const bounds=new Box3(new Vector3(-7,-22,193.95),new Vector3(7,-16.99,P+.1))
for(const stem of ['shell','stern','fine-stern','after','fine-after','stern-deck-hold','after-deck-hold']){
 const b=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   const name=m.userData.name||''
   m.raycast=acceleratedRaycast
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.material.side=DoubleSide
   if(m.parent?.userData.name==='Hull | station loft')hull.push(m)
   if(/^shell\.(Flat570|Hold6)\.deck$/.test(name))plate.push(m)
   if(name.includes('.PlantGate.'))movers.push(m)
   else fixed.push(m)
   if(name.includes('.GateGuide.'))guides.push(m)
 })
}
const ray=(meshes,x,s,z,dx,ds,dy,len)=>new Raycaster(new Vector3(x,z,s),new Vector3(dx,dy,ds),0,len).intersectObjects(meshes,false)
const near=(a,b)=>assert(Math.abs(a-b)<.00004,[a,b])
assert(plate.some(o=>o.userData.name==='shell.Flat570.deck')&&guides.length)
let layers=0,rims=0,pocket=0
for(const side of [-1,1]){
 for(let i=0;i<497;i++){
   const s=i<40?194+.17*(i+.314)/40:194.17+(P-194.17)*(i-40+.327)/457
   const width=ray(hull,0,s,Z,side,0,0,10)[0].distance
   for(const d of [-.0005,.0005]){
     const p=ray(plate,side*(width+d),s,Z+.002,0,0,-1,.004)
     assert.equal(p.length,d<0?1:0,[s,width,d])
     rims++
   }
   for(let j=0;j<61;j++){
     const x=side*width*(j+.423)/61
     const cut=Math.abs(s-O)<.082&&Math.abs(x-C)<.524
     const p=ray(plate,x,s,Z+.002,0,0,-1,.004)
     assert.equal(p.length,cut?0:1,[x,s])
     if(cut){
       const cap=ray(fixed,x,s,-16.995,0,0,-1,.05)[0]
       near(cap.point.y,-17.005)
       pocket++
     }else near(p[0].point.y,Z)
     layers++
   }
   assert(!clear(side*(width-.025),-s,'AftStore'))
 }
}
const gate=nav.leaves.find(d=>d.family==='PlantGate'&&Math.abs(d.s-O)<.001)
assert(gate&&gate.level==='ER')
near(gate.x,C)
const moving=new Box3()
for(const m of movers){
 const p=m.geometry.attributes.position,point=new Vector3()
 for(let i=0;i<p.count;i++){
   point.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   if(Math.abs(point.z-O)<.1)moving.expandByPoint(point)
 }
}
near(moving.min.z,O-.066)
near(moving.max.z,O+.066)
near(moving.min.x,C-.4066)
near(moving.max.x,C+.4066)
near(moving.max.y+gate.lift,-17.14)
const path=moving.clone()
path.max.y+=gate.lift
path.min.y+=.001 // working contact at floor
path.expandByVector(new Vector3(.0001,0,.003))
for(const m of fixed)assert(!m.geometry.boundsTree.intersectsBox(path,m.matrixWorld.clone().invert()),m.userData.name)
for(const x of [C-.40,C,C+.40]){
 for(const s of [O-.066,O,O+.066]){
   near(ray(fixed,x,s,-21.32,0,0,1,4.6)[0].point.y,-17.02)
 }
}
console.log('570 · flat samples, rims, pocket, lifted gate',{layers,rims,pocket,top:path.max.y})
const casing=fixed.filter(m=>m.userData.name==='shell.MachineryRoom.chalk')
let faces=0
for(const sign of [-1,1])for(let j=0;j<47;j++){
 const y=-18.525+j*1.50/47
 for(const x of [C-.40,C,C+.40]){
   const hit=ray(casing,x,O,y,0,sign,0,.1)
   near(hit[0].distance,.074)
   near(hit[1].distance,.082)
   faces++
 }
 for(const s of [O-.06,O,O+.06]){
   const hit=ray(casing,C,s,y,sign,0,0,.54)
   near(hit[0].distance,.516)
   near(hit[1].distance,.524)
   faces++
 }
}
console.log('570 · four closed sleeve sides',faces)
// Try the stair itself and the station interval read from Plate V.
// No nearby staircase or open side landing proves a descent here.
const projected=column=>P-(column-303)*(P-O)/(983-303)
const stairs=nav.stairs.filter(([n,l,h])=>n==='Third class'&&l==='i'&&h==='h')
assert.equal(stairs.length,2)
let flights=0
for(const [n,l,h,x,a,b,width] of stairs){
 for(const [lo,hi] of [[b,a],[projected(656),projected(501)]]){
  for(let i=0;i<71;i++)for(let j=0;j<9;j++){
    const s=lo+(hi-lo)*(i+.43)/71
    const hit=ray(fixed,x+width*((j+.55)/9-.5),s,Z+.1,0,0,1,3)
    assert(hit.some(p=>p.object.userData.name==='shell.Hold6.chalk'&&Math.abs(p.point.y-Z-2.62)<.0001))
    flights++
  }
 }
}
const [,,a,b,,H,u,v,,r]=q.cargo37[5]
let edges=0,heads=0,feet=0,reachable=0
for(const [dx,ds,R,T] of [[-1,0,r,(v-u)/2],[1,0,r,(v-u)/2],[0,-1,(v-u)/2,r],[0,1,(v-u)/2,r]]){
 const limit=Math.floor((T-.45)*10),start=reachable
 for(let i=-limit;i<=limit;i++){
  const x=dx*(R-.32)+Math.abs(ds)*i/10,s=(u+v)/2+ds*(R-.32)+Math.abs(dx)*i/10
  const low=clear(x,-s,'AftStore'),high=clear(x+dx*(.32+.34),-s-ds*(.32+.34),'i')
  edges++
  if(low)feet++
  if(high)heads++
  if(low&&high)reachable++
  const hit=ray(plate,x,s,Z+.08,0,0,1,5)
  assert(hit.some(p=>p.point.y>Z+H))
 }
 assert.equal(reachable-start,dx?21:0,[dx,ds])
}
console.log('570 · passenger stair ceiling probes and nominal hatch endpoints',{flights,edges,heads,feet,reachable})
assert.deepEqual([flights,edges,heads,feet,reachable],[2556,132,42,132,42])
