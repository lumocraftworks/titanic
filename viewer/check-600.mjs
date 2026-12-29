// G Deck. Keep the two service aisles, the inspection around the
// existing tanks and the evaporator room directly below them separate.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Group,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,q,walk,clear,zone,guidance,floor,travelSpeed,useDoorCollision,views,shortcuts} from './walk.js'
import {evidence} from './evidence.js'
import {doorSystem} from './doors.js'
import {assets} from './sections.js'
const near=(a,b,e=.001)=>assert(Math.abs(a-b)<e,JSON.stringify([a,b,e]))
const [K,L]=q.plant.limits
// Independently register the G strip in Plate V. See study 600.
const station=col=>K+(949-col)*(L-K)/(949-157)
const port=row=>(586-row)*28.04/(586-54)/2
const {box:[a,b,l,r],corner:[tip,c],gate:[x,s],label}=nav.brine196
near(-l,port(68),.06)
near(station(352),a,.31)
near(station(327),c,.31)
near(12.47-port(182),1.82,.04)
near(-r-port(182),1.27,.04)
near(r,x)
near(r,-11.92)
near(tip,-12.04)
near(s,140.02)
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const gate=doors.leaves.find(d=>d.brine196)
near(gate.x,x)
near(gate.s,s)
near(gate.z,floor(x,-s,'i'))
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const start=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
assert(start>=0)
const joined=new Set([start])
for(const i of joined)for(const j of graph[i].slice(4))joined.add(j)
const found=(u,t)=>graph.some(([X,S,k,d],i)=>k==='i'&&d==='G'&&Math.hypot(u-X/10,t-S/10)<.10&&joined.has(i))
const route=nav.lowerPaths.find(line=>line.at(-1)[0]===-13.10&&line.at(-1)[1]===135.92)
const threshold=nav.lowerPaths.find(line=>line.at(-1)[0]===-12.94&&line.at(-1)[1]===139.21)
assert(route&&threshold)
assert.deepEqual(route[0],threshold.at(-1))
for(const [u,t] of [...threshold,...route])assert(found(u,t),[u,t])
for(const [X,S,k,d] of graph){
 if(k!=='i'||S<1352||S>1403||X> -113)continue
 assert(d==='G'&&clear(X/10,-S/10,k),[X,S])
}
const [,u,y,yaw,pitch,level]=views[shortcuts.indexOf('FORE600')]
near(-y,135.92)
near(u,-13.10)
assert(level==='i'&&clear(u,y,level)&&zone(u,y,level).startsWith(label))
const volume=new Box3(new Vector3(-13.8,-15.8,134.48),new Vector3(-11.2,-12.8,140.94))
const fixed=[],panels=[],groups=[]
doors.set(gate,true)
doors.advance(1)
for(const id of assets){
 const b=readFileSync('dist/form/'+id+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 const group=new Group()
 scene.traverse(o=>{
   if(!o.isMesh||!volume.intersectsBox(new Box3().setFromObject(o)))return
   const key=o.userData.name
   if(key?.includes('.LowerLeaf.')&&doors.bind(group,key,o.geometry,o.material))return
   fixed.push(o)
 })
 doors.sync(group)
 if(group.children.length)groups.push(group)
 panels.push(...group.children)
}
const mesh=[...fixed,...panels]
for(const o of mesh){
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
 o.raycast=acceleratedRaycast
}
const boxes=mesh.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name||m.name])
const hits=B=>boxes.filter(([box,tree,inv])=>box.intersectsBox(B)&&tree.intersectsBox(B,inv)).map(r=>r[3])
const box=(u,t,h)=>new Box3(new Vector3(u-.21,h+.045,t-.21),new Vector3(u+.21,h+1.82,t+.21))
const down=(u,t,h)=>new Raycaster(new Vector3(u,h+.05,t),new Vector3(0,-1,0),0,.10).intersectObjects(mesh,false)[0]
assert(guidance({x:u,y,level}).includes('Turn inboard'))
const info=evidence(zone(u,y,level))
assert.equal(info.summary,'Use documented · layout estimated')
for(const id of ['/n320/','plangdeck.pdf','refrigerating-installation.html'])assert(info.links.some(([url])=>url.includes(id)))
for(const h of [1.65,1.15]){
 const eye=new Vector3(u,floor(u,y,level)+h,-y)
 const look=new Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
 const first=new Raycaster(eye,look,0,3).intersectObjects(mesh,false)[0]
 assert(first?.object.userData.name==='after.BrineReturn.iron')
 near(first.point.z,h===1.65?137.43:136.23,.003)
}
// At the previous inner wall the tank reserve left 88 mm at the
// narrowest side. Check the whole new aisle, including the dogleg.
const [A,B,Lt,Rt]=nav.brine196.tankReserve
near(12.595-12.47-.037,.088)
near(r-.037-Rt,.638)
near(-r-11.26-.074,.586)
assert(A>135.92+.21&&B<139.21-.21)
const visits=[[-12.45,135.31,'i'],...threshold,...route.slice(1)]
let probes=0,feet=0
// 35 mm sill. Test the supporting plate or threshold below all
// corners separately, then the open leaf, lining and all fittings.
for(let i=1;i<visits.length;i++){
 const [u,t]=visits[i-1],[U,T]=visits[i]
 const n=Math.ceil(Math.hypot(U-u,T-t)/.01)
 for(let j=0;j<=n;j++){
   const X=u+(U-u)*j/n,S=t+(T-t)*j/n,h=floor(X,-S,'i')
   assert.deepEqual(hits(box(X,S,h)),[],[X,S])
   for(const l of [X-.21,X+.21])for(const a of [S-.21,S+.21]){
     const ray=down(l,a,h)
     assert(ray&&Math.abs(ray.point.y-h)<.045,[l,a,h,ray?.point.y])
     feet++
   }
   probes++
 }
}
// Sample both settled positions of the operating leaf, including
// handles and trim on each face. The narrow path close to the hinge
// must remain usable while the open handle keeps visitors clear.
const grid=[]
function review(){
 let poses=0
 useDoorCollision(doors.blocks)
 try{
   for(let i=0;i<93;i++)for(let j=0;j<218;j++){
     const X=-13.60+i*.025,S=135.10+j*.025
     if(!clear(X,-S,'i'))continue
     assert.deepEqual(hits(box(X,S,floor(X,-S,'i'))),[],[X,S])
     poses++
   }
   assert(poses>5600)
   grid.push(poses)
 }finally{useDoorCollision(null)}
}
review()
assert(doors.blocks(-12.64,140.165,'i'))
assert(!doors.blocks(-12.64,140.02,'i'))
assert(!doors.set(gate,false,{x:-11.63,y:gate.z+1.65,z:140.02}))
// Exercise actual operation in both directions. The door closes behind
// the visitor, who must still be able to reach the forward tank face.
doors.set(gate,false)
doors.advance(1)
for(const group of groups)doors.sync(group)
for(const panel of panels)panel.geometry.boundsTree.refit()
review()
assert(doors.blocks(-11.63,140.02,'i'))
assert(!doors.blocks(-11.59,140.02,'i'))
useDoorCollision(doors.blocks)
let returns=0,steps=0
try{
 for(const pace of [1,3,6])for(const hz of [20,30,60]){
   const p={x:visits[0][0],y:-visits[0][1],level:'i'}
   function go([X,S]){
     const dx=X-p.x,dy=-S-p.y,t=Math.hypot(dx,dy)/travelSpeed(pace),n=Math.ceil(t*hz)
     for(let j=0;j<n;j++){
       walk(p,1,0,Math.atan2(dx,dy),t/n,pace)
       assert(p.level==='i'&&clear(p.x,p.y,'i'))
       steps++
     }
     near(p.x,X)
     near(-p.y,S)
   }
   function operate(open){
     const eye={x:p.x,y:floor(p.x,p.y,'i')+1.65,z:-p.y}
     const a=x-p.x,b=s+p.y,d=Math.hypot(a,b)
     assert(doors.target(eye,{x:a/d,z:b/d},'i')===gate)
     assert(doors.set(gate,open,eye))
     for(let j=0;j<24;j++){
       doors.advance(1/60,eye)
       assert(clear(p.x,p.y,'i'))
     }
     assert.equal(clear(x,-s,'i'),open)
   }
   for(const step of threshold.slice(0,2))go(step)
   operate(true)
   for(const step of threshold.slice(2))go(step)
   operate(false)
   for(const step of [...route.slice(1),...route.slice(0,-1).reverse()])go(step)
   operate(true)
   go(threshold[2])
   go(threshold[1])
   operate(false)
   go(threshold[0])
   go(visits[0])
   returns++
 }
}finally{useDoorCollision(null)}
assert.equal(returns,9)
console.log({returns,steps,probes,feet,grid})
