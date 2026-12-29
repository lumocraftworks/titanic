// F and G store landings stop at the forward face of the chain locker.
// Ship coordinates are metres, station increases aft. Viewer y = −station.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,views,shortcuts,walk,travelSpeed,ladder,ladderTrip} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const link=n=>atlas.links.find(l=>l.id==='X'+n)
const space=id=>atlas.spaces.find(s=>s.id===id)
const near=(x,y,e=.00001)=>assert(Math.abs(x-y)<e,[x,y])
const wall=-26.2868,station=-26.85,x=.32,u=-.69
near(wall,atlas.bulkheads.A-12*.3048)
assert(-24.42>wall&&-24.42<atlas.bulkheads.A)
near((wall-.037)-(station+.47),.0562)
assert.deepEqual(link(1537).points,[['G',station,x,'g'],['F',station,u,'f']])
assert.deepEqual(link(1536).points,[['F',-27.12,-1.22,'f'],['E',-27.12,-.21,'E']])
for(const id of ['Lower001','Hold001']){
 assert.equal(space(id).kind,'M')
 assert.match(space(id).name,/trimming tank/)
}
assert.match(space('Orlop001').name,/chain locker/)
assert.equal(link(210).kind,'ladder')
for(const id of [211,212])assert.equal(link(id).kind,'proposed')
for(const k of ['f','g']){
 assert(nav.areas.some(([l,a,b])=>l===k&&a===-28.22&&b===wall))
 assert(!clear(-1.22,24.42,k))
 assert(!nav.areas.some(([l,a,b])=>l===k&&a<atlas.bulkheads.A-.04&&b>wall))
}
// Study 526 extends this route to the Orlop store, never below the tank roof.
const node=graph.findIndex(([a,b,k])=>k==='g'&&Math.hypot(a/10-x,b/10-station)<.1)
assert(node>=0)
const visited=new Set([node])
for(const i of visited)for(const j of graph[i].slice(4))visited.add(j)
assert([...visited].some(i=>graph[i][2]==='U'&&graph[i][0]===0&&graph[i][1]===-113))
for(const [a,b,k,...rest] of graph)if(k==='g'&&b/10<atlas.bulkheads.A){
 assert(b/10<=wall+.05)
 for(const j of rest.slice(1))assert(['g','f','Peak'].includes(graph[j][2]))
}

const hull=[],all=[]
const bounds=new Box3(new Vector3(-5,-14,-29),new Vector3(5,-6,-24))
for(const part of ['shell','bow','fine-bow']){
 const bytes=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   if(o.parent?.userData.name==='Hull | station loft')hull.push(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   all.push(o)
 })
}
function cast(a,s,z,dx,ds,dz,length,meshes=all){
 const r=new Raycaster(new Vector3(a,z,s),new Vector3(dx,dz,ds),0,length)
 r.firstHitOnly=true
 return r.intersectObjects(meshes,false)[0]
}
const chalk=all.filter(o=>o.userData.name==="shell.chalk"),deck=all.filter(o=>o.userData.name==="shell.deck")
let joints=0,maxJoint=0,minHull=Infinity,sections=0,faces=0,supports=0,trips=0,poses=0
for(const [k,upper] of [['f','E'],['g','f']]){
 const head=floor(0,-station,upper)-floor(0,-station,k)-.085
 for(let i=0;i<=48;i++)for(const side of [-1,1]){
   const s=-28.257+(wall+.037+28.257)*i/48
   for(const h of [-.085,0,.1,.4,.8,1.2,1.6,2,head]){
     const d=cast(0,s,floor(side*1.911,-s,k)+h,side,0,0,15,hull)?.distance
     assert(d>1.911,[k,s,d])
     minHull=Math.min(minHull,d-1.911)
     sections++
   }
 }
 // Probe both sides of each upper joint. At the plate, the F opening
 // must leave a sill clear of the entire chain locker wall.
 function seam(a,s,dx,ds){
   const z=floor(a,-s,upper)-.085
   const cap=cast(a,s,z+.018,0,0,-1,.04,chalk)
   const cover=cast(a+dx,s+ds,z-.018,0,0,1,.04,deck)
   assert.equal(cap?.object.userData.name,'shell.chalk',[a,s,k,cap?.object.userData.name].join(' '))
   assert.equal(cover?.object.userData.name,'shell.deck',[a,s,k,cover?.object.userData.name].join(' '))
   const under=cast(a,s,z-.018,0,0,1,.04,deck)
   assert(under)
   const gap=Math.abs(cap.point.y-under.point.y)
   assert(gap<.004,[a,s,k,gap])
   maxJoint=Math.max(maxJoint,gap)
   joints++
 }
 for(const j of [-1,1])for(let i=0;i<=40;i++){
   seam(j*1.842,-28.14+i*.044,-j*.04,0)
   seam(-1.76+i*.088,j===1?wall-.02:-28.20,0,-j*.03)
 }
 for(let i=-17;i<=17;i++)for(const h of [.1,.75,1.65,2.2,head-.02])for(const side of [-1,1]){
   const a=i/10,z=floor(a,-wall,k)+h
   const hit=cast(a,wall+side*.07,z,0,-side,0,.1)
   assert.equal(hit?.object.userData.name,'shell.chalk',[a,k,h,side,hit?.object.userData.name].join(' '))
   near(hit.distance,.033,.001)
   faces++
 }
}
const start={x:u,y:-station,level:'f'},end={x,y:-station,level:'g'}
assert.deepEqual(ladder(start),end)
assert.deepEqual(ladder(end),start)
assert.deepEqual(views[shortcuts.indexOf('FOREPEAKG')].slice(1),[u,-station,Math.PI/2,-.73,'f'])
const base=floor(x,-station,'g'),top=floor(x,-station,'f')
near(top-base,2.4384)
for(let j=1;j<=9;j++){
 const hit=cast(x+.36,station,base+j*(top-base)/9+.02,0,0,-1,.04)
 assert.equal(hit?.object.userData.name,'shell.iron')
 near(hit.distance,.02,.002)
}
// Reversible full trip, including the transfer off the ladder at F.
const up=ladderTrip(end,start),down=ladderTrip(start,end)
for(let i=0;i<=120;i++){
 const [a,z,s]=up.at(i/120)
 down.at(1-i/120).forEach((v,j)=>near(v,[a,z,s][j]))
 for(const dx of [-.21,0,.21])for(const ds of [-.21,0,.21]){
   const hit=cast(a+dx,s+ds,z+.04,0,0,1,1.78)
   assert(!hit,[i,dx,ds,hit?.object.userData.name])
   poses++
 }
}
for(const line of nav.paths52.slice(3,5)){
 const k=line[0][2]
 for(let i=1;i<line.length;i++)for(let j=0;j<=30;j++){
   const [a,s]=line[i-1],t=j/30,A=a+(line[i][0]-a)*t,S=s+(line[i][1]-s)*t
   for(const dx of [-.21,0,.21])for(const ds of [-.21,0,.21]){
     const z=floor(A+dx,-S-ds,k)
     const hit=cast(A+dx,S+ds,z+.05,0,0,-1,.09)
     assert.equal(hit?.object.userData.name,'shell.deck')
     near(hit.distance,.05,.004)
     assert(!cast(A+dx,S+ds,z+.04,0,0,1,1.78))
     supports++
   }
 }
 for(const speed of [1,3,6])for(const rate of [20,30,60])for(const path of [line,[...line].reverse()]){
   const p={x:path[0][0],y:-path[0][1],level:k}
   for(const [a,s] of path.slice(1)){
     const dx=a-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(t*rate)
     for(let i=0;i<n;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),t/n,speed))
     near(p.x,a);near(p.y,-s)
   }
   if(k==='f'&&path===line)assert.deepEqual(walk(p,1,0,Math.PI/2,.15,speed),end)
   trips++
 }
}
console.log({joints,maxJoint,minHull,sections,faces,supports,poses,trips})
