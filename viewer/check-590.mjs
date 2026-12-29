import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {evidence} from './evidence.js'
import {nav,q,travelSpeed,clear,walk,floor,ladder,escapeAt,views,shortcuts,zone} from './walk.js'
const volume=new Box3(new Vector3(-14,-22,120),new Vector3(14,-8,141.25))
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
// Plate VIII, starboard crop 4300 × 2600 from (3320,2880), displayed 1430 wide.
const [K,L]=q.plant.limits,scale=(L-K)/(1335-72)
const station=column=>K+(1335-column)*scale
const z=q.levels.ER
function near(a,b,t=.002){assert(Math.abs(a-b)<=t,JSON.stringify({a,b,t}))}
function first(x,s,h,dx,ds,dz,d,key){
 const r=ray(x,s,h,dx,ds,dz,d)[0]
 assert(r&&name(r)===key,JSON.stringify([x,s,h,key,r&&name(r)]))
 return r
}
const wing='after.Wing201.port'
near((510-4)*scale,8.46,.06)
near(30*scale,.50,.02)
for(const [n,col] of [[18,998],[33,724],[48,449]]){
 const s=K+n*.3048,x=8.46
 near(s,station(col),.15)
 assert(!clear(x,-s,'ER'))
 for(const [h,r] of [[-.65,.155],[.03,.25],[.13,.194],[1.38,.155],[8.20,.155]]){
   for(const sign of [-1,1]){
     const hit=first(x+sign*.27,s,z+h,-sign,0,0,.4,wing)
     near(hit.point.x,x+sign*r,.005)
   }
 }
 const tank=q.keel+q.plant.tank,beam=q.keel+13.28
 near(first(x,s,tank+.1,0,0,-1,.20,wing).point.y,tank+.038)
 near(first(x,s,z-.06,0,0,-1,.15,'after.PlantPlatforms.port').point.y,z-.115)
 near(first(x,s,z+.02,0,0,1,.08,wing).point.y,z+.06)
 near(first(x,s,beam-.11,0,0,1,.15,wing).point.y,beam-.024)
}
const pumps='after.Auxiliary590.'
const {beds,bore,steam,stroke}=nav.aux590
assert.deepEqual([bore,steam,stroke,beds.length],[12,12,15,4])
assert.equal(nav.aux49.filter(([n])=>n==='Bilge'||n==='BallastBilge').length,8)
for(const [i,[x,s,face]] of beds.entries()){
 near(s,station(i<2?352:188),.10)
 near(x,((i%2?704:556)-4)*scale,.10)
 assert.equal(face,i%2?-1:1)
 assert(!clear(x,-s,'ER'))
 for(const a of [-.46,.46])for(const b of [-.64,.64]){
   near(first(x+a,s+b,z-.055,0,0,1,.08,'after.PlantPlatforms.port').point.y,z)
   near(first(x+a,s+b,z+.20,0,0,-1,.1,pumps+'port').point.y,z+.12)
 }
 const top=.12+2*(stroke*.0254+.14)+.72
 for(const y of [-.29,.29]){
   // Cylinder cap, ram and valve cover on both halves of each assembly.
   const X=x-face*.16,S=s+y
   near(first(X,S,z+top+.12,0,0,-1,.16,pumps+'buff').point.y,z+top+.05)
   near(first(X,S+.13,z+1,0,-1,0,.16,pumps+'buff').point.z,S+.048)
   near(first(x+face*.29,S,z+.82,0,0,-1,.20,pumps+'port').point.y,z+.696)
 }
}
// Air set forward, then circulating engine and finally its suction bend.
// The pump shafts now run along the ship. Sample both drives independently.
for(const [type,col] of [['AuxAir',693],['AuxCondenser',627],['AuxCirculator',562]]){
 const [,x,s,w,l]=nav.aux50.find(([name])=>name===type)
 near(s,station(col),.13)
 assert(l>w)
 if(type==='AuxAir')for(const sign of [-1,1]){
   near(first(x,s+.29*sign,z+.83,0,0,-1,.1,'after.Twin148.buff').point.y,z+.751)
 }
 if(type==='AuxCirculator'){
   for(const t of [-.111,-.418]){
     near(first(x+.126,s+t+.034,z+1.63,0,0,-1,.15,'after.AuxDrive152.port').point.y,z+1.165+.2286+.153)
   }
   near(first(x,s+.454,z+.08,0,0,1,.06,'after.AuxCirculator.port').point.y,z+.11)
 }
}
for(const [key,prefix] of [['PUMPS590',pumps],['AUXCOND','after.AuxCondenser.'],['NECK193','after.Neck193.']]){
 const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf(key)]
 assert(k==='ER'&&clear(x,y,k))
 const label=zone(x,y,k)
 assert(label.startsWith('Starboard wing'))
 assert(evidence(label).links.some(([url])=>url.includes('/n326/')))
 for(const eye of [1.15,1.65]){
   const hit=ray(x,-y,z+eye,Math.sin(yaw)*Math.cos(pitch),-Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),5)[0]
   assert(hit&&name(hit).startsWith(prefix),[key,eye,hit&&name(hit)])
 }
}
const loop=nav.plantWalks.find(t=>t.some(([x,s])=>x===12.62&&s===140.10))
const cross=nav.plantWalks.find(t=>t[0][0]===8.39&&t[0][1]===137.72)
const feed=nav.plantWalks.find(t=>t[0][0]===9.005&&t[0][1]===129.12)
assert.deepEqual(cross,[[8.39,137.72,'ER'],[10.48,137.72,'ER'],[12.62,137.72,'ER']])
assert.deepEqual(loop.slice(-8),[[10.005,134.12,'ER'],[10.48,134.12,'ER'],[10.48,137.72,'ER'],[10.48,140.10,'ER'],
 [12.62,140.10,'ER'],[12.62,137.72,'ER'],[12.62,134.12,'ER'],[10.48,134.12,'ER']])
assert(!clear(10.48,-140.41,'ER')&&!clear(12.62,-140.41,'ER'))
assert(!clear(9.20,-136.38,'EP'))
let walks=0,stations=0,feet=0
for(const delta of [-.08,0,.08]){
 // Include a return via the row of feed pumps and the gallery descent.
 const path=[[-1.365,129.30,'EP'],[-1.365,122.65,'ER'],...loop,...loop.slice(1,-7).reverse(),
             ...feed.slice(1),[11.32,122.65,'ER']]
             .map(([x,s,k])=>[x>8?x+delta:x,s>=134?s+delta:s,k])
 for(const branch of [path,cross.map(([x,s,k])=>[x,s+delta,k])]){
   for(let j=1;j<branch.length;j++){
     const [u,a,k]=branch[j-1],[v,b,l]=branch[j]
     if(k!==l)continue // check-581 samples the stair envelope separately
     const n=Math.ceil(Math.hypot(u-v,b-a)/.02)
     for(let i=0;i<=n;i++){
       const x=u+(v-u)*i/n,s=a+(b-a)*i/n
       assert(clear(x,-s,k),[x,s,k])
       assert.deepEqual(affected(bx(x-.21,x+.21,s-.21,s+.21,z+.002,z+1.82)),[],[x,s])
       for(const side of [-.21,.21])for(const fore of [-.21,.21]){
         const foot=first(x+side,s+fore,z+.04,0,0,-1,.085,'after.PlantPlatforms.port')
         near(foot.point.y,z)
         feet++
       }
       stations++
     }
   }
   for(const route of [branch,[...branch].reverse()])for(const speed of [1,3,6])for(const hz of [20,30,60]){
     const [x,s,level]=route[0],pos={x,y:-s,level}
     for(const [u,v,k] of route.slice(1)){
       const dx=u-pos.x,dy=-v-pos.y,duration=Math.hypot(dx,dy)/travelSpeed(speed)
       const frames=Math.ceil(duration*hz)
       for(let i=0;i<frames;i++){
         assert(!walk(pos,1,0,Math.atan2(dx,dy),duration/frames,speed))
         assert(clear(pos.x,pos.y,pos.level)&&!ladder(pos)&&!escapeAt(pos))
       }
       near(pos.x,u)
       near(-pos.y,v)
       assert.equal(pos.level,k)
       near(floor(u,-v,k),q.levels[k])
     }
     walks++
   }
 }
}
assert.equal(walks,108)
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const root=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
const main=new Set([root])
for(const i of main)for(const j of graph[i].slice(4))main.add(j)
for(const [x,s] of [...loop,...cross,...feed]){
 assert(graph.some(([X,S,k,d],i)=>main.has(i)&&k==='ER'&&d==='Hold'&&Math.hypot(X/10-x,S/10-s)<.20),[x,s])
}
console.log('Starboard circuit, gallery approach and cross aisle',{walks,stations,feet})
