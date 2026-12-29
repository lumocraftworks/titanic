// G postal work. Verify actual letter edges, open sack bores, support and room access.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster,Group} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,walk,useDoorCollision,travelSpeed,zone,guidance,floor,clear,views,shortcuts} from './walk.js'
import {evidence} from './evidence.js'
import {doorSystem} from './doors.js'

const near=(a,b,t=.00005)=>assert(Math.abs(a-b)<t,JSON.stringify([a,b]))
const k='g',z=(x,s)=>floor(x,-s,k)
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const doors=sys.leaves.filter(d=>d.level===k&&['Sea post office','Registered letters','Mail sorting room'].some(title=>d.label==='G Deck · '+title))
assert.equal(doors.length,3)
const still=[],moving=new Group()
const bounds=new Box3(new Vector3(3,-15,11),new Vector3(11,-11,21))
for(const region of ['shell','well','fine-well','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   const key=o.userData.name
   if(key?.includes('.LowerLeaf.')&&sys.bind(moving,key,o.geometry,o.material))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   still.push(o)
 })
}
const id=h=>h?.object.userData.name||h?.object.name
const trace=(x,s,h,dx,ds,dh,len,items=still)=>new Raycaster(new Vector3(x,h,s),new Vector3(dx,dh,ds),0,len).intersectObjects(items,false)[0]
const shelf=z(8.61,17.22),table=z(7.23,13.12),stand=z(7.98,14.10)
let packets=0,clips=0,bores=0
function packet(x,s,b,h,bank){
 const down=(u,v)=>trace(x+u,s+v,b+h+.011,0,0,-1,.02)
 const region=bank+'.Letters621.'
 for(const [u,v] of [[-.061,0],[.061,0],[.015,-.038],[.015,.038]]){
   const top=down(u,v)
   assert.equal(id(top),region+'chalk')
   near(top.point.y,b+h)
 }
 near(down(.067,0).point.y,b+h-.001)
 near(down(.02,.044).point.y,b+h-.001)
 assert.equal(id(down(0,0)),region+'buff')
 // At half the nominal slip thickness, pick the four physical edges.
 for(const side of [-1,1]){
   near(trace(x+side*.069,s,b+h-.0005,-side,0,0,.025).distance,.069-.127/2)
   near(trace(x+.02,s+side*.048,b+h-.0005,0,-side,0,.025).distance,.048-.079375/2)
 }
 const seat=trace(x+.015,s,b-.006,0,0,1,.012)
 near(seat.point.y,b)
 packets++
}
for(const [i,u] of [-.89,-.46,0,.38,.98].entries())
 packet(8.61+u,17.45,shelf+.936,.042+.014*(i%3),'bridge')
for(const [c,r] of [[0,0],[2,1],[3,3],[4,0],[5,2],[7,3],[9,1],[11,2]])
 packet(8.61+(c-5.5)*.231,17.11,shelf+.958+r*.174,.056,'bridge')
for(let i=0;i<4;i++)packet(7.16,13.56-.28*i,table+.903,.05+.008*i,'well')
// All 60 cubbies retain a clear horizontal sightline over the bundles.
for(let i=0;i<12;i++)for(let j=0;j<5;j++){
 const back=trace(8.61+(i-5.5)*.231,17.82,shelf+1.028+j*.174,0,-1,0,1.2)
 assert.equal(id(back),'bridge.Sorting162.deck')
 near(back.point.z,16.849)
}
for(const s of [13.53,14.10,14.67]){
 for(let i=0;i<17;i++){
   const a=i*Math.PI*2/17,dx=.048*Math.cos(a),ds=.048*Math.sin(a)
   const bottom=trace(7.98+dx,s+ds,stand+1.12,0,0,-1,1.31)
   if(s===14.10)near(bottom.point.y,z(7.98+dx,s+ds),.005)
   else{
     assert.equal(id(bottom),'well.OpenBag621.deck')
     near(bottom.point.y,stand+.092)
   }
   bores++
 }
 if(s===14.10)continue
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4,dx=Math.cos(a),ds=-Math.sin(a)
   const loop=trace(7.98,s,stand+.875,dx,ds,0,.28)
   assert.equal(id(loop),'well.OpenBag621.iron')
   near(loop.distance,48*.0254/(2*Math.PI)-.012)
   const tie=trace(7.98+dx*.268,s+ds*.248,stand+.95,0,0,-1,.05)
   assert.equal(id(tie),'well.OpenBag621.buff')
   clips++
 }
}
useDoorCollision(sys.blocks)
let steps=0,walks=0
try{
 for(const d of doors){
   assert(!clear(d.x,-d.s,k))
   assert(sys.set(d,true))
 }
 sys.advance(1)
 sys.sync(moving)
 moving.updateMatrixWorld(true)
 const all=[...still,...moving.children.filter(o=>bounds.intersectsBox(new Box3().setFromObject(o)))]
 assert(all.length>still.length)
 for(const code of ['BAGS621','SLIPS621']){
   const [label,x,y,yaw,pitch,level]=views[shortcuts.indexOf(code)]
   assert.equal(zone(x,y,k),label.split(' · ').slice(0,2).join(' · '))
   assert.equal(views.filter(v=>v[0]===label).length,1)
   assert.equal(level,k)
   assert(clear(x,y,k))
   assert(!guidance({x,y,level}).includes('inferred'))
   const info=evidence(label)
   assert(info.links.some(([url])=>url.includes('5093806')))
   assert(info.links.some(([url])=>url.includes('79935')))
   for(const eye of [1.65,1.15]){
     const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw)).normalize()
     const target=new Raycaster(new Vector3(x,z(x,-y)+eye,-y),dir,0,2.2).intersectObjects(all,false)[0]
     if(code==='BAGS621')assert.equal(id(target),'well.OpenBag621.deck')
     else if(eye===1.65)assert.equal(id(target),'bridge.Letters621.chalk')
   }
 }
 const index=all.map(m=>{
   if(!m.geometry.boundsTree)m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   return [m,m.matrixWorld.clone().invert(),new Box3().setFromObject(m)]
 })
 for(const path of nav.post621)for(const hz of [20,30,60])for(const speed of [1,3,6])for(const line of [path,[...path].reverse()]){
   const pos={x:line[0][0],y:-line[0][1],level:k}
   for(const [X,S] of line.slice(1)){
     const dx=X-pos.x,dy=-S-pos.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*hz)
     for(let j=0;j<n;j++){
       assert(!walk(pos,1,0,Math.atan2(dx,dy),time/n,speed))
       assert(pos.level===k&&clear(pos.x,pos.y,k))
       const h=z(pos.x,-pos.y)
       const box=new Box3(new Vector3(pos.x-.21,h+.06,-pos.y-.21),new Vector3(pos.x+.21,h+1.82,-pos.y+.21))
       for(const [m,inv,b] of index)if(b.intersectsBox(box))assert(!m.geometry.boundsTree.intersectsBox(box,inv),JSON.stringify([m.name,pos]))
       const contact=trace(pos.x,-pos.y,h+.064,0,0,-1,.12)
       // The door thresholds stand 35 mm above their local reference.
       if(id(contact)?.endsWith('.FixedJamb.LowerLeaf.iron'))near(contact.point.y,h+.035,.006)
       else near(contact?.point.y,h,.016)
       steps++
     }
     near(pos.x,X);near(-pos.y,S)
   }
   walks++
 }
}finally{useDoorCollision(null)}
if(!process.argv.includes('--geometry621')){
 const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
 const root=graph.findIndex(([x,s,t])=>t==='U'&&s===-113&&x===0)
 const active=new Set([root])
 for(const i of active)for(const edge of graph[i].slice(4))active.add(edge)
 for(const path of nav.post621)for(const [X,S] of path)
   assert(graph.some(([x,s,t,,...edges],i)=>t===k&&active.has(i)&&edges.some(j=>{
     // Survey compression drops intermediate points on straight runs.
     const [u,v,K]=graph[j],dx=u-x,ds=v-s
     if(K!==k||dx*dx+ds*ds===0)return false
     const r=Math.max(0,Math.min(1,((10*X-x)*dx+(10*S-s)*ds)/(dx*dx+ds*ds)))
     return Math.hypot((x+r*dx)/10-X,(s+r*ds)/10-S)<.09
   })),[X,S])
}
console.log({packets,clips,bores,steps,walks})
