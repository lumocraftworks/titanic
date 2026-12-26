// Compare the delivered eight single-room pairs with both hinges in motion.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group,Scene,PerspectiveCamera,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,p,nav,useDoorCollision,clear} from './walk.js'
import {fine} from './sections.js'
import {doorSystem} from './doors.js'
import {mirrorPool} from './mirror220.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const list=sys.leaves.filter(d=>d.study===392||(d.study===412&&d.ux))
assert.equal(list.length,8)
assert.equal(nav.fit392.length,36)
const packs=Object.keys(fine).filter(k=>k.startsWith('room-bridge-392-'))
assert.equal(packs.length,4)
const g=new Group(),plates=g.userData.plates220=new Set()
const staticFit=new Map()
let tris=0
for(const key of ['bridge',...packs]){
 const bytes=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const id=o.userData.name
   if(key==='bridge'&&!id?.includes('.ForwardLeaf.'))return
   const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(key!=='bridge')tris+=(geo.index?.count??geo.attributes.position.count)/3
   plates.add(id)
   if(sys.bind(g,id,geo,o.material)||key==='bridge')return
   const kind=id.split('.')[1].replace('392','')
   const v=geo.attributes.position
   for(let i=0;i<v.count;i++){
     const x=v.getX(i),s=v.getZ(i)
     const row=nav.fit392.find(([,k,a,b,w,h])=>k===kind&&Math.abs(a-x)<=w/2+.00001&&Math.abs(b-s)<=h/2+.00001)
     assert(row,[id,x,s].join(' '))
     staticFit.set(row,(staticFit.get(row)||0)+1)
   }
 })
}
assert.equal(staticFit.size,36)
assert.equal(g.userData.mirrorHinges.size,16)
useDoorCollision(sys.blocks)
const target=new PerspectiveCamera(68,1,.035,60)
const ray=new Raycaster(),renderer={shadowMap:{needsUpdate:false},getRenderTarget(){},setRenderTarget(){},render(){}}
let routes=0,reflections=0
for(const d of list){
 const label=d.label.split(' ')[0]
 const leaf=sys.leaves.find(o=>o.label===label&&o.family==='ForwardLeaf')
 const [, ,x,s,w,h]=nav.fit392.find(([id,k])=>id===label&&k==='Wardrobe')
 const [, ,a,b,W,H]=nav.fit392.find(([id,k])=>id===label&&k==='Dresser')
 assert(Math.abs(w-.0254*26)<1e-6&&Math.abs(H-.0254*33)<1e-6)
 const hand=Math.sign(x),into=Math.sign(s-leaf.s)
 const station=leaf.s+into*1.45
 assert(!clear(a,-b,'B')&&!clear(x,-s,'B'))
 assert(Math.sign(d.hx-d.x)===hand)
 const row=nav.mirrors220.find(r=>r.hinge===d.label)
 const room=new Scene(),manager={live:new Map([['test',g]])}
 const pool=mirrorPool(room,[row],manager,renderer)
 sys.set(leaf,true)
 // Half-degree samples of the entrance panel, including rails and handle.
 let count=0
 for(let i=0;i<=180;i++){
   const c=Math.cos(leaf.turn*i*Math.PI/360),r=Math.sin(leaf.turn*i*Math.PI/360)
   for(const {ranges,original:v} of g.userData.doors)for(const span of ranges)if(span.leaf===leaf){
     for(let j=span.start;j<span.end;j+=3){
       const u=v[j]-leaf.hx,t=v[j+2]-leaf.hs
       assert((x-leaf.hx-c*u-r*t)*hand-w/2>.091,label)
       assert((b-leaf.hs-c*t+r*u)*into-H/2>.083,label)
       count++
     }
   }
 }
 assert(count>0)
 sys.advance(1)
 for(const y of [p.seated,p.standing]){
   const eye=new Vector3(x,floor(x,-station,'B')+y,station)
   const dir=new Vector3(0,0,-into)
   assert.equal(sys.target(eye,dir,'B')?.label,d.label)
   assert.notEqual(sys.target(eye,dir,'C')?.label,d.label)
 }
 for(const speed of [1,3,6])for(const back of [false,true]){
   const path=[[leaf.x,leaf.s-.42*into,'B'],[leaf.x,station,'B'],[x,station,'B']]
   if(back)path.reverse()
   const [u,t]=path.shift(),pos={x:u,y:-t,level:'B'}
   for(let i=0;path.length&&i<500;i++){
     const r=stepRoute(pos,path,i%2?.016:.08,speed,sys)
     assert(!r.blocked,JSON.stringify({label,pos,speed,back}))
   }
   assert(!path.length)
   routes++
 }
 sys.set(d,true)
 for(let i=0;i<=90;i++){
   if(i)sys.advance(1/270)
   sys.sync(g)
   assert(clear(x,-station,'B'),label)
   // Test the whole moving assembly, including the projecting knob.
   // At the hinge end the stile is 5 mm behind the pivot. The far edge
   // retreats past the other stile as soon as the panel starts opening.
   for(const {ranges,p:verts} of g.userData.doors)for(const span of ranges)if(span.leaf===d){
     for(let j=span.start;j<span.end;j+=3){
       const u=(verts[j]-x)*hand,v=(verts[j+2]-leaf.s)*into
       assert(u>-.292&&u<.3302&&v>.50&&v<1.117,label)
       if(u>.292)assert(v>.532,label+' stile')
     }
   }
   const c=Math.cos(d.angle),r=Math.sin(d.angle)
   const n=new Vector3(r*into,0,c*into)
   const center=new Vector3(d.hx+c*(row.center[0]-d.hx)+r*(row.center[2]-d.hs),row.center[1],
     d.hs+c*(row.center[2]-d.hs)-r*(row.center[0]-d.hx))
   target.position.copy(center).addScaledVector(n,.56)
   target.lookAt(center)
   pool.update(target,true,false)
   const face=room.children[0]
   assert(face?.visible&&face.position.distanceTo(center)<.00061)
   ray.set(face.position,n.clone().negate())
   const hit=ray.intersectObjects(g.children,false).find(v=>v.object.name===row.owner)
   assert(hit&&Math.abs(hit.distance-.0006)<.00001,label)
   reflections++
 }
 assert(Math.abs(d.angle)>1.57)
 assert(sys.blocks(d.hx+d.dx*.5,d.hs+d.ds*.5,'B'))
 manager.live.clear()
 pool.update(target,true,false)
 assert(!room.children.length)
 sys.set(d,false)
 sys.set(leaf,false)
 sys.advance(1)
 sys.sync(g)
}
useDoorCollision(null)
console.log(tris,'optional triangles,',routes,'wardrobe walks,',reflections,'moving glass checks')
