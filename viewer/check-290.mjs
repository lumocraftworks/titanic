import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

// Study 290 recorded two disputed crossings. Study 300 tests both alternatives.
const json=f=>JSON.parse(readFileSync(f))
const {bulkheads:b,links}=json('docs/spaces/manifest.json')
const find=i=>links.find(l=>l.id==='X'+i)
const letters='ABCDEFGHJKLMNOP'
const printed=[0,0,1,1,0,2,0,2,2,0,0,1,1,0,0]
const doors=links.filter(l=>l.kind==='bulkhead'&&l.points[0][0]==='F')
const current=Array.from(letters,c=>doors.filter(l=>l.name===c+' bulkhead').length)
assert.equal(printed.reduce((x,y)=>x+y),10)
assert.deepEqual(Array.from(letters).filter((c,i)=>current[i]!==printed[i]),['E','G'])
assert.deepEqual(doors.map(l=>l.id),[147,149,151,153,154,156,158,159,161,162,170,175].map(i=>'X'+i))
for(const [i,c] of [[151,'E'],[153,'F'],[154,'F'],[156,'G']]){
 const [deck,s]=find(i).points[0]
 assert.equal(deck,'F')
 assert.equal(s,i===154?54.1804:b[c])
}
assert(find(153).points[0][2]<0&&find(154).points[0][2]>0)
assert.deepEqual(find(726).points[0].slice(0,3),['F',52.3516,9.4869])
for(const i of [192,320])assert.equal(find(i).kind,'flight')
// Plate 4 in Halpern, PDF p9, 5x clip [170,505,439,689] points.
// Use each compartment separately because the image scales differ.
const station=(a,c,u,v,x)=>a+(c-a)*(u-x)/(u-v)
const lin=x=>station(b.E,b.F,1132,649,x)
const crewPlate=x=>station(b.F,b.G,649,85,x)
const profile=x=>station(b.F,b.G,922,215,x)
const lateral=y=>(y-425)*14.02/396
console.log('Figure 4 estimates in metres', {
 linen:[1132,1061].map(lin),cooks:[171,85].map(crewPlate),
 landing:[575,519].map(crewPlate),centres:[507,696].map(lateral)
})
console.log('Exhibit 14b projection',[882,790].map(profile),'existing X101',find(101).points[0][1])
const x1=(9+5/12)*.3048,x2=(31+1.5/12)*.3048
assert(Math.abs(lateral(507)-x1)<.12&&Math.abs(lateral(696)-x2)<.16)
assert(Math.abs(lin(1061)-41.19)<.02&&Math.abs(crewPlate(171)-70.73)<.02)
const sections=x=>[-.53,0,.53].map(d=>clear(x,-(find(154).points[0][1]+d),'Bath'))
assert(nav.leisureFit.some(([k,n,x,s,w,h])=>k==='Bath'&&n==='Shampoo slab'&&Math.abs(x-x2)<w/2&&Math.abs(s-b.F-.53)<h/2))
assert.deepEqual(sections(x1),[true,true,true])
assert.deepEqual(sections(x2),[true,false,true])
assert.deepEqual(sections(5.98),[true,false,true])
console.log('F Deck printed',printed.join(''),'atlas',current.join(''),'F inner fitted and outer held',x1,x2)

for(const i of [151,156])assert.match(find(i).grade,/no opening in printed inquiry/)
assert.match(find(153).grade,/testimony places pair to starboard/)

// Test the real survey graph with two cuts made in memory only.
const g=json('docs/spaces/paths37.json')
const bands=[[b.E,b.F],[b.F,b.G]].map(([a,c])=>new Set(
 g.flatMap(([x,s,k],i)=>k==='f'&&x< -40&&s/10>a&&s/10<c?[i]:[])))
const region=new Set([...bands[0],...bands[1]])
const exits=band=>[...band].flatMap(i=>g[i].slice(4).filter(j=>!band.has(j)).map(j=>[i,j]))
const cuts=exits(bands[0]).filter(([,i])=>g[i][2]==='f')
assert.equal(cuts.length,2)
const stairs=bands.map(band=>exits(band).filter(([,i])=>g[i][2]!=='f'))
assert(stairs.every(a=>a.length>0))
const [[linenStart,previous],[linen,crew]]=cuts.sort(([i],[j])=>g[i][1]-g[j][1])
assert(g[linenStart][1]/10>b.E&&g[previous][1]/10<b.E&&g[linen][1]/10<b.F&&g[crew][1]/10>b.F)
const trials=[[39.14,41.86,-5.36],[72.92,70.36,-5.58]]
function nearest(level,s,x){
 let best=Infinity,idx
 g.forEach(([u,v,k],i)=>{
   if(k!==level)return
   const d=Math.hypot(x-u/10,s-v/10)
   if(d<best){best=d;idx=i}
 })
 assert(best<.5)
 return idx
}
const pairs=trials.map(([e,f,x])=>[nearest('E',e,x),nearest('f',f,x)])
function reach(remove,add=[]){
 const todo=[pairs[0][0]],seen=new Set(todo)
 for(const i of todo){
   const adj=g[i].slice(4).concat(add.flatMap(([a,c])=>i===a?[c]:i===c?[a]:[]))
   for(const j of adj){
     if(seen.has(j)||remove.some(([a,c])=>a===i&&c===j||a===j&&c===i))continue
     todo.push(j);seen.add(j)
   }
 }
 return bands.map(band=>[...band].filter(i=>seen.has(i)).length)
}
const total=bands.map(band=>band.size)
assert.deepEqual(reach([]),total)
for(const cut of [[cuts[0]],[cuts[1]],cuts])assert.deepEqual(reach(cut),total)
assert.deepEqual(reach([...cuts,...stairs[0]]),[0,total[1]])
assert.deepEqual(reach([...cuts,...stairs[1]]),[total[0],0])
assert.deepEqual(reach([...cuts,...stairs.flat()]),[0,0])
console.log('Verified bypasses for',total,'survey vertices, cuts',cuts,'actual stair edges',stairs)
// Project an 860 mm stair with 48 mm guards and 232 mm walking radius.
// Stair ends are deliberately excluded from the bypass paths.
function occupied(x,s,k){
 return (k==='E'||k==='f')&&trials.some(([a,c,u])=>
   Math.abs(x-u)<.71&&s>Math.min(a,c)-.28&&s<Math.max(a,c)+.28)
}
function report(paths){
 const affected={E:[],f:[],Bath:[]}
 paths.forEach((line,i)=>{
   for(let j=1;j<line.length;j++){
     const [x,s,k]=line[j-1],[u,t,h]=line[j]
     if(k!==h||!['E','f','Bath'].includes(k))continue
     const n=Math.max(1,Math.ceil(Math.hypot(x-u,s-t)/.05))
     for(let a=0;a<=n;a++){
       const X=x+(u-x)*a/n,S=s+(t-s)*a/n
       if(k==='Bath'?Math.abs(S-find(154).points[0][1])<.5:k==='f'?X< -4&&S>b.E&&S<b.G:occupied(X,S,k)){
         if(affected[k].at(-1)!==i)affected[k].push(i)
         break
       }
     }
   }
 })
 return affected
}
console.log('lowerPaths affected',report(nav.lowerPaths))
if(existsSync('output/paths34.json'))console.log('raw paths affected',report(json('output/paths34.json')))
for(const [e,f,x] of trials){
 const rise=floor(x,-e,'E')-floor(x,-f,'f')
 const slope=Math.atan2(rise,Math.abs(e-f))*180/Math.PI
 assert(slope>43&&slope<47)
 for(let j=1;j<60;j++)for(const dx of [-.30,0,.30])for(const k of ['E','f'])
   assert(!clear(x+dx,-(e+(f-e)*j/60),k),[x,dx,e,j,k])
 console.log('Fitted E/F endpoints',e,f,x,'rise',rise,'pitch',slope)
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let count=0
function test(k,line,door){
 const d=door&&sys.leaves.find(l=>Math.abs(l.s-door[1])<.001&&Math.abs(l.x-door[0])<.001&&l.z< -9&&l.z> -13.4)
 if(door){
   assert(d,door)
   assert(!clear(d.x,-d.s,k))
   sys.set(d,true);sys.advance(1)
 }
 for(const speed of [1,3,6])for(const path of [line,[...line].reverse()]){
   const p={x:path[0][0],y:-path[0][1],level:k}
   assert(clear(p.x,p.y,k))
   for(const [x,s] of path.slice(1)){
     const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed)
     for(let j=0,n=Math.ceil(30*t);j<n;j++){
       walk(p,1,0,Math.atan2(dx,dy),t/n,speed)
       assert(!occupied(p.x,-p.y,k))
     }
     assert(k===p.level&&Math.hypot(p.x-x,p.y+s)<.001,JSON.stringify({p,x,s,k}))
   }
   count++
 }
 if(d){sys.set(d,false);sys.advance(1)}
}
useDoorCollision((x,s,k)=>sys.blocks(x,s,k)||occupied(x,s,k))
try{
 test('E',[[-5.78,38.3],[-6.40,38.3],[-6.40,42.5],[-5.78,42.5]])
 test('E',[[-5.78,69.7],[-6.54,69.7],[-6.54,73.55],[-5.78,73.55]])
 test('E',[[-6.54,69.7],[-6.54,72.27],[-8.2254,72.27]],[-7.0754,72.27])
 test('E',[[-5.78,69.7],[-4.81,69.7],[-4.81,70.6],[-3.2923,70.6]],[-4.4846,70.6])
 test('f',[[-5.655,69.7],[-6.54,69.7],[-6.54,70.98],[-8.14,70.98]],[-7,70.98])
 for(const s of [43.085,51.615])test('f',[[-5.155,42.35],[-5.155,s],[-7.15,s]],[-6,s])
}finally{useDoorCollision()}
console.log(count,'bypass and approach walks, alongside both service stairs')

// Measure eye clearance above the finished flights, allowing one riser above the smooth walking slope.
const meshes=[]
const bounds=new Box3(new Vector3(-7.4,-13.5,37),new Vector3(-4,-7,74))
for(const file of ['shell','well','fine-well','amidships','fine-amidships','amidships-deck-lower','amidships-deck-main','room-amidships-4','bridge','fine-bridge','bridge-deck-lower','bridge-deck-main',
 'room-bridge-0','room-bridge-1','room-bridge-2','room-bridge-3','room-bridge-4']){
  const bytes=readFileSync('dist/form/'+file+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
    o.material.side=DoubleSide
    o.geometry.boundsTree=new MeshBVH(o.geometry)
    o.raycast=acceleratedRaycast
    meshes.push(o)
  })
}
for(const [e,f,u] of trials){
 const hits={}
 for(let i=0;i<=32;i++)for(let j=-3;j<=3;j++){
  const t=i/32,s=e+t*(f-e),x=u+j*.11
  const base=(1-t)*floor(x,-e,'E')+t*floor(x,-f,'f')
  const ray=new Raycaster(new Vector3(x,base+.22,s),new Vector3(0,1,0),0,1.78)
  for(const h of ray.intersectObjects(meshes,false)){
   const name=h.object.userData.name||h.object.parent.userData.name
   // The buff nosing overhangs the next riser by 34 mm. On these
   // near-45° stairs it can rise up to 0.24 m above the smooth slope.
   // Study 300 separately casts from the surface of every tread.
   if(name==='shell.buff'&&h.point.y-base<=.24)continue
   const w=hits[name]??={min:1e4,max:-1e4,n:0}
   w.min=Math.min(w.min,s);w.max=Math.max(w.max,s);w.n++
  }
 }
 assert.deepEqual(hits,{})
 console.log('Obstructions above tread allowance',u,hits)
}
for(const [k,u,a,c] of [['E',-6.4,38.3,42.5],['E',-6.54,69.7,73.55],['f',-6.54,69.7,70.98],['E',-4.81,69.7,70.6]]){
 let min=Infinity,which
 for(let i=0;i<=64;i++)for(let j=-1;j<=1;j++){
  const s=a+(c-a)*i/64,x=u+j*.21
  const base=floor(x,-s,k)
  const ray=new Raycaster(new Vector3(x,base+.03,s),new Vector3(0,1,0),0,3)
  const h=ray.intersectObjects(meshes,false)[0]
  if(h&&h.distance<min){min=h.distance;which=[h.object.userData.name,s,x]}
 }
 assert(Number.isFinite(min)&&min>2)
 console.log('Bypass headroom from local floor',k,u,min+.03,which)
}
