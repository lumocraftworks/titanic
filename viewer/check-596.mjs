// Probe the two cargo returns all the way to B. Keep the crew route separate.
import assert from 'node:assert/strict'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import {q,nav,clear,floor,zone,guidance,walk,travelSpeed,ladder,escapeAt} from './walk.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
const meshes=[],box=new Box3(new Vector3(-7,-25,-23),new Vector3(7,-12,-8))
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
const low=s=>floor(q.cargo563[2],-s,'Peak')-2.4384
const {spaces,bulkheads:{A,B}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const [,k,,b,,H,,v,,r,lane]=q.cargo37[0]
const [depth,rim]=q.cargo563
const {end,inner,frames,paths}=nav.return596
const near=(u,v,t=.001)=>assert(Math.abs(u-v)<t,[u,v,t])
near(B-A,45*.3048)
near(end,B)
near(spaces.find(s=>s.id==='Lower002').box[1],end)
near(b-v,.0212)
near(end-b,2.9868)
near(inner-r,.1014)
near(depth+H,2.4384)
assert.equal(frames.length,5)
assert.equal(paths.length,2)
let floorSections=0,sides=0,head=Infinity,inset=Infinity,walks=0,steps=0,area=0
const chalk=o=>id(o)==='shell.Hold1.chalk'
const deck=o=>id(o)==='shell.Hold1.deck'
const xs=(h,s,d)=>cast(h*3.08,s,low(s)+d,h,0,0,5)
const span=(h,s)=>h*xs(h,s,.0005).find(chalk).point.x-inner
const breadth=[]
for(const h of [-1,1]){
 const x=h*3.08
 // The old central stop remains a lined face, with a clear flank on each side.
 for(const t of [.065,.82,1.95]){
   near(cast(h*lane,b-.05,low(b)+t,0,1,0,.12).find(chalk)?.point.z,b)
   assert(!cast(x,b-.05,low(b)+t,0,1,0,.12).length)
   const stop=cast(x,B-.12,low(B)+t,0,1,0,.24)
   near(stop.find(chalk)?.point.z,B)
   if(low(B)+t<q.levels.Cargo+q.cargo37[1][5])near(stop.find(o=>id(o)==='shell.Hold2.chalk')?.point.z-B,.0732)
   const trunk=cast(x,-10,low(-10)+t,-h,0,0,1)
   near(trunk[0].point.x*h,inner)
   near(inner-trunk.find(o=>id(o)==='shell.chalk')?.point.x*h,.05)
 }
 assert(!clear(h*lane,-b,k)&&!clear(x,-B,k))
 const limits=[b+.0001,...frames,B-.0001]
 for(const [j,s] of frames.entries()){
   near(s,A+(18+j)*.6096)
   const rib=up(x,s,low(s)+.3,2.2)[0]
   assert.equal(id(rib),'bow.HoldFrame204.iron')
   near(rib.point.y-low(s),H-.254)
 }
 for(let j=1;j<limits.length;j++){
   const u=limits[j-1],v=limits[j]
   area+=(v-u)*(span(h,u)+span(h,v))/2
 }
 // Independent half-breadth at B on each of the two deck lines.
 breadth.push([.001,H+depth].map(d=>xs(h,B-.001,d).find(hull).point.x*h))
 for(const s of [b-.001,...frames,...Array.from({length:101},(_,j)=>b+.001+j*(B-b-.002)/100)]){
   const z=low(s)
   for(const l of [2.27,2.65,3.08,3.48]){
     const y=h*l,rows=up(y,s,z-.15,2.7)
     for(const dy of [0,H+depth]){
       assert(rows.some(o=>deck(o)&&Math.abs(o.point.y-z-dy)<.001),[l,s,dy])
       assert(rows.some(o=>chalk(o)&&Math.abs(o.point.y-z-dy+depth)<.001),[l,s,dy-depth])
     }
     const height=rows.find(o=>o.point.y>z+.1).point.y-z
     assert(height>1.85,[y,s,height])
     head=Math.min(head,height)
     floorSections++
   }
   if(s<b)continue
   if(B-s>.30)assert(clear(x,-s,k))
   assert(!clear(h*(inner-.08),-s,k))
   for(const t of [.01,.45,1.1,1.6,H-.01]){
     const out=xs(h,s,t)
     const gap=h*(out.find(hull).point.x-out.find(chalk).point.x)
     assert(gap>.15&&gap<.39,[s,t,h,gap])
     inset=Math.min(gap,inset)
     near(cast(x,s,z+t,-h,0,0,1).find(chalk)?.point.x*h,inner)
     sides++
   }
 }
 const route=paths.find(p=>p[0][0]*h>0)
 assert.deepEqual(route,[[h*lane,b-.54,k],[x,b-.54,k],[x,B-.54,k]])
 assert(nav.lowerPaths.some(row=>JSON.stringify(row)===JSON.stringify(route)))
 assert(zone(x,-B+.54,k).includes(h<0?'port':'starboard'))
 assert.match(guidance({x,y:-B+.54,level:k}),/stairs enclosed/)
 for(const path of [route,[...route].reverse()])for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const p={x:path[0][0],y:-path[0][1],level:k}
   for(const [l,t] of path.slice(1)){
     const dx=l-p.x,dy=-t-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*hz)
     for(let i=0;i<n;i++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),time/n,speed))
       assert(p.level===k&&clear(p.x,p.y,k)&&!ladder(p)&&!escapeAt(p))
       const z=floor(p.x,p.y,k)
       const base=cast(p.x,-p.y,z+.03,0,0,-1,rim+.05).find(deck)
       near(base?.point.y,low(-p.y)+(Math.abs(p.x)<r&&-p.y<v?rim:0))
       assert(!up(p.x,-p.y,z+.025,1.825).length)
       steps++
     }
     near(p.x,l)
     near(-p.y,t)
   }
   walks++
 }
}
if(!process.argv.includes('--geometry596')){
 const group=new Set([graph.findIndex(r=>r[2]===k)])
 for(const i of group){
   assert.equal(graph[i][2],k)
   for(const j of graph[i].slice(4))group.add(j)
 }
 assert.equal(group.size,graph.filter(r=>r[2]===k).length)
 for(const h of [-1,1])assert([...group].some(i=>graph[i][0]===h*31&&graph[i][1]===-95))
 console.log('Separate Lower002 samples',group.size)
}
console.log({floorSections,sides,head,inset,walks,steps,area,breadth})
