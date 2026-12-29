import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {nav,q,travelSpeed,clear,walk,floor,ladder,escapeAt,views,shortcuts,zone,guidance,platformDeck} from './walk.js'
const volume=new Box3(new Vector3(-14,-22,130),new Vector3(-8,-11,141))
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
const z=q.levels.EP,cap=q.keel+8.84-.05
const near=(a,b,e=.001)=>assert(Math.abs(a-b)<e,[a,b,e])
const first=(x,s,h,key,length=2.3)=>{
 const r=ray(x,s,z+h,0,0,1,length)[0]
 assert(r&&name(r)===key,JSON.stringify([x,s,h,key,r&&name(r)]))
 return r.point.y-z
}
const iron='after.BrineHeader64.iron',port='after.BrineHeader64.port'
const rad=.047*Math.cos(Math.PI/12)
for(const x of [-12.46,-11.40]){
 // The first pipe end must lie inside the curved rack, even at
 // the upper and lower edges of its branch, not 12 mm short of it.
 for(const h of [1.196,1.24,1.284]){
   const ends=ray(x,131.84,z+h,0,1,0,.07)
   const feed=ends.find(r=>name(r)===iron),rack=ends.find(r=>name(r)==='after.BrineRack.iron')
   assert(feed&&rack&&feed.point.z<rack.point.z)
   near(feed.point.z,131.85)
 }
 for(const s of [132.75,135.50]){
   const sleeve=ray(x,s,z+1.34,0,0,-1,.2)[0]
   assert(sleeve&&name(sleeve)===iron)
   near(sleeve.point.y-z,1.24+rad)
 }
 for(const s of [133.22,134.27,134.99]){
   near(first(x,s,.02,iron),1.96-rad)
   near(first(x,s,2.04,'after.Wing201.chalk',.10),cap-z)
 }
 for(const s of [133.62,134.59]){
   near(first(x,s,.02,port),1.90,.003)
   near(first(x+.05,s,2.04,port,.10),cap-z-.018)
 }
 for(const s of [133.05,135.16]){
   assert(!clear(x,-s,'EP'))
   near(first(x+.068,s,1.42,port,.18),1.56)
 }
 const tap=ray(x,134.105,z+2.095,0,0,-1,.06)[0]
 assert(tap&&name(tap)==='after.BrineHeader64.buff')
}
// Survey the full inspection floor on a 25 mm lattice. The old EP mask
// admitted a separate island outside the two unsupported trial pipes.
const occupied=new Set(),former=new Set()
let poses=0
for(let i=0;i<157;i++)for(let j=0;j<397;j++){
 const x=-13.16+i*.025,s=130.442+j*.025
 const pump=s<=132.47
 const old=pump?s<130.78||x> -10.58:s>=133.03&&
     !(s<=135.685&&x>=-12.73&&x<=-11.13)&&!(s>=135.265&&s<=139.895&&x<=-10.53)
 const cell=i*500+j
 if(old)former.add(cell)
 if(!clear(x,-s,'EP'))continue
 occupied.add(cell)
 if(s<133.03||s>135.27)continue
 assert.deepEqual(affected(bx(x-.21,x+.21,s-.21,s+.21,z+.001,z+1.82)),[],[x,s])
 poses++
}
function groups(grid){
 const remaining=new Set(grid),sizes=[]
 while(remaining.size){
   const todo=new Set([remaining.values().next().value])
   for(const id of todo){
     remaining.delete(id)
     for(const n of [id-500,id+500,id-1,id+1])if(remaining.has(n))todo.add(n)
   }
   sizes.push(todo.size)
 }
 return sizes.sort((a,b)=>a-b)
}
const before=groups(former),after=groups(occupied)
console.log({before,after,poses})
assert.deepEqual(before,[1602,5802,18987])
assert.equal(after.length,2)
assert.equal(after[0],before[1])
assert(after[1]>before[0]+before[2])
assert(poses>12000)
const paths=nav.plantWalks.filter(t=>t[0][2]==='EP'&&t[0][0]< -8.94&&t[0][1]>132.75&&t[0][1]<135.475)
assert.equal(paths.length,4)
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const wing=([x,s,k,d])=>k==='EP'&&d==='Orlop'&&x< -89&&s>1327&&s<1406
const root=graph.findIndex(r=>wing(r)&&Math.hypot(r[0]/10+9.65,r[1]/10-134.27)<.1)
assert(root>=0)
const joined=new Set([root])
for(const i of joined){
 const row=graph[i]
 assert(wing(row))
 for(const j of row.slice(4))joined.add(j)
}
assert.equal(joined.size,graph.filter(wing).length)
const covered=(x,s)=>[...joined].some(i=>Math.hypot(graph[i][0]/10-x,graph[i][1]/10-s)<.10)
const [,x,y,,,level]=views[shortcuts.indexOf('CROSS598')]
near(x,-12.98)
near(-y,134.27)
assert(level==='EP'&&platformDeck(x,-y)==='Orlop'&&covered(x,-y))
assert(guidance({x,y,level}).includes('Inspection only'))
assert.equal(zone(x,y,level),'Orlop · Evaporator room inspection')
let walks=0,samples=0
for(const path of paths){
 for(const [u,s] of path)assert(covered(u,s),[u,s])
 for(const backwards of [false,true])for(const pace of [1,3,6])for(const hz of [20,30,60]){
   const [start,...steps]=backwards?[...path].reverse():path
   const p={x:start[0],y:-start[1],level:'EP'}
   for(const [u,s] of steps){
     const dx=u-p.x,dy=-s-p.y
     const dt=Math.hypot(dx,dy)/travelSpeed(pace),n=Math.ceil(dt*hz)
     for(let i=0;i<n;i++){
       walk(p,1,0,Math.atan2(dx,dy),dt/n,pace)
       assert(p.level==='EP'&&clear(p.x,p.y,'EP')&&!ladder(p)&&!escapeAt(p))
       near(floor(p.x,p.y,p.level),z)
       const a=p.x,b=-p.y
       assert.deepEqual(affected(bx(a-.21,a+.21,b-.21,b+.21,z+.001,z+1.82)),[])
       for(const l of [a-.21,a+.21])for(const t of [b-.21,b+.21]){
         const r=ray(l,t,z+.025,0,0,-1,.055)[0]
         assert(r&&name(r)==='after.Wing201.chalk')
         near(r.point.y,z)
       }
       samples++
     }
     near(p.x,u)
     near(-p.y,s)
   }
   walks++
 }
}
assert.equal(walks,72)
// The lower aisle lines up with the new reach. Neither passage crosses
// the continuous flat. The after end of the outer strip spans the spare pump.
const er=q.levels.ER
for(const u of [-12.98,-11.93]){
 for(const t of [133.25,134.27]){
   assert(clear(u,-t,'ER')&&clear(u,-t,'EP'))
   assert.deepEqual(affected(bx(u-.21,u+.21,t-.21,t+.21,er+.001,z-.101)),[])
   near(first(u,t,er-z+.04,'after.Wing201.chalk',4),-.10)
 }
}
assert(affected(bx(-13.17,-12.75,134.87,135.29,er+.001,z-.101)).includes('after.HallStandby.iron'))
assert(affected(bx(-10.45,-10.03,134.06,134.48,er+.001,z-.101)).includes('after.HallDuplex.iron'))
assert(!clear(-11.93,-134.27,'i'))
assert(affected(bx(-12.14,-11.72,134.06,134.48,cap+.05,cap+1.82)).includes('after.OilBank166.iron'))
console.log({walks,samples,footProbes:samples*4,evapGraph:joined.size})
