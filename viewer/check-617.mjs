// Return around the after end of the mail stair and move through X1085.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster,Group} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,walk,useDoorCollision,travelSpeed,zone,guidance,floor,clear,views,shortcuts} from './walk.js'
import {evidence} from './evidence.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const Z=q.levels.Mail
const {bags,paths}=nav.mail617
const doorState=doorSystem(nav.leaves,[],nav.obstacles)
const door=doorState.leaves.find(d=>d.gate530==='X1085')
assert(door&&door.across==='Mail'&&door.level==='Baggage')
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(-5,-17,14),new Vector3(9,-13,22))
for(const region of ['shell','well','fine-well','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   const key=o.userData.name
   if(key?.includes('.MailLeaf530.')){
     assert(doorState.bind(moving,key,o.geometry,o.material))
     return
   }
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   fixed.push(o)
 })
}
const near=(a,b,t=.00005)=>assert(Math.abs(a-b)<t,JSON.stringify([a,b]))
const hit=(x,s,h,dx,ds,dh,len)=>new Raycaster(new Vector3(x,Z+h,s),new Vector3(dx,dh,ds),0,len).intersectObjects(fixed,false)[0]
const id=h=>h?.object.userData.name
const view=views[shortcuts.indexOf('MAIL617')]
const [title,x,y,yaw,pitch,k]=view
assert.equal(zone(x,y,k),title)
assert(k==='Mail'&&clear(x,y,k))
assert.match(guidance({x,y,level:k}),/aft end/)
const info=evidence(title)
for(const key of ['Boxhall','1906.pdf','/n320/'])assert(info.links.some(([url])=>url.includes(key)))
assert.equal(bags.length,17)
const head='bridge.Mail617.'
const materials=fixed.filter(o=>o.userData.name?.startsWith(head))
assert.deepEqual(materials.map(o=>o.userData.name.slice(head.length)).sort(),['chalk','deck','iron','port'])
const compare=48*.0254/Math.PI
near(compare,.3881,.0001)
const [canvas]=materials.filter(o=>o.userData.name===head+'deck')
const points=canvas.geometry.attributes.position
const boxes=bags.map(()=>new Box3())
for(let j=0;j<points.count;j++){
 const p=new Vector3().fromBufferAttribute(points,j).applyMatrix4(canvas.matrixWorld)
 const i=bags.findIndex(([u,v])=>Math.abs(u-p.x)<.22&&Math.abs(v-p.z)<.22)
 assert(i>=0,JSON.stringify(p))
 boxes[i].expandByPoint(p)
}
let minimum=Infinity
for(const [i,[u,v]] of bags.entries()){
 const box=boxes[i],side=i<12?-1:1
 near(box.min.y,Z)
 assert(box.max.y-Z>.74&&box.max.y-Z<.83)
 near(box.max.x-box.min.x,compare,.033)
 for(let j=0;j<i;j++)assert(!box.intersectsBox(boxes[j]))
 assert(!clear(u,-v,'Mail'))
 // Flat base touches the actual deck. Check the tag, seal and uprights
 // against the same physical sack, without inspecting generator vertices.
 const base=hit(u,v,-.04,0,0,1,.07)
 near(base.point.y,Z)
 const lip=hit(u,v,1.1,0,0,-1,.58)
 assert.equal(id(lip),head+'deck')
 const h=.715+.028*Math.sin(i*2.39996)
 const tag=hit(u+side*.40,v-.038,h-.11,-side,0,0,.26)
 assert.equal(id(tag),head+'chalk',i)
 near(tag.distance,.40-.2055)
 const seal=hit(u+side*.4,v-.011*Math.sin(i*2.39996),h+.012,-side,0,0,.35)
 assert.equal(id(seal),head+'port',i)
 near(seal.distance,.4-.074)
 const wall=hit(u,v,.30,-side,0,0,.6)
 assert.equal(id(wall),head+'deck')
 const outside=side===-1?8.74-box.max.x:box.min.x-5.34
 assert(outside>.14)
 minimum=Math.min(minimum,outside)
}
// Three strokes and an unmarked lower-right quadrant. The F must read
// left to right when facing starboard, and only on the sample label.
const [u,v]=bags[3],H=.715+.028*Math.sin(3*2.39996)
for(const [ds,dh,mat] of [[-.023,.109,'iron'],[.02,.042,'iron'],[.01,.078,'iron'],[.01,.109,'chalk']]){
 const p=hit(u-.4,v-.011*Math.sin(3*2.39996)+ds,H-dh,1,0,0,.25)
 assert.equal(id(p),head+mat)
}
for(const h of [1.15,1.65]){
 const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw)).normalize()
 const ray=new Raycaster(new Vector3(x,Z+h,-y),dir,0,2)
 const target=ray.intersectObjects(fixed,false)[0]
 assert.equal(id(target),head+(h===1.65?'iron':'deck'))
 if(h===1.65)near(target.point.y,Z+H-.078,.003)
}
// Keep the entire body and the four support corners clear in both
// directions, including the change of overhead at the 4.02 m seam.
useDoorCollision(doorState.blocks)
let walks=0,steps=0,automatic=0,minHead=Infinity
try{
 assert(!clear(0,-17.32,'Mail')&&!clear(0,-17.32,'Baggage'))
 assert(doorState.set(door,true));doorState.advance(1)
 doorState.sync(moving);moving.updateMatrixWorld(true)
 assert(moving.children.length===3)
 for(const m of moving.children)m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
 const index=[...fixed,...moving.children].map(m=>[m,m.matrixWorld.clone().invert(),new Box3().setFromObject(m)])
 for(const path of paths)for(const speed of [1,3,6])for(const hz of [20,30,60])for(const line of [path,[...path].reverse()]){
   const p={x:line[0][0],y:-line[0][1],level:line[0][2]}
   for(const [X,S,K] of line.slice(1)){
     const dx=X-p.x,dy=-S-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(t*hz)
     for(let j=0;j<n;j++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),t/n,speed))
       assert(clear(p.x,p.y,p.level))
       near(floor(p.x,p.y,p.level),Z)
       const body=new Box3(new Vector3(p.x-.21,Z+.005,-p.y-.21),new Vector3(p.x+.21,Z+1.82,-p.y+.21))
       for(const [m,inv,b] of index)if(b.intersectsBox(body))
         assert(!m.geometry.boundsTree.intersectsBox(body,inv),JSON.stringify([m.name,p]))
       for(const X of [p.x-.21,p.x+.21])for(const S of [-p.y-.21,-p.y+.21]){
         near(hit(X,S,.021,0,0,-1,.06)?.point.y,Z)
       }
       const overhead=hit(p.x,-p.y,.02,0,0,1,2.26)
       assert(overhead&&overhead.point.y-Z>1.90,JSON.stringify([id(overhead),p]))
       minHead=Math.min(minHead,overhead.point.y-Z)
       steps++
     }
     near(p.x,X);near(-p.y,S);assert.equal(p.level,K)
   }
   walks++
 }
 const link=[[4.88,18.65,'g'],...paths[0],[-4.02,9.64,'Baggage'],[-7.06,9.64,'g']]
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const line of [link,[...link].reverse()]){
   doorState.set(door,false);doorState.advance(1)
   const p={x:line[0][0],y:-line[0][1],level:'g'},plan=line.slice(1)
   let ticks=0
   while(plan.length){
     const r=stepRoute(p,plan,1/hz,speed,doorState)
     assert(++ticks<3000&&!r.blocked&&!r.to,JSON.stringify({p,r}))
     doorState.advance(1/hz)
   }
   assert(door.progress===1&&p.level==='g')
   near(p.x,line.at(-1)[0],.081);near(-p.y,line.at(-1)[1],.081)
   automatic++
 }
}finally{useDoorCollision(null)}
if(!process.argv.includes('--geometry617')){
 const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
 const home=graph.findIndex(([u,v,t])=>u===0&&v===-113&&t==='U')
 const live=new Set([home])
 for(const i of live)for(const edge of graph[i].slice(4))live.add(edge)
 for(const path of paths)for(const [X,S,K] of path)
   assert(graph.some(([u,v,t],i)=>live.has(i)&&t===K&&Math.hypot(X-u/10,S-v/10)<.085),[X,S,K])
 assert(![...live].some(i=>graph[i][2]==='Specie'))
 const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
 assert.equal(atlas.links.find(o=>o.id==='X292').kind,'proposed door')
 const edge=atlas.links.find(o=>o.id==='X1861')
 assert.equal(edge.kind,'open edge')
 assert.equal(edge.face,'s')
 assert.deepEqual(edge.spaces,['Orlop005','Orlop007'])
 const rows=readFileSync('docs/spaces/markers35.csv','utf8').trim().split('\n').filter(row=>row.startsWith('X1861,'))
 assert.equal(rows.length,2)
 for(const [i,s] of [14.92,19.94].entries()){
   const [,j,d,t,x,ok,level,dist]=rows[i].split(',')
   assert(+j===i+1&&d==='Orlop'&&+t===s&&+x===4.02&&ok==='yes'&&level==='Mail'&&+dist<.06)
   const left=graph.findIndex(([x,u,k])=>k==='Mail'&&Math.abs(u/10-s)<.055&&x<=40&&x>30)
   assert(left>=0&&live.has(left))
   assert([...live].some(i=>{
     const [x,u,k,...edges]=graph[i]
     return k==='Mail'&&Math.abs(u/10-s)<.055&&x<=40&&edges.slice(1).some(j=>graph[j][2]==='Mail'&&graph[j][0]>40)
   }))
 }
}
console.log({bags:bags.length,minimum,walks,steps,minHead,automatic})
