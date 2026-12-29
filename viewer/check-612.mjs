// Orlop006. A separate floor does not establish access over a coaming.
import assert from 'node:assert/strict'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {evidence} from './evidence.js'
import {q,nav,clear,floor,zone,guidance,walk,travelSpeed,views,shortcuts,escapeAt,ladder} from './walk.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
const meshes=[],box=new Box3(new Vector3(-1,-17,6),new Vector3(4,-13,10))
for(const part of ['shell','bow','fine-bow','well','fine-well','bridge','fine-bridge']){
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
const k='Specie',z=q.levels[k],a=6.72
const [,,,end,,H,b,,,r]=nav.cargo37[2]
const {C,D}=atlas.bulkheads
const near=(x,y,t=.00003)=>assert(Math.abs(x-y)<t,[x,y,t])
const room=atlas.spaces.find(o=>o.id==='Orlop006')
assert.deepEqual(room.box,[C,b,0,r])
assert.deepEqual(room.access,['X292'])
const door=atlas.links.find(o=>o.id==='X292')
assert.equal(door.kind,'proposed door')
assert.deepEqual(door.points,[['Orlop',b,1.78]])
const scale=(D-C)/595
near(C+106*scale,b,.003)
near(113*scale,r,.10)
near(33*scale,door.width,.01)
near(z,q.levels.Mail)
near(z,q.levels.Baggage)
near(z-.07-(q.levels.Cargo+H),.02)
near(b-a,2.68);near(r,3.048)
assert(b<end)
const view=views[shortcuts.indexOf('SPECIE612')]
assert.deepEqual(view.slice(1),[1.78,-8.9,-.15,-.33,k])
assert.equal(zone(1.78,-8.9,k),view[0])
assert.match(guidance({x:1.78,y:-8.9,level:k}),/Inspection only.*Viewpoints/)
const info=evidence(view[0])
for(const key of ['/n320/','botRepAccomo','GuardingGoldAtSea'])assert(info.links.some(([link])=>link.includes(key)))
assert(info.items.some(([,text])=>text.includes('another liner')))
const unique=hits=>hits.filter((o,i)=>!i||Math.abs(hits[i-1].distance-o.distance)>.00001)
const support=(x,s)=>unique(cast(x,s,z+.014,0,0,-1,.16))
const chalk='shell.Specie612.chalk'
let columns=0,sides=0,blocked=0,walks=0,steps=0
for(let i=0;i<61;i++)for(let j=0;j<51;j++){
 const x=(i+.19)*r/61,s=a+.06+(j+.33)*(b-a-.12)/51
 const floorHits=support(x,s)
 assert.equal(id(floorHits[0]),'shell.Specie612.deck')
 near(floorHits[0].point.y,z)
 near(floorHits[1].point.y,z-.07)
 near(floorHits[2].point.y,z-.09)
 const roof=unique(up(x,s,z+2.145,.16))
 assert.equal(id(roof[0]),chalk)
 near(roof[0].point.y,z+2.20);near(roof[1].point.y,z+2.235)
 columns++
}
// Cast through the two existing partitions from the room side, avoiding the rack.
for(let i=0;i<47;i++)for(const h of [.08,.5,1,1.65,2.14]){
 const s=a+.06+(i+.39)*(b-a-.12)/47
 for(const [x,d,wall] of [[0,-1,'BaggageHold529'],[r,1,'MailHold518']]){
   const hit=cast(x-.081*d,s,z+h,d,0,0,.16)[0]
   assert.equal(id(hit),'shell.'+wall+'.chalk')
   near(hit.point.x,x);sides++
 }
 const x=r*(i+.51)/47
 for(const [s,d] of [[a,1],[b,-1]]){
   const hit=cast(x,s-.012*d,z+h,0,d,0,.08).filter(o=>id(o)===chalk)
   near(hit[0].point.z,s);near(hit.at(-1).point.z,s+.06*d);sides++
 }
}
for(const x of [1.35,2.21]){
 const marker=cast(x,9.14,z+1,0,1,0,.21)[0]
 assert.equal(id(marker),'well.Specie612.iron');near(marker.point.z,b-.072)
}
for(const h of [.24,.84,1.44])for(const x of [.914,2.134]){
 const ledge=cast(x,7,z+h+.08,0,0,-1,.10)[0]
 assert.equal(id(ledge),'well.SpecieRack612.deck')
 near(ledge.point.y,z+h+.036)
 assert(!clear(x,-7,k))
}
for(const h of [1.15,1.65]){
 const [,x,y,yaw,pitch]=view
 const aim=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw)).normalize()
 const target=new Raycaster(new Vector3(x,z+h,-y),aim,0,3).intersectObjects(meshes,false)[0]
 assert.match(id(target),/^well[.]SpecieRack612[.]/)
}
near(2.2-q.cover594[0],1.7936)
assert.equal(Math.ceil(q.cover594[0]/q.maxRiser),2)
for(const level of [k,'Mail','Baggage'])for(const s of [b,b+.24,b+1]){
 assert(!clear(1.78,-s,level))
}
for(const [x,s,yaw] of [[1.78,8.9,Math.PI],[.4,8,-Math.PI/2],[2.6,8,Math.PI/2],[1.78,7.6,0]]){
 const p={x,y:-s,level:k}
 for(let i=0;i<20;i++)walk(p,1,0,yaw,1/20,6)
 assert(p.level===k&&clear(p.x,p.y,k))
 assert(p.x>=.21&&p.x<=r-.21&&-p.y>=7.415&&-p.y<=b-.27)
 assert(!ladder(p)&&!escapeAt(p))
 blocked++
}
const paths=nav.specie612
assert(paths.length===2)
for(const path of paths){
 assert(path.every(([,s,t])=>s>a&&s<b&&t===k))
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const route of [path,[...path].reverse()]){
   const p={x:route[0][0],y:-route[0][1],level:k}
   for(const [x,s] of route.slice(1)){
     const dx=x-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*hz)
     for(let i=0;i<n;i++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),time/n,speed))
       assert(p.level===k&&clear(p.x,p.y,k)&&!ladder(p)&&!escapeAt(p))
       near(floor(p.x,p.y,k),z)
       const body=new Box3(new Vector3(p.x-.21,z+.006,-p.y-.21),new Vector3(p.x+.21,z+1.82,-p.y+.21))
       for(const m of meshes)assert(!m.geometry.boundsTree.intersectsBox(body,m.matrixWorld.clone().invert()),[p.x,-p.y,m.userData.name])
       for(const X of [p.x-.21,p.x+.21])for(const S of [-p.y-.21,-p.y+.21])near(support(X,S)[0].point.y,z)
       steps++
     }
     near(p.x,x);near(-p.y,s)
   }
   walks++
 }
}
if(!process.argv.includes('--geometry612')){
 const review=JSON.parse(readFileSync('docs/spaces/lower-access.json')).find(o=>o.id===room.id)
 assert(review.pending&&review.study===612&&review.visit==='SPECIE612')
 assert.equal(review.survey,'Separate route sample')
 const root=graph.findIndex(([x,s,t])=>t===k&&x===18&&s===89)
 assert(root>=0)
 const group=new Set([root])
 for(const i of group){
   const [x,s,t,d,...edges]=graph[i]
   assert(t===k&&d==='Orlop'&&clear(x/10,-s/10,k))
   for(const j of edges)group.add(j)
 }
 assert.equal(group.size,graph.filter(r=>r[2]===k).length)
 assert(group.size>=8)
 console.log('Orlop006 isolated samples',group.size)
}
console.log({columns,sides,blocked,walks,steps})
