// Separate from the repeated straight cases. Probe the complete delivered
// angle cabinet, the moving mirror, both settees and the basin back fittings.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,DoubleSide,PerspectiveCamera,Ray,Scene,Vector3} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,p,clear,floor,useDoorCollision,views,shortcuts} from './walk.js'
import {fixtureAudit,hinge,measure,beyond,walkBothWays,probeGlass} from './fixture-audit.mjs'
import {mirrorPool} from './mirror220.js'

const key='room-bridge-392-5',q=Math.SQRT1_2
const {sys,group,moving,fixed}=await fixtureAudit(key)
const near=(a,b,t=.00001)=>assert(Math.abs(a-b)<t,[a,b])
const scene=new Scene(),renderer={shadowMap:{needsUpdate:false},getRenderTarget(){},setRenderTarget(){},render(){}}
const manager={live:new Map([[key,group]])}
const pool=mirrorPool(scene,nav.mirrors220,manager,renderer,nav,sys)
const bytes=readFileSync('dist/form/bridge.glb')
const {scene:bridge}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
bridge.updateMatrixWorld(true)
function washstand(hand){
 const vertices=[]
 bridge.traverse(o=>{
   if(!o.isMesh||!/(\.Accommodation\.Basin\.B|\.Cabinet38[67])\./.test(o.userData.name))return
   const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
   const v=(geo.index?geo.toNonIndexed():geo).attributes.position.array
   for(let i=0;i<v.length;i+=9){
     if(Math.abs(v[i]-hand*8.03)<.36&&Math.abs(v[i+2]-29.35)<.28)vertices.push(...v.subarray(i,i+9))
   }
 })
 assert(vertices.length>=1840*9)
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(vertices,3))
 geo.boundsTree=new MeshBVH(geo)
 return geo
}
let walks=0,targets=0,surfaces=0,selections=0
assert.equal(sys.leaves.filter(d=>d.study===434).length,2)
useDoorCollision(sys.blocks)
try{
 for(const hand of [-1,1]){
   const name=hand<0?'B-14':'B-15'
   const entry=sys.leaves.find(d=>d.label===name),d=sys.leaves.find(d=>d.label===name+' wardrobe')
   const row=nav.fit392.find(([id,k])=>id===name&&k==='Wardrobe')
   const [,,x,s,w,h]=row,leg=q*(.680+.254)
   near(w,leg)
   near(h,leg)
   near(hand*x-w/2,6.722)
   near(s+h/2,29.708)
   assert(!clear(x,-s,'B'))
   assert(d.study===434&&d.turn===-hand)
   near(d.w,.4256)
   near(d.hx*hand,6.722+(.655+.2128)*q)
   near(d.hs,29.708-(.655-.2128)*q)
   const body=fixed(row,548),glass=moving(d,124)
   const sofa=fixed(nav.forwardFit.find(([id,k])=>id===name&&k==='Sofa'),896)
   const basin=washstand(hand)
   const front=new Vector3(hand*q,0,-q),z=d.z-.675
   const point=(u,v,y)=>new Vector3(6.722*hand+q*(u+hand*v),z+y,29.708+q*(hand*u-v))
   const distance=(X,dir)=>body.boundsTree.raycastFirst(new Ray(X,dir),DoubleSide)?.distance
   for(const u of [-.125,.125])for(const y of [.171,.354,.537]){
     near(distance(point(u,.75,y),front.clone().negate()),.072)
     near(distance(point(u+.04,.75,y),front.clone().negate()),.096)
   }
   near(distance(point(0,.78,1.785),front.clone().negate()),.317)
   const v=body.attributes.position
   let feet=0
   for(let i=0;i<v.count;i++){
     const y=v.getY(i)
     if(y>z+.04)continue
     near(y,floor(v.getX(i),-v.getZ(i),'B')-.002,.003)
     feet++
   }
   assert(feet>=5)
   assert(measure(body,sofa)>.10&&measure(body,basin)>.31)
   const plate=nav.mirrors220.find(m=>m.hinge===d.label)
   near(plate.width,.3056)
   near(front.distanceTo(new Vector3(...plate.normal)),0)
   const [label,X,Y,yaw,pitch,level]=views[shortcuts.indexOf(hand>0?'BANGLE434':'BANGLE434P')]
   assert(label.startsWith(name)&&level==='B')
   near(X,hand*7.78)
   near(Y,-28.60)
   const guide=nav.forwardWalks.find(g=>g.at(-1)[0]===hand*7.65&&g.at(-1)[1]===28.52).slice(-4)
   const approach=[...guide,[X,-Y,'B']]
   const wash=[...guide,[hand*8.03,28.52,'B'],[hand*8.03,28.80,'B']]
   function operate(){
     for(const path of [guide,approach,wash])walks+=walkBothWays(sys,path,name)
     for(const height of [p.seated,p.standing]){
       const eye=new Vector3(X,floor(X,Y,'B')+height,-Y)
       assert.equal(sys.target(eye,new Vector3(Math.sin(yaw),0,-Math.cos(yaw)),'B'),d)
       targets++
       if(!d.open)for(const compact of [false,true]){
         const camera=new PerspectiveCamera(61,compact?390/760:820/550,.035,3500)
         camera.position.copy(eye)
         camera.rotation.set(pitch,-yaw,0,'YXZ')
         pool.update(camera,true,compact)
         assert(scene.children.length<=(compact?1:2))
         assert(scene.children.some(o=>o.visible&&o.position.distanceTo(new Vector3(...plate.center))<.00061),name)
         selections++
       }
     }
   }
   sys.set(entry,true)
   sys.advance(1)
   sys.sync(group)
   operate()
   sys.set(d,true)
   for(let i=0;i<=180;i++){
     const swing=hinge(d,i)
     assert(beyond(body,glass,swing,.0018),name+' case '+i)
     assert(beyond(sofa,glass,swing,.027),name+' sofa '+i)
     assert(beyond(basin,glass,swing,.074),name+' basin '+i)
     if(i)sys.advance(1/540)
     sys.sync(group)
     assert(clear(X,Y,'B'))
     probeGlass(group,d,plate)
     surfaces++
   }
   assert(Math.abs(d.angle)>1.57)
   operate()
   sys.set(entry,false)
   sys.set(d,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log('434 ·',walks,'walks,',targets,'targets,',surfaces,'moving mirror probes and',selections,'mirror selections')
