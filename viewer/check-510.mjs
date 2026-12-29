// 510 and 514. Both hands of the forward and aft boarding pairs. Check the streamed geometry against its frame, the deck
// and fixed trim, including the skirting that crossed the former opening.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,Group} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,p,floor,clear,views,shortcuts,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'
import {assets} from './sections.js'

const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles),group=new Group()
const list=sys.leaves.filter(d=>['LobbyLeaf','GrandLobby'].includes(d.family))
for(const family of ['LobbyLeaf','GrandLobby'])assert.equal(list.filter(d=>d.family===family).length,4)
const fixed=[],names=new Set()
for(const pack of assets){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name??'',g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   g.computeBoundingBox()
   const {min,max}=g.boundingBox
   if(min.z>62.90||max.z<55.58||min.y>.90||max.y< -1.68||min.x>9.15||max.x< -9.15)return
   if(sys.bind(group,name,g,o.material))return
   const v=(g.index?g.toNonIndexed():g).attributes.position.array
   for(let i=0;i<v.length;i+=9){
     const x=Math.min(v[i],v[i+3],v[i+6]),X=Math.max(v[i],v[i+3],v[i+6])
     if(x>9.15||X< -9.15||x> -7.80&&X<7.80)continue
     if(Math.min(v[i+2],v[i+5],v[i+8])>62.90||Math.max(v[i+2],v[i+5],v[i+8])<55.58)continue
     if(Math.min(v[i+1],v[i+4],v[i+7])>.90||Math.max(v[i+1],v[i+4],v[i+7])< -1.68)continue
     names.add(name)
     fixed.push(...v.subarray(i,i+9))
   }
 })
}
function mesh(v){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(v,3))
 g.boundsTree=new MeshBVH(g,{indirect:true})
 return g
}
for(const owner of ['shell.deck','shell.chalk','bridge.FixedJamb.LobbyLeaf.chalk','bridge.FixedJamb.LobbyLeaf.iron',
                    'bridge.FixedJamb.GrandLobby.chalk','bridge.FixedJamb.GrandLobby.iron','bridge.Entrance.B.deck','bridge.Entrance.B.buff','bridge.Returns.B.port','bridge.Returns.B.chalk'])
 assert(names.has(owner),owner)
assert(!names.has('bridge.Entrance.B.iron'))
const structure=mesh(fixed)
let poses=0
for(const d of list){
 const side=Math.sign(d.x)
 const fore=d.family==='GrandLobby'
 assert(d.turn===side*d.us&&d.roundLight&&Math.abs(d.w-(fore?.777:.82))<1e-7)
 assert.equal(d.h,2.065)
 assert(Math.abs(d.hx-side*8.125)<.00001)
 const v=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)v.push(...original.subarray(r.start,r.end))
 assert.equal(v.length/9,1630)
 d.geo=mesh(v)
 let radius=0,projection=0
 const pins=new Set(),bevel=new Set()
 for(let i=0;i<v.length;i+=3){
   const u=(v[i+2]-d.hs)*d.us,a=(v[i]-d.hx)*side,h=v[i+1]-d.z
   // Projection on the meeting direction is u*cos(t)-a*sin(t).
   // Bound every vertex over the full quadrant, independently per leaf.
   projection=Math.max(projection,u>=0&&a<0?Math.hypot(u,a):Math.max(u,-a))
   radius=Math.max(radius,Math.hypot(u,a))
   if(Math.abs(Math.hypot(u,a)-.017)<.00001)pins.add(Math.round(h*1000))
   if(Math.abs(u-d.w+.065/24)<.00001&&Math.abs(a+.0625)<.00001)bevel.add(Math.round(h*1000))
 }
 assert.deepEqual([...pins].sort((a,b)=>a-b),[280,385,1040,1145,1805,1910])
 assert.equal(bevel.size,4)
 d.reserve=Math.abs((fore?56.67:61.86)-d.hs)-projection
 assert(d.reserve>.00195,d.reserve)
 // The fixed triangle search covers the extrema of the panel arc.
 assert(radius<.84)
 for(let i=0;i<=180;i++){
   const T=hinge(d,i).invert()
   const chord=2*radius*Math.sin(Math.PI/1440)
   if(!beyond(d.geo,structure,T,chord+.005))
     throw Error([side,d.s,i/2,measure(d.geo,structure,T)])
   poses++
 }
}
// Earlier 872 mm panels swung inward from the wall line. The outer timber
// corner was 67.5 mm from this axis. Reproduce the crossing at 2.5°.
const priorGap=t=>2*(.874-.872*Math.cos(t*Math.PI/180)-.0675*Math.sin(t*Math.PI/180))
assert(priorGap(2)>0&&priorGap(2.5)<0)
assert.equal(poses,1448)
console.log('510 and 514 · leaf and frame sweeps',{poses,leastHalfGap:Math.min(...list.map(d=>d.reserve))})

const K='B'
let trips=0
useDoorCollision(sys.blocks)
try{
 for(const [id,s,family] of [['BOARD510',61.86,'LobbyLeaf'],['BOARD514',56.67,'GrandLobby']]){
   const [,X,Y,yaw,,level]=views[shortcuts.indexOf(id)]
   assert(X===-9.26&&Y===-s&&level===K)
   for(const h of [p.standing,p.seated]){
     const pick=sys.target({x:X,z:-Y,y:floor(X,Y,K)+h},{x:Math.sin(yaw),z:-Math.cos(yaw)},K)
     assert(list.includes(pick)&&pick.family===family&&pick.x<0)
   }
 }
 for(const side of [-1,1])for(const family of ['LobbyLeaf','GrandLobby']){
   const pair=sys.leaves.filter(d=>d.family===family&&Math.sign(d.x)===side)
   assert.equal(pair.length,2)
   const x=side*8.06,s=family==='LobbyLeaf'?61.86:56.67
   for(const dir of [-1,1])for(const offset of [-.30,0,.30])for(const speed of [1,3,6]){
     const pos={level:K,x:x-dir*1.2,y:-s-offset}
     const eye=()=>({x:pos.x,y:floor(pos.x,pos.y,K)+p.standing,z:-pos.y})
     assert(!clear(x,pos.y,K)&&clear(pos.x,pos.y,K))
     const d=sys.target(eye(),{x:dir,z:0},K)
     assert(pair.includes(d))
     assert(sys.set(d,true,eye()))
     sys.advance(1)
     assert(pair.every(t=>t.open&&t.dx*side>.999))
     const dt=2.4/travelSpeed(speed),n=Math.ceil(dt*60)
     for(let j=0;j<n;j++)walk(pos,1,0,dir*Math.PI/2,dt/n,speed)
     assert(Math.hypot(pos.x-x-dir*1.2,pos.y+s+offset)<.001&&pos.level===K)
     assert(sys.set(d,false,eye()))
     sys.advance(1)
     assert(pair.every(t=>t.progress===0))
     trips++
   }
 }
}finally{useDoorCollision(null)}
assert.equal(trips,72)
console.log('510 and 514 · forward and aft lobby pairs',{trips})
