// Compare the fitted basin returns with the old straight approach.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {measure} from './fixture-audit.mjs'
import {nav,p,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {glaze219} from './glass219.js'
import {assets} from './sections.js'

const near=(a,b,eps=.001)=>assert(Math.abs(a-b)<eps,[a,b])
const table=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const cases=nav.fit444,mirrors=nav.mirrors220.filter(r=>r.owner==='bridge.E444Washstand.iron')
assert.equal(cases.length,7)
assert.equal(mirrors.length,7)
const local=[],basins=[],beds=[],walls=[]
const chunks=readdirSync('dist/form').filter(f=>/^bridge-deck-.*\.glb$/.test(f)).map(f=>f.slice(0,-4))
// The unsplit inspection bridge duplicates its deck pieces.
for(const pack of [...assets.filter(key=>key!=='bridge'),...chunks]){
 const bytes=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const g=o.geometry,name=o.userData.name??''
   g.computeBoundingBox()
   const {min,max}=g.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(max.x<7||max.y< -11||min.y> -6||max.z<22||min.z>50)return
   glaze219(o)
   o.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g,{indirect:true})
   o.raycast=acceleratedRaycast
   local.push(o)
   const dst=name.includes('.E444Washstand.')?basins:/\.Berth(416|436)\./.test(name)?beds:/^shell\.(chalk|deck|iron)$/.test(name)?walls:null
   if(!dst)return
   const geometry=(g.index?g.toNonIndexed():g.clone()).applyMatrix4(o.matrixWorld)
   const v=geometry.attributes.position.array
   for(let i=0;i<v.length;i+=9){
     const x=(v[i]+v[i+3]+v[i+6])/3,s=(v[i+2]+v[i+5]+v[i+8])/3
     if(dst===walls){
       if(s<22||s>50||x<7||x>11)continue
       const z=(v[i+1]+v[i+4]+v[i+7])/3-floor(x,-s,'E')
       if(z<.012||z>2.40)continue
     }
     dst.push(...v.subarray(i,i+9))
   }
 })
}
function mesh(v){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g)
 return g
}
const furniture=mesh(basins),bedGap=measure(furniture,mesh(beds)),wallGap=measure(furniture,mesh(walls))
assert(bedGap>.060&&wallGap>.015,[bedGap,wallGap])
const feet=cases.map(()=>new Set()),counts=cases.map(()=>0)
for(let i=0;i<basins.length;i+=3){
 const [X,Y,S]=basins.slice(i,i+3)
 const n=cases.findIndex(([,,x,s,w,d])=>Math.abs(x-X)<w/2+.001&&Math.abs(s-S)<d/2+.001)
 assert(n>=0,[X,Y,S])
 counts[n]++
 const [,,x,s]=cases[n],h=Y-floor(X,-S,'E')
 if(h<.02){
   near(h,-.002)
   feet[n].add([Math.sign(X-x),Math.sign(S-s)].join())
 }
}
assert(counts.every(n=>n===counts[0]&&n>0)&&feet.every(f=>f.size===4))
const cast=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(local,false)
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let walks=0,seated=0
useDoorCollision(sys.blocks)
try{
 for(const [i,[label,kind,x,s,w,depth,face]] of cases.entries()){
   assert.deepEqual([label,kind,face],['E-'+[3,5,7,9,16,18,20][i],'Washstand','door'])
   near(x,8.764);near(w,.748);near(depth,.485)
   const d=sys.leaves.find(l=>l.label==='E Deck · '+label)
   const [,a,b]=nav.lowerRooms.find(r=>r[5]===d.label)
   const j=Math.sign((a+b)/2-d.s),at=t=>d.s+j*t
   near(s,at(b-a-.3225))
   const guide=nav.lowerPaths.find(path=>path[0][0]===6.85&&Math.abs(path[1][0]-d.x)<.001&&Math.abs(path[0][1]-d.s)<.401&&j*(path.at(-1)[1]-d.s)>1)
   const light=guide.at(-1)[1]
   near(light,[23.55,24.45,31.75,32.70,40,40.90,48.25][i])
   near(guide.at(-4)[1],at(2.74));near(guide.at(-3)[1],at(2.84))
   near(guide.at(-2)[0]-x-w/2-.21,.042)
   for(const X of [8.55,8.57])assert(!clear(X,-light,'E'))
   assert(clear(9.39,-light,'E'))
   const mirror=mirrors.find(m=>Math.abs(m.center[2]-s)<.21)
   near(mirror.center[0],x);near(mirror.normal[2],-j)
   const seat=new Vector3(x,floor(x,-at(2.74),'E')+1.45,at(2.74)),aim=new Vector3(...mirror.center)
   const hit=cast(seat,aim.clone().lerp(seat,-.05))[0]
   assert.equal(hit?.object.userData.name,mirror.owner)
   near(hit.point.distanceTo(aim),0)
   const [,,,X,Z]=table.find(([deck,side,t])=>deck==='E'&&side==='starboard'&&+t===light)
   for(const height of [p.standing,p.seated]){
     const eye=new Vector3(9.39,floor(9.39,-light,'E')+height,light),good=[]
     for(let mm=-150;mm<=150;mm++){
       const end=new Vector3(+X,+Z+mm/1000,light).lerp(eye,-.08)
       const hits=cast(eye,end)
       if(hits.some(h=>h.object.userData.name==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent))good.push(mm)
     }
     if(height===p.standing)assert(good.includes(0),label)
     else{
       if(good.length)seated++
       assert.equal(good.length===0,label==='E-20')
       assert.deepEqual([good[0],good.at(-1),good.length],[
         [-25,133,159],[-73,136,210],[12,134,123],[24,133,110],
         [113,134,22],[126,135,10],[undefined,undefined,0]
       ][i],label)
     }
   }
   sys.set(d,true);sys.advance(1)
   const wash=[...guide.slice(0,-3),[x,at(2.74),'E']]
   for(const route of [guide,wash])for(const speed of [1,3,6])for(const reverse of [false,true]){
     const path=route.slice()
     if(reverse)path.reverse()
     const [u,t,level]=path.shift(),pos={x:u,y:-t,level},last=path.at(-1)
     assert(clear(u,-t,'E'))
     for(let n=0;n<700&&path.length;n++)assert(!stepRoute(pos,path,1/35,speed,sys).blocked,[label,speed,reverse,pos.x,pos.y])
     assert.equal(path.length,0)
     near(pos.x,last[0]);near(-pos.y,last[1]);walks++
   }
   sys.set(d,false);sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log({walks,seated,bedGap,wallGap,triangles:basins.length/9})
