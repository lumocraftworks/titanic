// The dry walking surface on the Orlop caps the tank. Only G is pierced.
import {nav,floor,ladderTrip,ladder,walk,travelSpeed,clear,views,shortcuts} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const hull=[],all=[]
const bounds=new Box3(new Vector3(-5,-18,-29),new Vector3(5,-6,-24))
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
const A=-28.22,B=-26.2868,X=-.48,S=-26.85,U=-1.40,W=1.38
let minHull=Infinity,sections=0,trials=0,supports=0,openings=0,poses=0,minimum=Infinity
for(let i=0;i<=60;i++)for(const side of [-1,1]){
 const s=A-.037+(B-A+.074)*i/60
 for(let h=0;h<=25;h++){
   const d=cast(0,s,floor(side*(W+.051),-s,'Peak')-.085+.098*h,side,0,0,15,hull)?.distance
   assert(d>W+.051,[s,h,d])
   minHull=Math.min(minHull,d-W-.051)
   sections++
 }
}
const near=(a,b)=>assert(Math.abs(a-b)<.003,[a,b])
const deck=all.filter(o=>o.userData.name==='shell.deck')
const base=floor(X,-S,'Peak'),roof=floor(X,-S,'g')
near(roof-base,2.4384)
// 628 removes the front and sides of the temporary inspection box.
// The locker still sits 56 mm behind the opening. Test both faces.
const chalk=all.filter(o=>o.userData.name==='shell.Store628.chalk')
let joints=0,maxGap=0
function seam(x,s){
 const z=floor(x,-s,'g')-.085
 const under=cast(x,s,z-.018,0,0,1,.04,all.filter(o=>o.userData.name==='shell.Store628.deck'||deck.includes(o)))
 assert(under,[x,s])
 const dir=Math.sign(B-s)
 const cap=cast(x,s-.02*dir,under.point.y-.002,0,dir,0,.04,chalk)
 assert(cap,[x,s])
 near(cap.point.z,s)
 maxGap=Math.max(maxGap,Math.abs(cap.point.z-s))
 joints++
}
for(const side of [-1,1])for(let i=0;i<=50;i++){
 seam((W-.08)*(2*i/50-1),B+side*.037)
}
for(let i=-65;i<=65;i++)for(let j=0;j<=90;j++){
 const x=i*.02,s=A+.06+(B-A-.12)*j/90,z=floor(x,-s,'Peak')
 const hit=cast(x,s,z+.04,0,0,-1,.08,deck)
 assert(hit,[x,s])
 near(hit.point.y,z)
 const below=cast(x,s,z-.12,0,0,1,.08,deck)
 assert(below,[x,s])
 near(below.point.y,z-.085)
 trials++
}
for(let i=-22;i<=22;i++)for(let j=-22;j<=22;j++){
 const x=X+i*.02,s=S+j*.02,z=floor(x,-s,'g')
 assert(!cast(x,s,z+.03,0,0,-1,.15,deck),[x,s])
 openings++
}
for(let j=1;j<=9;j++){
 const hit=cast(X+.36,S,base+j*(roof-base)/9+.02,0,0,-1,.04)
 assert.equal(hit?.object.userData.name,'shell.iron')
 near(hit.distance,.02)
}
const offsets=[-.21,0,.21]
let trips=0
for(const line of [nav.paths52[4],nav.paths52.at(-1)]){
 for(let i=1;i<line.length;i++)for(let j=0;j<=60;j++){
   const [a,s,k]=line[i-1],t=j/60,x=a+(line[i][0]-a)*t,b=s+(line[i][1]-s)*t
   for(const dx of offsets)for(const ds of offsets){
     const u=x+dx,v=b+ds,z=floor(u,-v,k)
     const hit=cast(u,v,z+.05,0,0,-1,.09)
     assert.equal(hit?.object.userData.name,'shell.deck',[k,u,v,hit?.object.userData.name].join(' '))
     near(hit.point.y,z)
     if(k==='g')minimum=Math.min(minimum,Math.max(Math.abs(u-X)-.47,Math.abs(v-S)-.47))
     assert(!cast(u,v,z+.04,0,0,1,1.78),[u,v,k])
     supports++
   }
 }
 for(const speed of [1,3,6])for(const rate of [20,30,60])for(const path of [line,[...line].reverse()]){
   const p={x:path[0][0],y:-path[0][1],level:path[0][2]}
   for(const [a,s] of path.slice(1)){
     const dx=a-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(t*rate)
     for(let j=0;j<n;j++)assert(!walk(p,1,0,Math.atan2(dx,dy),t/n,speed))
     near(p.x,a);near(p.y,-s)
   }
   trips++
 }
}
assert(minimum>.119)
const foot={x:X,y:-S,level:'Peak'},head={x:U,y:-S,level:'g'}
assert.deepEqual(views[shortcuts.indexOf('FOREPEAKORLOP')].slice(1),[U,-S,Math.PI/2,-.73,'g'])
assert.deepEqual(ladder(foot),head)
assert.deepEqual(ladder(head),foot)
assert(!clear(X,-S,'g')&&clear(X,-S,'Peak'))
// Keep the upper route and the return to F distinct. A lateral step
// away from the scuttle must not activate the descent.
const arrival={x:.32,y:-S,level:'g'}
assert.deepEqual(ladder(arrival),{x:-.69,y:-S,level:'f'})
for(const speed of [1,3,6])for(const rate of [20,30,60]){
 const p={...head}
 let to
 for(let i=0;i<rate&&!to;i++)to=walk(p,1,0,Math.PI/2,1/rate,speed)
 assert.deepEqual(to,foot)
 assert(!walk({...head},1,0,-Math.PI/2,1/rate,speed))
 assert(!walk({...arrival},1,0,-Math.PI/2,1/rate,speed))
}
const up=ladderTrip(foot,head),down=ladderTrip(head,foot)
for(let i=0;i<=160;i++){
 const [a,z,b]=up.at(i/160)
 down.at(1-i/160).forEach((v,j)=>near(v,[a,z,b][j]))
 for(const dx of offsets)for(const ds of offsets){
   const hit=cast(a+dx,b+ds,z+.04,0,0,1,1.78)
   assert(!hit,[i,a,b,z,dx,ds,hit?.object.userData.name])
   poses++
 }
}
console.log({minHull,sections,trials,openings,supports,poses,minimum,trips,joints,maxGap})
// Check generated registers after the route survey.
const link=n=>atlas.links.find(row=>row.id==='X'+n)
assert.equal(link(210).kind,'ladder')
assert.deepEqual(link(210).points,[['Orlop',S,X,'Peak'],['G',S,U,'g']])
assert.deepEqual([...link(210).spaces].sort(),['G001','Orlop001'])
for(const n of [211,212])assert.equal(link(n).kind,'review')
const index=graph.findIndex(([x,s,k])=>k==='Peak'&&Math.hypot(x/10-X,s/10-S)<.1)
assert(index>=0)
const seen=new Set([index])
for(const i of seen)for(const j of graph[i].slice(4))seen.add(j)
assert([...seen].some(i=>graph[i][2]==='U'&&graph[i][0]===0&&graph[i][1]===-113))
const transfers=new Set()
for(const [x,s,k,d,...edges] of graph)if(k==='Peak'){
 assert(d==='Orlop'&&s/10<B&&s/10>nav.store628[0][0]&&Math.abs(x/10)<1.86)
 for(const n of edges)if(graph[n][2]!=='Peak'){
   const [u,v,h]=graph[n]
   assert(h==='g'&&Math.hypot(u/10-U,v/10-S)<.1&&Math.hypot(x/10-X,s/10-S)<.1)
   transfers.add(n)
 }
}
assert.equal(transfers.size,1)
