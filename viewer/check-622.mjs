// No. 1 tween deck. Enforce the condition of a closed inspection.
import assert from 'node:assert/strict'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {evidence} from './evidence.js'
import {q,nav,clear,floor,zone,guidance,walk,travelSpeed,views,shortcuts,escapeAt,ladder} from './walk.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
const meshes=[],box=new Box3(new Vector3(-8,-18,-23),new Vector3(8,-11,-8))
for(const part of ['shell','bow','fine-bow','well','fine-well']){
 const f=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!box.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const cast=(x,s,z,X,S,Z,l)=>new Raycaster(new Vector3(x,z,s),new Vector3(X,Z,S),0,l).intersectObjects(meshes,false)
const up=(x,s,z,l)=>cast(x,s,z,0,0,1,l)
const id=o=>o.object.userData.name||o.object.name
const hull=o=>id(o).startsWith('Hull_stations')
const {A,B}=atlas.bulkheads
const [,,a,b,,,u,v,,r]=nav.cargo37[0]
const [,rim,axis]=q.cargo563
const {paths,frames,head}=nav.tween622
const {inner}=nav.return596
assert.equal(q.levels.Tween,q.levels.Peak)
const k='Tween',z=s=>floor(axis,-s,'Peak')
const near=(x,y,t=.001)=>assert(Math.abs(x-y)<t,[x,y,t])
near(B-A,45*.3048)
near(a-A,.3192)
near(v-u,12*.3048)
near(r,7*.3048)
near(b-v,.0212)
const space=atlas.spaces.find(r=>r.id==='Orlop002')
assert.deepEqual(space.access,['X121','X188','X240','X241','X253','X254'])
for(const n of [188,189,331])
 assert(['proposed','review'].includes(atlas.links.find(r=>r.id==='X'+n).kind))
const pos=views[shortcuts.indexOf('TWEEN622')]
assert.deepEqual(pos.slice(1),[0,19.5,Math.PI,-.24,k])
assert.equal(zone(0,19.5,k),pos[0])
assert.match(guidance({x:0,y:19.5,level:k}),/Inspection only/)
assert(evidence(pos[0]).links.some(([url])=>url.includes('Wilding03')))
const wall=o=>id(o)==='shell.Tween622.chalk'
const plate=o=>id(o)==='shell.Hold1.deck'
const frame=o=>id(o)==='bow.TweenFrame622.iron'
for(const eye of [1.65,1.15]){
 const ray=cast(0,-pos[2],z(-pos[2])+eye,0,Math.cos(pos[4]),Math.sin(pos[4]),9)
 const first=ray[0]
 assert(plate(first)||id(first)==='shell.Hold1.iron')
 assert(first.point.z>u&&first.point.z<v)
 near(first.point.y,z(first.point.z)+rim,.004)
}
// Plate V, partial transverse strokes. Independent A to B scale for each deck.
for(const [L,R,c,d,i,j,half] of [[754,211,510,510,217,422,2.57],[726,185,482,488,321,517,2.49]]){
 const cell=(B-A)/(L-R)
 for(const x of [c,d])near(B-(x-R)*cell,frames[9],.10)
 near((j-i)*cell,half*2,.05)
}
let area=0,inset=Infinity,minimum=Infinity,support=0,walls=0,steps=0,walks=0
for(const h of [-1,1]){
 for(const d of [.06,1.2,2.19]){
   const along=(x,s,ds)=>cast(x,s,z(s)+d,0,ds,0,.24).find(wall)?.point.z
   near(along(h*1,a+.12,-1),a)
   near(along(h*1,b-.12,1),b)
   assert.equal(along(h*3,b-.12,1),undefined)
   near(along(h*3,B-.12,1),B)
   near(cast(h*3,-10,z(-10)+d,-h,0,0,1).find(wall)?.point.x,h*inner)
 }
 assert(!clear(h,-b,k)&&!clear(h*3,-B,k)&&!clear(h,-a,k))
 for(const [l,e,lo] of [[a,b,0],[b,B,inner]]){
   for(let i=0;i<108;i++){
     const s=l+(e-l)*(i+.5)/108,x=h*(lo+.003)
     const side=d=>cast(x,s,z(s)+d,h,0,0,8)
     const width=side(.0005).find(wall).distance+.003
     area+=width*(e-l)/108
     for(const height of [.0005,.8,1.5,2.2]){
       const ray=side(height)
       const gap=ray.find(hull)?.distance-ray.find(wall)?.distance
       assert(gap>.15&&gap<.41,[s,h,height,gap])
       inset=Math.min(inset,gap)
       walls++
     }
     for(const t of [.027,.35,.63,.999]){
       const X=h*(lo+t*width)
       const hatch=s>u&&s<v&&Math.abs(X)<r
       const floorHit=up(X,s,z(s)-.015,.30).filter(plate)
       near(floorHit.at(-1)?.point.y,z(s)+(hatch?rim:0))
       const overhead=up(X,s,z(s)+1.84,1)
       if(hatch)near(overhead.find(o=>id(o)==='shell.iron')?.point.y,floor(X,-s,'g'),.003)
       else near(overhead.find(wall)?.point.y,z(s)+head)
       support++
     }
   }
 }
 assert.equal(frames.length,22)
 for(const s of frames){
   const x=h*(s>b?3:s>u&&s<v?2.75:1)
   const beam=up(x,s,z(s)+.33,2.4).find(frame)
   near(beam?.point.y,z(s)+head-.254)
   if(s>u&&s<v)assert(!up(h,s,z(s)+.33,2.4).some(frame))
 }
}
// Check a 420 mm walking width up to full standing height. Its feet
// may rise early on the approach to the raised boards.
const bodies=meshes.map(m=>[m,m.matrixWorld.clone().invert(),new Box3().setFromObject(m)])
function probe(x,s){
 const rise=floor(x,-s,k)-z(s)
 const hatch=Math.min(s-u,v-s,r-Math.abs(x))
 near(rise,rim*Math.max(0,Math.min(1,1+hatch/.21)))
 const leg=cast(x,s,z(s)+.30,0,0,-1,.36).find(plate)
 near(leg?.point.y,z(s)+(hatch>=0?rim:0))
 const origin=z(s)+rise
 const first=up(x,s,origin+.3,2.6)[0].point.y-origin
 assert(first>=1.82,[x,s,first])
 minimum=Math.min(minimum,first)
 const box=new Box3(new Vector3(x-.21,origin+.28,s-.21),new Vector3(x+.21,origin+1.82,s+.21))
 for(const [m,inv,bb] of bodies)if(bb.intersectsBox(box))
   assert(!m.geometry.boundsTree.intersectsBox(box,inv),[x,s,origin,m.userData.name])
}
for(const path of paths){
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const route of [path,[...path].reverse()]){
   const p={x:route[0][0],y:-route[0][1],level:k}
   for(const [x,s] of route.slice(1)){
     const dx=x-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*hz)
     for(let i=0;i<n;i++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),time/n,speed))
       assert(p.level===k&&clear(p.x,p.y,k)&&!ladder(p)&&!escapeAt(p))
       probe(p.x,-p.y)
       steps++
     }
     near(p.x,x);near(-p.y,s)
   }
   walks++
 }
}
// Sweep the exposed edges of the raised cover under the short transverse beams.
let edgeProbes=0,worstShoulder=Infinity
for(const s of frames.filter(s=>s>u&&s<v))for(const hand of [-1,1]){
 const x=hand*(r-.002),S=s-.209
 const hit=up(x+hand*.208,s,z(s)+.30,2.5).find(frame)
 const gap=hit.point.y-floor(x,-S,k)
 assert(gap>1.82&&gap<1.84,[gap,x,S])
 worstShoulder=Math.min(worstShoulder,gap)
 probe(x,S)
}
for(const s of frames.flatMap(s=>[s-.21,s,s+.06,s+.204])){
 for(const h of [-1,1]){
   let x=h*6
   while(!clear(x,-s,k)&&Math.abs(x)>.02)x-=h*.01
   if(!clear(x,-s,k))continue
   probe(x,s);edgeProbes++
   if(clear(h*(r-.001),-s,k)){probe(h*(r-.001),s);edgeProbes++}
 }
}
for(let x=-2.45;x<2.45;x+=.05)for(const s of [u-.21,u-.002,u+.002,u+.21,v-.21,v-.002,v+.002,v+.21])if(clear(x,-s,k)){probe(x,s);edgeProbes++}

for(const [level,half] of [[k,2.57],['ForeLower',2.49]]){
 const web=frames[9]
 for(const h of [-1,1]){
   assert(clear(h*(half-.26),-web,level)&&!clear(h*(half-.18),-web,level))
   const stop={x:h*(half+.05),y:-web+.39,level}
   for(let j=0;j<8;j++)assert(!walk(stop,1,0,Math.PI,1/60,6))
   assert(-stop.y<web-.21)
   for(const d of [.05,.96,1.87]){
     const hits=x=>cast(h*x,web-.09,floor(h,-web,level)+d,0,1,0,.18).filter(o=>id(o)==='shell.Tween622.iron')
     assert.equal(hits(half-.005).length,0)
     const face=hits(half+.005)
     assert.equal(face.length,2)
     near(face[0].point.z,web-.020)
     near(face[1].point.z,web-.008)
   }
 }
}
if(!process.argv.includes('--geometry622')){
 const review=JSON.parse(readFileSync('docs/spaces/lower-access.json')).find(r=>r.id===space.id)
 assert(review.pending&&review.study===622&&review.visit==='TWEEN622')
 assert.equal(review.survey,'Separate route sample')
 const group=new Set([graph.findIndex(([x,s,t])=>t===k&&x===0&&s===-195)])
 for(const i of group){
   const [x,s,t,d,...edges]=graph[i]
   assert(t===k&&d==='Orlop'&&clear(x/10,-s/10,k))
   for(const j of edges)group.add(j)
 }
 assert.equal(group.size,graph.filter(r=>r[2]===k).length)
 for(const hand of [-1,1])assert([...group].some(i=>graph[i][0]===hand*31&&graph[i][1]>=-96))
 console.log('Orlop002 isolated samples',group.size)
}
console.log({support,walls,area,minimum,worstShoulder,inset,edgeProbes,walks,steps})
