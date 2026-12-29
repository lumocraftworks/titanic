// Inspect exported geometry, including separately streamed interior treatments.
import {assets} from './sections.js'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,q,sheer} from './walk.js'
const schedule=JSON.parse(readFileSync('exterior/openings.json'))
const rows=[]
let wall,skin,portsMesh,counterGlass,counterIron,counterRim
const upperSkin=[]
const add=(group,x,s,z,w,h,status)=>rows.push({group,x,s,z,w,h,status})
// Weld coincident triangle corners across normal splits before finding components.
function inspect(o){
 const group=o.userData.name
 if(group==='shell.CounterLight.glass')counterGlass=o
 if(group==='shell.CounterLight.iron')counterIron=o
 if(group==='shell.CounterRim.port')counterRim=o
 if(group==="shell.chalk")wall=o
 if(["shell.UpperSide.chalk","shell.UpperSide.hull","shell.Sheer.yellow"].includes(group))upperSkin.push(o)
 if(group==="shell.hull")skin=o
 if(group==="shell.Lights.glass")portsMesh=o
 if(!o.isMesh||!(/[.](glass|pane)$/.test(group)||['shell.LoadMark.chalk','shell.SideMark.iron'].includes(group)))return
 const nonWindow=/PermanentWash496|ThirdWash59|BasinMirror|LongTable|KitchenSink|RestaurantService|RackHardware|Lamp|Dining25|Vanity|Detail.Housing|Signal|Gallery(?!55)/.test(group)
 const {index,attributes:{position:p}}=o.geometry
 const parent=new Map(),points=[]
 const find=i=>parent.get(i)===i?i:find(parent.get(i))
 const ids=Array.from({length:p.count},(_,i)=>{
  const pt=new Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
  const id=pt.toArray().map(x=>x.toFixed(5)).join('/')
  points.push(pt)
  if(!parent.has(id))parent.set(id,id)
  return id
 })
 for(let i=0;i<index.count;i+=3){
  const root=find(ids[index.getX(i)])
  for(let j=1;j<3;j++)parent.set(find(ids[index.getX(i+j)]),root)
 }
 const boxes=new Map()
 ids.forEach((id,i)=>{
  const k=find(id)
  if(!boxes.has(k))boxes.set(k,new Box3())
  boxes.get(k).expandByPoint(points[i])
 })
 for(const box of boxes.values()){
  const {x,y,z}=box.getCenter(new Vector3()),size=box.getSize(new Vector3())
  add(group,x,z,y,Math.max(size.x,size.z),size.y,nonWindow?'other glass':'component')
 }
}
for(const file of assets.map(name=>name+'.glb').sort()){
 const b=readFileSync('dist/form/'+file)
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(inspect)
}
const near=(a,b,t=.001)=>Math.abs(a-b)<t
for(const [side,k] of [['port',-1],['starboard',1]]){
 const {ports,bays}=schedule[side]
 const same=rows.filter(r=>r.x*k>0)
 const hull=same.filter(r=>['shell.Lights.glass','shell.CabinReveal.pane'].includes(r.group))
 const match=(group,s,z)=>same.filter(r=>r.group===group&&near(r.s,s)&&(z===undefined||near(r.z,z)))
 for(const [s,h,d] of ports){
  const z=sheer(s)+h
  const lights=hull.filter(r=>near(r.s,s)&&near(r.z,z))
  // Retain the historical IDs of the misread symbols without counting them as panes.
  if(s===91.5&&h===-12.08||s===140.35&&h===-12.39){
   assert.equal(lights.length,0)
   const found=s===91.5?match('shell.LoadMark.chalk',92.06,q.keel+34.5*.3048-.0254):match('shell.SideMark.iron',s,z)
   assert.equal(found.length,1)
   Object.assign(found[0],{status:'profile mark',mark:s===91.5?.3048:d,sourceStation:s})
   continue
  }
  if(s===55.7&&h===-5.39){
   assert.equal(lights.length,0)
   add(side+'.landing',null,s,z,d,d,'suppressed')
   continue
  }
  assert.equal(lights.length,1,side+' '+s+' '+h)
  const r=lights[0]
  assert.equal(r.status,'component')
  r.mark=d
  r.status=r.group.endsWith('pane')?'through':'surface'
  if(s>60&&s<107&&h>-4.7&&h<-4.05){
   const [[u,g]]=ports.filter(([t,y])=>near(s,t,.06)&&y>-3.95&&y<-3.3)
   const panel=match('shell.SaloonLights.glass',(s+u)/2,(z+sheer(u)+g)/2)
   assert.equal(panel.length,1)
   panel[0].status='stacked pair'
  }
  if(s>154.9&&s<175.76&&h>-4.6&&h<-4){
   const panel=match('shell.Second.DiningLight.glass',s,z)
   assert.equal(panel.length,1)
   panel[0].status='single aligned'
  }
 }
 assert(hull.every(r=>r.status!=='component'))
 const frames=same.filter(r=>r.status==='stacked pair').sort((a,b)=>a.s-b.s)
 assert.equal(frames.length,28)
 for(let i=1;i<frames.length;i++)assert(frames[i].s-frames[i-1].s>(frames[i].w+frames[i-1].w)/2+.119)
 for(const [s,w] of bays){
  const [a,,b]=q.privateB
  const mid=79.84+w/2<s&&s<136.20-w/2
  const through=mid||(26.08+w/2<s&&s<55.70-w/2)
  const pane=match(a<s&&s<b?'shell.Utley.glass':through?'shell.B.Window.pane':'shell.B.Window.glass',s)
  if(through)assert.equal(match('shell.InnerLight.glass',s).length,0)
  assert.equal(pane.length,1,side+' B '+s)
  assert(near(pane[0].w,w))
  pane[0].status='B bay'
 }
 for(const s of q.coveredLights)add(side+'.C.CoveredLights',null,s,null,.78,.86,'open frame')
 for(const [start,n] of [[30.1,13],[48.87,29]])for(let i=0;i<n;i++)assert.equal(match('shell.Sash.pane',start+i*1.3716).length,1)
 for(const s of [q.wingCab-.96,q.wingCab+.96])add('T.wing',k*13.22,s,null,.783,.877,'open frame')
 add('T.wing',k*14.08,q.wingCab,null,.783,.877,'open frame')
}
for(let i=-4;i<=4;i++)add('T.shelter',i*.925,19.82,null,.846,1.05,'open frame')
for(let i=-2;i<=2;i++)add('T.wheelhouse',i*.93,24,null,.788,.97,'open frame')
wall.material.side=DoubleSide
wall.geometry.boundsTree=new MeshBVH(wall.geometry)
wall.raycast=acceleratedRaycast
for(const r of rows){
 const {x,s,z,w,h,group}=r
 if(!/^shell\.(Cabin|GrandBay|Saloon|Reading|Lounge|B\.Window|RestaurantWindow|Verandah|SaloonLights|Second\.DiningLight|Second\.PictureWindow)\.glass$|^shell\.(Officers|SuiteLight|Gymnasium|GymAft)\.pane$/.test(group))continue
 const dir=Math.sign(x)*(/RestaurantWindow|SaloonLights|Second\./.test(group)?1:-1)
 let visible=0
 for(const u of [-.24,.24])for(const v of [-.2,.2]){
  const ray=group==='shell.GymAft.pane'?new Raycaster(new Vector3(x+u*w,z+v*h,s+.2),new Vector3(0,0,-1),0,.4):
    new Raycaster(new Vector3(x-dir*.20,z+v*h,s+u*w),new Vector3(dir,0,0),0,group.endsWith('.pane')?.4:.199)
  if(!ray.intersectObject(wall).length)visible++
 }
 r.probes=visible
 assert.equal(visible,4,group+' '+s)
}
// Studies 190, 194 and 198. Confirm both faces of the lining are cut.
// Permanent opening check for the raised A promenade sashes. Check 219
// covers the separately streamed fittings at seated and standing heights.
for(const r of rows.filter(r=>r.group==='shell.Sash.pane')){
 r.probes=0
 for(const u of [-.22,.22])for(const v of [-.23,.23]){
   const ray=new Raycaster(new Vector3(r.x-.21,r.z+v*r.h,r.s+u*r.w),new Vector3(1,0,0),0,.42)
   assert(!ray.intersectObject(wall).length,r.s)
   r.probes++
 }
}
// Study 289. A side jambs and front wall are orthogonal. Probe through
// the lining from both faces, clear of the centre mullion and transom.
const forwardA=rows.filter(r=>['shell.Cabin.pane','shell.A.Front.pane'].includes(r.group))
assert.equal(forwardA.length,46)
for(const r of forwardA){
 const front=r.group==='shell.A.Front.pane'
 r.probes=0
 for(const u of [-.15,.15])for(const v of [-.18,.18])for(const side of [-1,1]){
   const dx=front?0:Math.sign(r.x)*side,ds=front?-side:0
   const ray=new Raycaster(new Vector3(r.x-.165*dx+(front?u:0),r.z+v,r.s-.165*ds+(front?0:u)),new Vector3(dx,0,ds),0,.33)
   assert(!ray.intersectObject(wall).length,[r.group,r.x,r.s,u,v])
   r.probes++
 }
 r.status='through'
}
// 627. The forward C bulkhead is shared by the well and all eight cabins.
const front627=rows.filter(r=>r.group==='shell.CabinFront627.pane')
assert.equal(front627.length,8)
for(const r of front627){
 r.probes=0
 for(const u of [-.23,.23])for(const v of [-.22,.22])for(const side of [-1,1]){
  const ray=new Raycaster(new Vector3(r.x+u*r.w,r.z+v*r.h,r.s-.10*side),new Vector3(0,0,side),0,.20)
  assert(!ray.intersectObject(wall).length,[r.x,r.s,u,v])
  r.probes++
 }
 r.status='through'
}
const sides=rows.filter(r=>r.group==='shell.B.Window.pane')
assert.equal(sides.filter(r=>r.s<55.70).length,32)
assert.equal(sides.filter(r=>r.s>79.84&&r.s<136.2).length,55)
assert.equal(sides.length,87)
for(const r of sides){
 r.probes=0
 for(const u of [-.24,.24])for(const v of [-.2,.2]){
   const k=Math.sign(r.x)
   const ray=new Raycaster(new Vector3(r.x-.30*k,r.z+v*r.h,r.s+u*r.w),new Vector3(k,0,0),0,.40)
   assert(!ray.intersectObject(wall).length,[r.group,r.s,u,v])
   r.probes++
 }
}
// Study 182. Probe both wall faces along the normals of the forward
// and stair-side panes. The wall and glass live in the permanent shell.
for(const r of rows.filter(r=>/^shell[.](B[.]Front|StairLight)[.]pane$/.test(r.group))){
 const side=r.group.includes('StairLight')
 r.probes=0
 for(const u of [-.24,.24])for(const v of [-.2,.2]){
   const ray=side
     ?new Raycaster(new Vector3(r.x-.18*Math.sign(r.x),r.z+v*r.h,r.s+u*r.w),new Vector3(Math.sign(r.x),0,0),0,.32)
     :new Raycaster(new Vector3(r.x+u*r.w,r.z+v*r.h,r.s+.18),new Vector3(0,0,-1),0,.32)
   assert(!ray.intersectObject(wall).length,[r.group,r.s,u,v])
   r.probes++
 }
}
for(const r of rows.filter(r=>/\.(DiningLights|ShelterLights)\.glass$/.test(r.group))){
 const hits=rows.filter(o=>o.status==='surface'&&o.x*r.x>0&&near(o.s,r.s)&&near(o.z,r.z))
 assert.equal(hits.length,1,r.group+' '+r.s)
 r.status='single aligned'
}
for(const r of rows.filter(r=>r.group==='shell.RestaurantWindow.glass')){
 assert(rows.some(o=>o.status==='B bay'&&o.x*r.x>0&&near(o.s,r.s)&&near(o.w,r.w)))
 r.status='B inner'
}

console.log('Wall probes',Object.entries(Object.groupBy(rows.filter(r=>r.probes!==undefined),r=>r.probes)).map(([g,a])=>g+' '+a.length))
for(const r of rows.filter(r=>r.group.endsWith('.Salon.Sash.glass'))){
 const hits=rows.filter(o=>/^shell\.(Saloon|Reading|Lounge)\.glass$/.test(o.group)&&near(r.s,o.s)&&o.x*r.x>0)
 if(hits.length===1){
  assert(near(hits[0].w,r.w))
  r.status='A inner'
 }else{
  const outline=r.s<90?q.readingBay:q.loungeBays
  const i=outline.findIndex(([s])=>s>r.s)
  assert(i>0)
  const [a,l]=outline[i-1],[b,h]=outline[i]
  const length=Math.hypot(b-a,h-l)
  assert(near(Math.abs(r.x),(l+h)/2-.041*(b-a)/length))
  assert(near(r.s,(a+b)/2+.041*(h-l)/length))
  r.status='A bevel or flat'
 }
}
for(const mesh of [skin,...upperSkin,portsMesh]){
 mesh.material.side=DoubleSide
 mesh.geometry.boundsTree=new MeshBVH(mesh.geometry)
 mesh.raycast=acceleratedRaycast
}
// Approach along the local normal around the counter. Both the aft-facing
// panes and those turning onto the quarters must be visible through steel.
const counter=rows.filter(r=>r.group==='shell.CounterLight.glass')
assert.equal(counter.length,8)
for(const mesh of [counterGlass,counterIron,counterRim])mesh.material.side=DoubleSide
for(const [x,drop,diameter] of schedule.counter56){
 const glazed=drop<1,mesh=glazed?counterGlass:counterIron
 const points=mesh.geometry.attributes.position
 const box=new Box3(),rim=[]
 for(let i=0;i<points.count;i++){
  const v=new Vector3().fromBufferAttribute(points,i).applyMatrix4(mesh.matrixWorld)
  if(Math.abs(v.x-x)<.3){box.expandByPoint(v);rim.push(v)}
 }
 const centre=box.getCenter(new Vector3()),span=box.getSize(new Vector3())
 assert(!box.isEmpty()&&near(centre.x,x,.06)&&near(span.y,.8*diameter))
 assert(near(sheer(centre.z)-centre.y,drop,.05))
 // The lower recesses rake forward. Probe perpendicular to their actual
 // faces, using the two diameters instead of a horizontal bounding box.
 const diameterVector=k=>{
  const sorted=rim.toSorted((a,b)=>a[k]-b[k])
  return sorted.at(-1).clone().sub(sorted[0])
 }
 const across=diameterVector('x').normalize()
 const normal=across.clone().cross(diameterVector('y')).normalize()
 assert(normal.z>0)
 const up=normal.clone().cross(across)
 const tests=[[0,0],[.24,0],[-.24,0],[0,.24],[0,-.24]]
 for(const [u,v] of tests){
  const start=centre.clone().addScaledVector(normal,.6).addScaledVector(across,u*diameter).addScaledVector(up,v*diameter)
  const hit=new Raycaster(start,normal.clone().negate(),0,.8).intersectObjects([mesh,counterRim,...upperSkin])[0]
  assert(hit?.object===mesh,'counter obstruction at '+x+' '+u+' '+v)
 }
 if(glazed){
  const r=counter.find(r=>near(r.x,centre.x))
  assert.equal(r.status,'component')
  Object.assign(r,{status:'counter recess',mark:diameter,probes:tests.length})
 }
}
for(const r of rows.filter(o=>o.status==='surface')){
 const k=Math.sign(r.x)
 r.probes=0
 for(const [u,v] of [[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]]){
  const ray=new Raycaster(new Vector3(18*k,r.z+v*r.h,r.s+u*r.w),new Vector3(-k,0,0),0,18)
  const glass=ray.intersectObject(portsMesh)[0],steel=ray.intersectObjects([skin,...upperSkin])[0]
  if(glass&&(!steel||steel.distance>glass.distance))r.probes++
 }
 assert.equal(r.probes,5,'steel at '+r.s)
}
// All large stateroom lights now have through cuts.
const fitted=rows.filter(r=>r.status==='through'&&r.mark>.6)
assert.equal(fitted.length,131)
for(const r of fitted)assert(near(r.w,.4318)&&near(r.h,.5588))
assert.equal(rows.filter(o=>/^shell\.Gym.*\.pane$/.test(o.group)&&o.probes===4).length,7)
const smoke=rows.filter(r=>r.group.endsWith('.Salon.PictureWindow.glass'))
assert.equal(smoke.length,32)
for(const r of smoke){
 const mate=smoke.filter(o=>o!==r&&near(Math.hypot(o.x-r.x,o.s-r.s),.064)&&near(o.z,r.z))
 assert.equal(mate.length,1)
 r.status='A paired face'
}
const tally=Object.fromEntries(Object.entries(Object.groupBy(rows,r=>r.status)).map(([g,a])=>[g,a.length]))
console.log(tally)
assert.equal(rows.filter(r=>r.group.includes('ThirdWash59')&&r.status==='other glass').length,nav.thirdWash59.length)
assert.equal(tally.through,170+46+8)
assert.equal(tally.surface,1037)
assert.equal(tally['profile mark'],3)
assert.equal(tally['counter recess'],8)
assert.equal(tally['B bay'],140)
assert.equal(tally['single aligned'],75)
assert.equal(tally['A inner'],20)
assert.equal(tally['A bevel or flat'],18)
assert.equal(tally['B inner'],21)
// Source families for the former unclassified remainder. These identify
// the comparative study, not the provenance of every individual pane.
const families=[
 [/GrandBay|GrandEnd|Grand[.]Skylight/,'sprint274','forward staircase'],
 [/^shell[.]Sash[.]pane$/,'sprint219','enclosed promenade'],
 [/Grand[.]Cupola/,'sprint14','dome envelope'],
 [/Hatch1|EngineLight|PoopLight|FanLight/,'foredeck','deck light'],
 [/Galley[.]Suction/,'sprint24','disputed galley light'],
 [/Glazed55|Screen55|Gallery55/,'sprint55','operable public screen'],
 [/CourtEntry|ParkLight|ParkVent|CourtArch|Verandah/,'sprint16','court joinery'],
 [/Gym/,'sprint31','gymnasium'],
 [/^shell[.](B[.]Front|StairLight)[.]pane$/,'sprint182','forward B fixed lights'],
 [/InnerLight|^shell[.]pane$/,'sprint40','B interior light'],
 [/GrandLobby/,'sprint101','forward boarding pair'],
 [/GrandEntry/,'sprint35','paired entrance · light face'],
 [/GrandEntrance/,'sprint18','entrance or gym'],
 [/Second[.]PictureWindow/,'sprint23','second class sash'],
 [/SuiteLeaf|LobbyLeaf|SuiteLight|BPartition/,'sprint30','suite joinery'],
 [/Salon[.]DoorLeaf|Salon[.]Drum/,'sprint20','public room screen'],
 [/Lounge|Saloon|Reading/,'sprint20','A frontage'],
 [/Hospital616/,'sprint616','forward well · barred hospital light'],
 [/Officers/,'sprint32','officers’ house'],
 [/Front|Cabin|DoorLights|A[.]Door/,'skin','elevation treatment'],
 [/^shell[.]glass$/,'raised-decks','mixed raised glazing']
]
assert.equal(rows.filter(o=>o.group==='shell.SuiteLight.pane'&&o.probes===4).length,14)
assert.equal(rows.filter(o=>o.group==='shell.Officers.pane'&&o.probes===4).length,19)
// The round lights now have one through pane, checked from both faces in check-53.
for(const d of nav.leaves.filter(d=>d.roundLight||['Screen55','Glazed55','Gallery55'].includes(d.family))){
 const faces=rows.filter(r=>r.group.endsWith('.'+d.family+(d.roundLight?'.pane':'.glass'))&&
   Math.hypot(d.s-r.s,d.x-r.x)<.25&&Math.abs(d.z+d.h*.75-r.z)<.42)
 assert.equal(faces.length,d.family==='Gallery55'?2:1,d.family+' '+d.label)
}
for(const [name,count] of [['InnerLight.glass',0],['StairLight.pane',6],['B.Front.pane',6],['pane',2]])
 assert.equal(rows.filter(r=>r.group==='shell.'+name).length,count)
assert.equal(rows.filter(r=>r.group==='shell.Sash.pane').length,84)
assert.equal(tally.component,289+84-7+2)
// Retain the coordinates of superseded observations in the public ledger.
// Window numbers are cited by the port surveys. Keep relocated assemblies in
// their original slots, record removals, and append newly observed lights.
const slots=new Map()
function relocate(id,group,s,x){
 const pairs=rows.filter(r=>r.group===group&&near(s,r.s)&&near(x,r.x,.008))
 assert.equal(pairs.length,1,group+' '+s+' '+x)
 slots.set(id,pairs[0])
}
function retire(id,group,s,x,z,w=.8,h=1.56){
 slots.set(id,{group:'former.'+group,s,x,z,w,h,status:'retired'})
}
for(const [id,s] of [[568,57.28],[586,59.1],[616,62.75],[633,64.60]]){
 relocate(id,'shell.GrandBay.glass',s,-8.685)
 relocate(id+1,'shell.GrandBay.glass',s,8.685)
}
relocate(588,'bridge.Grand.Cupola.forward.glass',60.095,0)
relocate(680,'shell.A.Door.pane',65.835,-7.62)
relocate(681,'shell.A.Door.pane',65.765,7.60)
for(const [id,s,z] of [[658,60.70,2.759],[702,64.36,2.692],[731,66.20,2.667],[761,68.94,2.638]]){
 retire(id,'Saloon',s,-6.821,z)
 if(s<65.8){
  retire(id+1,'Sash',s,6.669,z)
  retire(id+2,'Saloon',s,6.821,z)
 }
}
retire(794,'Saloon',71.7,-5.071,2.616)
retire(830,'Saloon',74.42,-5.071,2.587)
relocate(732,'amidships.Salon.Sash.glass',66.65,6.669)
relocate(733,'shell.Saloon.glass',66.65,6.821)
retire(548,'InnerLight',49.1,-13.335,.041,.5,.895)
retire(549,'InnerLight',49.1,13.335,.041,.5,.895)
for(const [l,r,s,z] of [[1132,1135,99.3,-.557],[1171,1174,103,-.572],[1208,1209,106.6,-.586],[1301,1302,118.5,-.591]]){
 retire(l,'InnerLight',s,-13.299,z,.5,.895)
 retire(r,'InnerLight',s,13.299,z,.5,.895)
}
// 580. Move both pairs aft while preserving the outboard pair and the intervening hull IDs.
for(const [id,x] of [[67,-1.60],[68,1.60],[77,-.71],[78,.71]])relocate(id,"shell.Hatch1.glass",-12.38,x)
relocate(2047,'shell.GrandEnd.glass',65.873,-5.61)
relocate(2048,'shell.GrandEnd.glass',65.873,-4.10)
relocate(2049,'shell.Grand.Skylight.glass',60.095,0)
// Preserve thirteen corresponding pairs and every existing front ID.
// Keep the two old expansion-cover marks as retired evidence. Give the
// enclosed light and the four aft pairs fresh IDs at the end of the list.
const ids289=[2050,359,366,386,405,419,432,439,454,470,488,497,506,519,2052,2054,2056,2058]
for(const [i,s] of nav.house289.lights.entries())for(const j of [0,1])
 relocate(ids289[i]+j,'shell.Cabin.pane',s,j?9.551:-9.551)
for(const [i,x] of [1.13,2.68,3.56,5.99,7.58].entries()){
 relocate(302-i,'shell.A.Front.pane',22.079,-x)
 relocate(303+i,'shell.A.Front.pane',22.079,x)
}
for(const j of [0,1])retire(536+j,'Cabin',47.97,j?9.551:-9.551,2.933,.64,.993)
// Study 325. Retain the seven obsolete mirror copies as review records.
for(const [id,s,x,z] of [
 [1252, 111.5, 5.021, 2.345],
 [1267, 113.6, 5.021, 2.347],
 [1278, 115.6, 5.021, 2.352],
 [1328, 121.2, 7.221, 2.354],
 [1363, 123.35, 7.221, 2.359],
 [1382, 125.45, 7.221, 2.364],
 [1403, 127.5, 7.221, 2.369]
])retire(id,'Lounge',s,x,z,1.19,1.59)
// Append the recessed hospital pair without shifting any earlier light IDs.
for(const [id,x] of [[2060,-1.0668],[2061,1.0668]])relocate(id,'shell.Hospital616.pane',-.8382,x)
// 623. Append the four recovered pairs ahead of the C shell doors.
for(const [i,s] of q.coveredLights.slice(0,4).entries()){
 relocate(2062+2*i,'port.C.CoveredLights',s,null)
 relocate(2063+2*i,'starboard.C.CoveredLights',s,null)
}
for(const [i,feet] of [7,14,28,35].entries())for(const k of [-1,1])
 relocate(2070+2*i+Number(k<0),'shell.CabinFront627.pane',15.24,k*feet*.3048)
const moved=new Set(slots.values())
const ordered=rows.filter(r=>r.status!=='other glass'&&!moved.has(r)).sort((a,b)=>(a.sourceStation??a.s)-(b.sourceStation??b.s)||a.x-b.x||a.z-b.z)
for(const [id,r] of [...slots].sort(([a],[b])=>a-b))ordered.splice(id-1,0,r)
const lines=['band,side,station_m,x_m,z_m,span_m,rise_m,profile_diameter_m,group,check,clear_probes,study,review_family']
const fmt=v=>v==null?'':v.toFixed(3)
for(const r of ordered){
 const {group,x,s,z,w,h,status,mark,probes}=r
 const side=x==null?group.split('.')[0]:Math.abs(x)<.001?'centre':x<0?'port':'starboard'
 const height=z-sheer(s)
 const band=z==null?group.match(/(?:^|\.)(T|A|C)\./)[1]:
   height>=5.6388?'T+':height>=2.7432?'A':height>=0?'B':height>=-2.7432?'C':
   height>=-5.64?'D':height>=-8.4?'E':height>=-11?'F':'G'
 const ref=group.endsWith('.C.CoveredLights')&&s<166?[null,'sprint623','covered promenade ahead of shell doors']:
   group==='former.Lounge'?[null,'sprint325','unsupported starboard copy of port gallery']:
   group==='former.Cabin'?[null,'sprint289','former sash at expansion cover']:
   front627.includes(r)?[null,'sprint627','forward well · C Deck cabin front']:
   forwardA.includes(r)?[null,'sprint289','A Deck forward house · local fit']:
   group==='former.InnerLight'?[null,near(s,49.1)?'sprint284':near(s,118.5)?'sprint280':'sprint276','superseded lining']:
   status==='retired'&&s>70&&s<75.4?[null,'sprint295','open promenade beside casing']:
   status==='retired'&&(x>0||s<65.8)?[null,'sprint274','superseded gallery frame']:
   status==='retired'?[null,'sprint268','open promenade · superseded frame']:
   group==='shell.B.Window.pane'&&(near(s,124)||near(s,135.9))?[null,'sprint198','B stepped reveal trial']:
   group==='shell.B.Window.pane'&&s>=110.3&&s<=118.5?[null,'sprint280','B bank beside narrow compartment']:
   group==='shell.B.Window.pane'&&s>79.84?[null,'sprint194','B cabin through light']:
   79.84<s&&s<136.2&&['shell.B.Window.glass','shell.InnerLight.glass'].includes(group)?
     [null,'sprint194','backed · partition or trim conflict']:
   group==='shell.B.Window.pane'&&s>46.79?[null,'sprint284','forward B returns and cross passage']:
   group==='shell.B.Window.pane'?[null,'sprint190','forward B through light']:
   status==='counter recess'?[null,'sprint56','counter glazing']:status==='component'?families.find(([re])=>re.test(group)):null
 if(status==='component')assert(ref,group)
 lines.push([band,side,fmt(s),fmt(x),fmt(z),fmt(w),fmt(h),fmt(mark),group,status,probes,ref?.[1],ref?.[2]].join(','))
}
const csv=lines.join('\n')+'\n',path='docs/spaces/windows28.csv'
console.log(lines.length-1,'audit rows')
if(process.argv.includes('--write'))writeFileSync(path,csv)
else assert(readFileSync(path,'utf8')===csv,'Regenerate and review windows28.csv')
