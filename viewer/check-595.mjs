import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {evidence} from './evidence.js'
import {nav,q,travelSpeed,clear,walk,floor,ladder,useDoorCollision,views,shortcuts,zone} from './walk.js'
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
import {doorSystem} from './doors.js'
const [K,L,M]=q.plant.limits,z=q.levels.ER
const near=(a,b,t=.002)=>assert(Math.abs(a-b)<=t,[a,b,t])
function first(x,s,h,dx,ds,dz,d,key){
 const r=ray(x,s,h,dx,ds,dz,d)[0]
 assert(r&&name(r)===key,JSON.stringify([x,s,h,key,r&&name(r)]))
 return r
}
const bilge=nav.aux49.filter(([n])=>n==='Bilge'||n==='BallastBilge')
const rec=bilge.filter(([,,s])=>s>K&&s<L).sort((a,b)=>a[2]-b[2])
assert.equal(bilge.length,8)
assert.equal(rec.length,4)
assert.equal(bilge.filter(([n,,s])=>s<K&&n==='BallastBilge').length,3)
assert.equal(bilge.filter(([n,,s])=>s>L&&s<M&&n==='Bilge').length,1)
assert.equal(nav.aux590.beds.length,4)
assert.equal(nav.aux49.length,46)
// Separate crops of Plate VIII with controls beside each wing.
for(const [i,[label,x,s,w,l,d,rise]] of rec.entries()){
 const port=i<2
 const [a,b,cl]=port?[1348,79,937]:[1335,72,4]
 const c=[1058,802,724,494][i],r=[400,400,558,539][i]
 const scale=(L-K)/(a-b)
 near(s,K+(a-c)*scale,.23)
 near(x,(r-cl)*scale,.33)
 assert.equal(label,i%2?'Bilge':'BallastBilge')
 assert.deepEqual([w,l,rise],[.98,1.34,0])
 assert(!clear(x,-s,'ER'))
 const group=(s<128?'amidships.':'after.')+label+'.'
 const face=Math.sign(x)
 for(const dx of [-.46,.46])for(const ds of [-.64,.64]){
   const X=x+dx,S=s+ds
   near(first(X,S,z-.17,0,0,1,.08,'after.PlantPlatforms.port').point.y,z-.115)
   near(first(X,S,z+.17,0,0,-1,.09,group+'port').point.y,z+.12)
 }
 for(const ds of [-.29,.29]){
   const X=x-face*.16,S=s+ds,H=.12+2*(d.stroke*.0254+.14)+.72
   near(first(X,S,z+H+.1,0,0,-1,.15,group+'buff').point.y,z+H+.05)
   near(first(X,S+.13,z+1.05,0,-1,0,.16,group+'buff').point.z,S+.048)
   near(first(X,S+.27,z+.30,0,-1,0,.18,group+'iron').point.z,S+d.bore*.0127+.035)
   near(first(X,S+.27,z+H-.15,0,-1,0,.18,group+'iron').point.z,S+d.steam*.0127+.04)
   near(first(x+face*.29,S,z+.82,0,0,-1,.20,group+'port').point.y,z+.696)
 }
 for(const [u,v] of nav.aux590.beds)assert(Math.abs(u-x)>.98||Math.abs(v-s)>1.34)
}
// Check the fitted casing breadth and the opposing branch centres.
const [,cx,cs]=nav.aux50.find(([n])=>n==='AuxCondenser')
near(98*(L-K)/(1335-72),1.63,.01)
for(const sign of [-1,1]){
 const h=first(cx+sign*.98,cs+.34,z+2.16,-sign,0,0,.30,'after.AuxCondenser.port')
 near(h.point.x,cx+sign*1.02*.78)
}
// The new K guards are independent of the opening and both wing routes.
for(const side of [-1,1]){
 for(const [x,s] of [[8,120.34],[1.31,120.34],[5.13,122.75],[11.46,120.85],[13.09,K+30*.3048]]){
   assert(!clear(side*x,-s,'ER'),[side,x,s])
 }
 assert(clear(side*5.13,-122.65,'ER'))
 assert(clear(side*11.32,-120.85,'ER'))
 assert(clear(side*12.90,-(K+30*.3048),'ER'))
}
assert(!clear(-1.31,-140.71,'ER'))
assert(!clear(-2.62,-120.34,'ER'))
assert(clear(2.62,-120.34,'ER'))
const [,X,Y,yaw,pitch,k]=views[shortcuts.indexOf('WING595')]
assert(k==='ER'&&clear(X,Y,k))
const label=zone(X,Y,k)
assert.equal(label,'Port wing · Inner auxiliary pumps')
assert(evidence(label).links.some(([url])=>url.includes('botRepMach')))
for(const eye of [1.15,1.65]){
 const hit=ray(X,-Y,z+eye,Math.sin(yaw)*Math.cos(pitch),-Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),4)[0]
 assert(hit&&name(hit).startsWith('amidships.BallastBilge.'))
}
// Confirm the old positions now carry unobstructed plating.
const aft=nav.plantWalks.find(t=>t[0][0]===-.99&&t[0][1]===139.55)
assert.deepEqual(aft,[[-.99,139.55,'ER'],[-2.02,139.55,'ER'],[-2.02,140.42,'ER'],
 [1.2192,140.42,'ER'],[2.02,140.42,'ER'],[2.02,139.17,'ER'],[.45,139.17,'ER']])
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const gate=doors.leaves.find(d=>d.family==='PlantGate'&&d.label==='Bulkhead L')
assert(gate)
useDoorCollision(doors.blocks)
let stations=0,feet=0,walks=0
function supported(x,s){
 assert(clear(x,-s,'ER'),[x,s])
 assert.deepEqual(affected(bx(x-.21,x+.21,s-.21,s+.21,z+.002,z+1.82)),[],[x,s])
 for(const dx of [-.21,.21])for(const ds of [-.21,.21]){
   const hit=first(x+dx,s+ds,z+.04,0,0,-1,.085,'after.PlantPlatforms.port')
   near(hit.point.y,z)
   feet++
 }
 stations++
}
for(const x of [-2.02,2.02])for(const s of [139.17,140.19])supported(x,s)
function testWalk(path){
 for(const route of [path,[...path].reverse()])for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const [x,s,level]=route[0],pos={x,y:-s,level}
   for(const [u,v,k] of route.slice(1)){
     const dx=u-pos.x,dy=-v-pos.y,duration=Math.hypot(dx,dy)/travelSpeed(speed)
     const frames=Math.ceil(duration*hz)
     for(let i=0;i<frames;i++){
       assert(!walk(pos,1,0,Math.atan2(dx,dy),duration/frames,speed))
       assert(clear(pos.x,pos.y,pos.level))
     }
     near(pos.x,u)
     near(-pos.y,v)
     assert.equal(pos.level,k)
     near(floor(u,-v,k),q.levels[k])
   }
   walks++
 }
}
for(const delta of [-.08,0,.08]){
 const path=aft.map(([x,s,k])=>[x,s===140.42?s+delta:s,k])
 for(let j=1;j<path.length;j++){
   const [u,a]=path[j-1],[v,b]=path[j],n=Math.ceil(Math.hypot(v-u,b-a)/.02)
   for(let i=0;i<=n;i++)supported(u+(v-u)*i/n,a+(b-a)*i/n)
 }
 testWalk(path)
}
const top=ladder({x:aft[0][0],y:-aft[0][1],level:'ER'})
assert(top&&top.level==='E')
assert(!clear(gate.x,-gate.s,'ER'))
doors.set(gate,true)
doors.advance(1)
assert(clear(gate.x,-gate.s,'ER'))
testWalk([...aft.slice(0,4),[gate.x,142.6,'ER']])
doors.set(gate,false)
doors.advance(1)
assert(!clear(gate.x,-gate.s,'ER'))
useDoorCollision(null)
assert.equal(walks,72)
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const root=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
const main=new Set([root])
for(const i of main)for(const j of graph[i].slice(4))main.add(j)
for(const [x,s] of [...aft,[X,-Y]]){
 assert(graph.some(([u,v,k,d],i)=>main.has(i)&&k==='ER'&&d==='Hold'&&Math.hypot(u/10-x,v/10-s)<.20),[x,s])
}
console.log('Four wing pumps, ladder approach and L return',{walks,stations,feet})
