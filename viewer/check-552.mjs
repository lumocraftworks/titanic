// The projected shaft is a clearance study. Keep the two approaches separate.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,clear,walk,nav,useDoorCollision,travelSpeed,shortcuts,views} from './walk.js'
import {assets} from './sections.js'
import {doorSystem} from './doors.js'
const meshes=[]
const bounds=new Box3(new Vector3(-8,-22,182),new Vector3(8,-6,195))
for(const part of assets){
 const file=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const ray=(x,s,y,dx,ds,dz,r)=>new Raycaster(new Vector3(x,y,s),new Vector3(dx,dz,ds),0,r).intersectObjects(meshes,false)
const nam=r=>r.object.userData.name||r.object.name

const x=-2.23,s=193.58,sideLo=s-.28,sideHi=s+.28
const at=(u,t,k)=>floor(u,-t,k)
const Z=at(x,s,'E'),H=Z+21.35
assert(Math.abs(H-11.60066)<.0001)
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
for(const id of ['F068','G062','Orlop025','Hold020']){
 const {box:[a,b,l,r]}=atlas.spaces.find(o=>o.id===id)
 assert(a<193.27&&b>=193.97&&l<=-2.58&&r>=-1.88,id)
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const door=sys.leaves.find(d=>d.gate551==='X179')
assert(door&&door.progress===0)
function start(id,k){
 const [,a,b,,,level]=views[shortcuts.indexOf(id)]
 assert.equal(level,k)
 return [a,-b]
}
const path=[start('SHAFT122','ER'),[-1.4,193.5],[-1.4,s],[x,s]]
const pathE=[start('EO551','E'),[-3.429,s],[-2.96,s]]
useDoorCollision(sys.blocks)
try{
 let walks=0,tests=0,low=Infinity
 for(const [k,pts] of [['E',pathE],['ER',path]]){
  for(const reverse of [false,true])for(const hz of [20,30,60])for(const speed of [1,3,6]){
   const list=reverse?[...pts].reverse():pts
   const p={x:list[0][0],y:-list[0][1],level:k}
   for(const [u,t] of list.slice(1)){
     const dx=u-p.x,dy=-t-p.y,dist=Math.hypot(dx,dy)
     const frames=Math.ceil(dist*hz/travelSpeed(speed))
     for(let i=0;i<frames;i++){
      walk(p,1,0,Math.atan2(dx,dy),dist/frames/travelSpeed(speed),speed)
      assert(clear(p.x,p.y,k))
     }
     assert(Math.hypot(p.x-u,p.y+t)<.001,[p.x,p.y,u,t,k])
   }
   walks++
  }
  for(let i=1;i<pts.length;i++){
    const [a,b]=pts[i-1],[c,d]=pts[i],n=Math.ceil(Math.hypot(c-a,d-b)/.02)
    for(let j=0;j<=n;j++)for(const [dx,ds] of [[0,0],[-.21,0],[.21,0],[0,-.21],[0,.21]]){
     const u=a+j*(c-a)/n+dx,t=b+j*(d-b)/n+ds,h=at(u,t,k)
     const base=ray(u,t,h+.08,0,0,-1,.18)
     assert(base.length,[u,t,k])
     const above=ray(u,t,h+.09,0,0,1,3.1)
     assert(above.length,[u,t,k])
     low=Math.min(low,above[0].point.y-h)
     assert(low>2.43)
     tests++
    }
  }
  console.log({k,walks,tests,low})
 }
 assert(walks===36&&tests===2905&&door.progress===0)
}finally{useDoorCollision(null)}
// Side exit on E is still closed, including rails. No shaft in the graph.
const blockers={}
for(let i=0;i<=56;i++)for(let j=0;j<=40;j++){
 const t=sideLo+i*.01,h=at(x,t,'E')+.05+j*.0475
 const hits=ray(-3.06,t,h,1,0,0,.85)
 for(const n of new Set(hits.map(nam)))blockers[n]=(blockers[n]||0)+1
}

assert.deepEqual(blockers,{'shell.iron':114,'shell.chalk':2337,'shell.deck':57})
const boxes=meshes.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name])
const affected=B=>boxes.filter(([box,tree,inv])=>box.intersectsBox(B)&&tree.intersectsBox(B,inv)).map(r=>r[3])
const bx=(l,r,a,b,lo,hi)=>new Box3(new Vector3(l,lo,a),new Vector3(r,hi,b))

// 557. Both full floor returns and the closed casing now occupy the
// original empty reservation. Neither adjacent passage has a landing.
assert.deepEqual(affected(bx(-2.58,-1.88,193.27,193.97,-15.829,-9.89)).sort(),
 ['shell.Casing571.iron','shell.Returns557.chalk','shell.Returns557.deck','shell.Returns557.iron'])
for(const k of ['l','n']){
 const h=at(-2.97,s,k)
 assert(ray(-2.97,s,h+.04,0,0,-1,.09).some(o=>nam(o)==='shell.deck'))
 assert(!clear(x,-s,k))
 const wall=ray(x,s,h+.45,-1,0,0,.72)[0]
 assert(wall&&nam(wall)==='shell.Returns557.iron'&&Math.abs(wall.point.x+2.58)<.001)
 const lining=ray(-2.64,s,h+.45,-1,0,0,.25)[0]
 assert(lining&&Math.abs(lining.point.x+2.863)<.001)
}
// Preserve the channel above the dropped soffit. The full packing
// cannot continue beside the flange, while a thin lip fits behind it.
assert(affected(bx(-2.7704,-1.6896,193.0796,193.27,-16.294,-15.831)).includes('stern.HoldFrame204.iron'))
for(const [a,b,lo,hi] of [[193.0796,193.27,-18.449,-16.296],[193.26,193.27,-16.294,-15.831],[193.27,193.918,-18.449,-16.296]]){
 // Test one millimetre inside the lining and steel faces so
   // float rounding on coincident edges cannot affect the result.
   const box=bx(-2.7694,-1.6906,a+.001,b-.001,lo,hi)
 assert.deepEqual(affected(box),a===193.27?['shell.Casing571.iron']:[])
}

// A symmetric 510 mm tread clips the E finish. Shift 52 mm inboard
// and try a 480 mm tread. These solids are local to this test.
assert(affected(bx(x-.255,x+.255,193.827,193.857,Z-.015,Z+.015)).includes('shell.iron'))
const ladder=[]
for (const u of [x-.188,x+.292])ladder.push(bx(u-.018,u+.018,193.824,193.86,-21.35,Z+1.03))
for(let j=1;j<=39;j++){
 const v=-21.35+H*j/39
 ladder.push(bx(x-.188,x+.292,193.827,193.857,v-.015,v+.015))
}
const fixed=ladder.map(o=>affected(o))

// Rung 30 of the trial now overlaps the solid F Deck return.
assert.deepEqual(fixed.slice(2).flatMap((hits,i)=>hits.map(id=>[i+1,id])),[[30,'shell.Returns557.deck']])
for(const st of fixed.slice(0,2))assert.deepEqual(st.sort(),[
 'shell.Returns557.deck','shell.Returns557.chalk',
 'shell.MachineryRoom.chalk','shell.Hold5.deck','shell.Hold5.chalk','stern.Cold208.chalk'
].sort())
let gap=Infinity,n=0
const groups={}
for(let i=0;i<=580;i++){
 const z=-21.35+i*H/580
 const body=bx(x-.21,x+.21,s-.21,s+.21,z+.001,z+1.82)
 for(const other of ladder){
   assert(!body.intersectsBox(other))
   gap=Math.min(gap,other.min.z-body.max.z)
 }
 for(const k of affected(body))groups[k]=(groups[k]||0)+1
 n++
}

assert(n===581&&gap>.0339)
assert.deepEqual(groups,{'shell.MachineryRoom.chalk':96,'shell.Hold5.deck':91,
 'stern.Cold208.deck':101,'stern.Cold208.chalk':101,'shell.Hold5.chalk':91,
 'shell.Returns557.deck':190,'shell.Returns557.chalk':187})
const traffic={}
for(const h of ['E','ER']){
 const z=h==='E'?Z:-21.35
 const u=h==='E'?-2.96:-1.4
 const contacts={}
 for(let i=0;i<=80;i++){
  const p=u+(x-u)*i/80
  const body=bx(p-.21,p+.21,s-.21,s+.21,z+.025,z+1.82)
  for(const other of ladder)assert(!body.intersectsBox(other))
  for(const k of affected(body))contacts[k]=(contacts[k]||0)+1
 }
 traffic[h]=contacts
}

assert.deepEqual(traffic.ER,{})
assert.deepEqual(traffic.E,{'shell.deck':70,'shell.iron':63,'shell.chalk':55})
function gear(extension){
 const box=bx(-2.58,-1.88,193.27,193.97,-15.829,Z+2.1).expandByScalar(extension)
 box.min.y=-15.829
 return affected(box).filter(id=>id.includes('Saloon'))
}
assert.deepEqual(gear(.153),[])
assert(gear(.154).includes('stern.SaloonGuide.iron'))
console.log('Two closed approaches · 581 vertical poses, 162 side transfers, nominal margin',gap)
