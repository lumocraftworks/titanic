import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {q,travelSpeed,clear,walk,floor,ladder,escapeAt,views,shortcuts,zone,guidance,platformDeck} from './walk.js'
import {evidence} from './evidence.js'
const volume=new Box3(new Vector3(-14,-22,120),new Vector3(0,-11,141.25))
const mesh=[]
for(const id of assets){
 const b=readFileSync('dist/form/'+id+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!volume.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   mesh.push(o)
 })
}
const ray=(x,s,h,dx,ds,dz,length,group=mesh)=>new Raycaster(new Vector3(x,h,s),new Vector3(dx,dz,ds),0,length).intersectObjects(group,false)
const name=r=>r.object.userData.name??r.object.parent?.userData.name
const boxes=mesh.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name])
const affected=B=>boxes.filter(([box,tree,inv])=>box.intersectsBox(B)&&tree.intersectsBox(B,inv)).map(r=>r[3])
const bx=(l,r,a,b,lo,hi)=>new Box3(new Vector3(l,lo,a),new Vector3(r,hi,b))
// Plate V local Orlop reading, bow right and port above.
const [K,L]=q.plant.limits,h=(L-K)/(914-125)
const station=c=>K+(914-c)*h
const near=(a,b,e=.001)=>assert(Math.abs(a-b)<e,[a,b,e])
near(station(534),130.13,.03)
near(station(438),132.75,.08)
near((567-231)*h,8.94,.03)
const z=q.levels.EP,cap=q.keel+8.84-.05
near(cap-z,2.1058)
const path1=[[-9.61,131.48],[-9.61,130.60],[-12.86,130.60]]
const path2=[[-9.65,134.27],[-9.65,140.11],[-12.78,140.11]]
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const platforms=graph.filter(([,,k])=>k==='EP')
assert(platforms.some(([,s])=>s<1410)&&platforms.some(([,s])=>s>1580))
for(const [x,s,,deck] of platforms){
 assert.equal(deck,platformDeck(x/10,s/10))
}
// The survey records both wings of the inspection without implying a
// connection across the partition, down to ER or across to the controls.
const wing=([x,s,k,deck])=>k==='EP'&&deck==='Orlop'&&s>1301&&s<1406&&x< -89
const inspected=new Set()
for(const path of [path1,path2]){
 const [x,s]=path[0]
 const root=graph.findIndex(row=>wing(row)&&Math.hypot(row[0]/10-x,row[1]/10-s)<.10)
 assert(root>=0,[x,s])
 const joined=new Set([root])
 for(const i of joined){
   const row=graph[i]
   assert(wing(row)&&!inspected.has(i))
   assert.equal(row[1]<1327,path===path1)
   assert(clear(row[0]/10,-row[1]/10,'EP'))
   inspected.add(i)
   for(const j of row.slice(4))joined.add(j)
 }
 for(const [u,t] of path){
   assert([...joined].some(i=>Math.hypot(graph[i][0]/10-u,graph[i][1]/10-t)<.10),[u,t])
 }
}
assert.equal(inspected.size,platforms.filter(wing).length)
// EP is a height key shared by three separate platforms. Only the wing
// inspections and the electrical gallery should report the Orlop.
for(const [key,deck,route,title] of [
 ['PUMP573','Orlop',path1,'Orlop · Brine pump inspection'],
 ['EVAP573','Orlop',path2,'Orlop · Evaporator room inspection'],
 ['CONTROLS72','Hold'],['SWITCH64','Orlop']
]){
 const [,x,y,,,level]=views[shortcuts.indexOf(key)]
 assert(level==='EP'&&clear(x,y,level),key)
 assert.equal(platformDeck(x,-y),deck)
 assert.equal(floor(x,y,level),z)
 const hint=guidance({x,y,level})
 assert.equal(hint.includes('Inspection only'),!!route)
 if(!route)continue
 assert.deepEqual([x,-y],route[0])
 assert.equal(zone(x,y,level),title)
 const info=evidence(title)
 assert.equal(info.summary,'Use documented · layout estimated')
 for(const part of ['/n320/','refrigerating-installation.html','53-SectionThroughReciprocatingEngineRoom.jpg']){
   assert(info.links.some(([url])=>url.includes(part)),part)
 }
}
let trips=0,tested=0,low=Infinity
for(const path of [path1,path2]){
 for(const rev of [true,false])for(const pace of [1,3,6])for(const hz of [20,30,60]){
   const route=rev?[...path].reverse():path
   const pos={x:route[0][0],y:-route[0][1],level:'EP'}
   for(const [x,s] of route.slice(1)){
     const u=x-pos.x,v=-s-pos.y
     const dt=Math.hypot(u,v)/travelSpeed(pace),n=Math.ceil(dt*hz)
     for(let i=0;i<n;i++){
       walk(pos,1,0,Math.atan2(u,v),dt/n,pace)
       assert(clear(pos.x,pos.y,'EP')&&pos.level==='EP'&&!ladder(pos)&&!escapeAt(pos))
     }
     near(pos.x,x)
     near(-pos.y,s)
   }
   trips++
 }
 for(let j=1;j<path.length;j++){
   const [x,s]=path[j-1],[X,S]=path[j]
   const n=Math.ceil(Math.hypot(X-x,S-s)/.02)
   for(let i=0;i<=n;i++){
     const u=x+(X-x)*i/n,t=s+(S-s)*i/n
     assert.equal(platformDeck(u,t),'Orlop')
     assert.deepEqual(affected(bx(u-.21,u+.21,t-.21,t+.21,z+.001,z+1.82)),[],[u,t])
     for(const l of [u-.21,u,u+.21])for(const a of [t-.21,t,t+.21]){
       const foot=ray(l,a,z+.06,0,0,-1,.11)[0]
       const head=ray(l,a,z+.01,0,0,1,2.4)[0]
       near(foot.point.y,z)
       near(head.point.y,cap)
       low=Math.min(low,head.point.y-z)
       tested++
     }
   }
 }
}
for(const [l,a] of [[-9.5,132.75],[-11.93,131.47],[-11.09,136],[-6,136]])assert(!clear(l,-a,'EP'))
for(const h of [.12,.79,1.24,1.79]){
 const wall=ray(-9.62,132.29,z+h,0,1,0,1)[0]
 near(wall.point.z,132.725)
}
for(const l of [-11.40,-12.46]){
 const hits=ray(l,132.75,z+1.33,0,0,-1,.2)
 assert(hits.length&&hits.every(r=>name(r)==='after.BrineHeader64.iron'))
}
for(const l of [-9.61,-9.425,-9.80]){
 const roof=ray(l,131.48,z+.03,0,0,1,4)
 assert(roof.some(r=>name(r)==='after.Wing201.chalk'))
}
let leg=0
for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
 const u=-9.54+i*.021,t=129.83+j*.021
 const f=ray(u,t,-21.30,0,0,-1,.13)[0]
 const hits=ray(u,t,-21.34,0,0,1,z+1.82+21.34)
 if(f&&Math.abs(f.point.y+21.35)<.002&&clear(u,-t,'ER')&&!hits.length)leg++
}
assert.equal(trips,36)
assert.equal(tested,5949)
console.log({trips,tested,low,leg})
// Dry ladder approach against the closed forward wall. No link.
assert.equal(leg,441)
let approaches=0
for(const pace of [1,3,6])for(const hz of [20,30,60])for(const rev of [false,true]){
 const route=[[-11.32,129.78],[-9.54,129.78],[-9.54,129.83]]
 if(rev)route.reverse()
 const p={x:route[0][0],y:-route[0][1],level:'ER'}
 for(const [x,s] of route.slice(1)){
   const u=x-p.x,v=-s-p.y
   const dt=Math.hypot(u,v)/travelSpeed(pace),n=Math.ceil(dt*hz)
   for(let i=0;i<n;i++){
     walk(p,1,0,Math.atan2(u,v),dt/n,pace)
     assert(clear(p.x,p.y,'ER')&&p.level==='ER'&&!ladder(p))
     assert.deepEqual(affected(bx(p.x-.21,p.x+.21,-p.y-.21,-p.y+.21,-21.349,-19.53)),[])
   }
   near(p.x,x)
   near(-p.y,s)
 }
 approaches++
}
for(let i=0;i<=180;i++){
 const h=-21.35+i*(z+21.35)/180
 assert.deepEqual(affected(bx(-9.75,-9.33,129.62,130.04,h+.001,h+1.82)),[])
}
let wall=0
for(let i=-10;i<=10;i++)for(let j=0;j<=18;j++){
 const x=-9.54+i*.021,h=z+.025+j*.099
 const hit=ray(x,129.83,h,0,1,0,.65)[0]
 assert(name(hit)==='after.Wing201.chalk')
 near(hit.point.z,130.13)
 wall++
}
assert.equal(approaches,18)
assert.equal(wall,399)
console.log({approaches,wall})
