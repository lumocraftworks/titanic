import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import assert from 'node:assert/strict'
import {floor,clear,walk,travelSpeed,views,shortcuts} from './walk.js'
const objects=[],bounds=new Box3(new Vector3(-4,-8,0),new Vector3(4,1,6))
for(const stem of process.argv.includes('--shell-only')?['shell']:['shell','well','fine-well','bow','fine-bow']){
 const buf=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.raycast=acceleratedRaycast
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   objects.push(o)
 })
}
const S=2.69,A=3.048,B=2.5146,H=floor(0,-S,'W')+.762,P=(A-.033)/5,L=B-.033
const z=x=>H+.085*(1-Math.abs(x)/A)
function sight(x,s,h,u=x,v=s,y=h-6){
 const a=new Vector3(x,h,s),b=new Vector3(u,y,v).sub(a)
 const ray=new Raycaster(a,b.clone().normalize(),0,b.length()+.02)
 return ray.intersectObjects(objects,false)[0]
}
let vents=0,blocked=0,planks=0
for(const side of [-1,1])for(const end of [-1,1]){
 for(let i=0;i<6;i++)for(let j=0;j<24;j++){
   const x=side*P*(4+(i+.5)/6),s=S+end*L*(j+.5)/24
   const hit=sight(x,s,z(x)+.16)
   if(hit?.object.userData.name?.includes('.DHatch607.')){
      assert(Math.abs(hit.point.y-floor(x,-s,'U')-.3048)<.009)
      vents++
   }else{
      assert(i+j>=27,[x,s,hit?.object.userData.name,hit?.point.y])
      blocked++
   }
   for(const k of ['U','W'])assert(!clear(x,-s,k))
 }
 for(let i=0;i<4;i++){
   const x=side*P*(i+.5),s=S+end*L*.25
   const hit=sight(x,s,z(x)+.16)
   assert(hit?.object.userData.name?.includes('shell.Hatch2.')&&Math.abs(hit.point.y-z(x)-.049)<.001)
   planks++
 }
}
assert.deepEqual([vents,blocked,planks],[564,12,16])
for(const side of [-1,1])for(const speed of [1,3,6]){
 for(const k of ['W','U']){
   const p={x:side*3.68,y:-S,level:k}
   assert(clear(p.x,p.y,k))
   assert(!walk(p,1,0,-side*Math.PI/2,.5,speed))
   assert(p.level===k&&side*p.x>=A+.20)
 }
}
const eyes=[]
for(const side of [-1,1])for(const h of [1.15,1.65]){
 const x=side*3.44,s=S+.37
 assert(clear(x,-s,'W'))
 const top=floor(x,-s,'W')+h
 let visible=0
 for(let i=0;i<6;i++)for(let j=-7;j<=7;j++){
   const a=side*P*(4+(i+.5)/6),t=S+(j+3.5)*L/24
   const y=z(a)+.035
   const hit=sight(x,s,top,x+(a-x)*2,s+(t-s)*2,top+(y-top)*2)
   if(!hit||hit.point.y<H-.10)visible++
 }
 eyes.push(visible)
}
console.log({vents,blocked,planks,eyes})
assert(eyes.every(n=>n>0))
// Probe the paired outer grates and all three bearers from below.
for(const side of [-1,1]){
 for(let j=1;j<6;j++){
   const x=side*P*(4+j/6)
   const hit=sight(x,S+.36,z(x)+.16)
   assert(hit?.object.userData.name.includes('shell.Hatch2.')&&Math.abs(hit.point.y-z(x)-.049)<.002)
 }
 for(const j of [-1,0,1]){
   const x=side*1.27,s=S-j*L/2
   const hit=sight(x,s,z(x)-.30,x,s,z(x)-.10)
   assert(hit?.object.userData.name?.includes('shell.Hatch2.')&&Math.abs(hit.point.y-z(x)+.133)<.002)
 }
 for(let j=0;j<=10;j++){
   const s=S-2+j*.4,x=side*3.44
   for(const k of ['U','W']){
     assert(clear(x,-s,k))
     const h=floor(x,-s,k)
     const deck=sight(x,s,h+.05,x,s,h-.05)
     assert(deck&&Math.abs(deck.point.y-h)<.022)
     assert(!sight(x,s,h+.07,x,s,h+1.79))
   }
 }
}
// The low D rim retains the same outer collision box. Sight across the closed lid.
for(const [x,s,size] of [[1,0,A],[-1,0,A],[0,1,B],[0,-1,B]]){
 for(const height of [.035,1.15,1.65,2.32]){
   const h=floor(0,-S,'U')+height
   const hit=sight(0,S,h,x*(size+.10),S+s*(size+.10),floor(0,-S-s*(size+.10),'U')+height)
   if(height<.3)assert(hit?.object.userData.name==='shell.DHatch607.iron'&&Math.abs(Math.hypot(hit.point.x,hit.point.z-S)-size+.022)<.003)
   else assert(!hit)
 }
}

// Follow both clear strips on both affected decks at all travel speeds.
for(const side of [-1,1])for(const speed of [1,3,6])for(const level of ['U','W']){
 const p={x:side*3.44,y:-1.06,level}
 for(const [yaw,s] of [[Math.PI,5.06],[0,1.06]]){
   assert(!walk(p,1,0,yaw,4/travelSpeed(speed),speed))
   assert(p.level===level&&Math.abs(p.y+s)<.001&&Math.abs(p.x-side*3.44)<.001)
 }
}
// Count the main assembly apart from regional fittings. No central plate
// may appear when the adjacent detail region is unloaded.
const pieces=objects.filter(o=>/^\w+\.(Detail\.)?Hatch2\./.test(o.userData.name))
const triangles=pieces.reduce((n,o)=>n+o.geometry.index.count/3,0)
console.log('No. 2 assembly triangles',triangles)
if(!process.argv.includes('--shell-only')){
 // End eyes, cleats, securing points and reinforcement on the aft face.
  const isFine=(o,k)=>o?.object.userData.name==='well.Detail.Hatch2.'+k
  for(const sign of [-1,1]){
   for(let i=0;i<8;i++)for(const j of [-1,1]){
      const x=(i-3.5)*P-j*(P/2-.085),s=S-sign*L/2-j*(L/2-.085)
      const cap=sight(x,s,z(x)+.06)
      assert(isFine(cap,'deck')&&Math.abs(cap.point.y-z(x)-.055)<.002)
      assert(isFine(sight(x+.034,s,z(x)+.06),'iron'))
   }
   for(const [end,r,count] of [[true,A,19],[false,B,17]]){
     for(let i=0;i<count;i++){
       const t=(r-.19)*(2*i/(count-1)-1)
       const x=end?t:sign*(A+.087)
       const s=end?S-sign*(B+.087):S-t
       const h=end?z(x):H
       const stop=sight(x,s,h+.10,x,s,h-.09)
       assert(isFine(stop,'port'),[x,s,stop?.object.userData.name])
     }
   }
   for(const u of [-.89,-.19,.19,.89]){
      const x=sign*(A+.048),s=S-u*B
      const hit=sight(x,s,H+.06)
      assert(isFine(hit,'port')&&hit.point.y>H+.01)
   }
  }
  for(const x of [-2.32,0,2.32]){
   const s=S+B+.10
   const hit=sight(x,s,H-.23,x,s,H-.52)
   assert(isFine(hit,'iron')&&Math.abs(hit.point.y-H+.487)<.002)
  }
}
// The sleeve should hide the cut edge without sharing its plane.
for(const [x,s,size] of [[1,0,A],[-1,0,A],[0,1,B],[0,-1,B]]){
 for(const drop of [.09,.12,.19]){
   const y=H-.762-drop
   const ray=new Raycaster(new Vector3(0,y,S),new Vector3(x,0,s),0,size+.10)
   const hits=ray.intersectObjects(objects,false)
   const gap=size-.033-hits[0]?.distance
   assert(hits[0]?.object.userData.name==='shell.Hatch2.iron'&&gap>.002&&gap<.0031)
   assert(hits.some(t=>(t.object.userData.name==='C.Well'&&Math.abs(t.distance-size+.033)<.001)
     ||(t.object.userData.name==='shell.DHatch607.chalk'&&Math.abs(t.distance-size)<.001)))
 }
}
// Stand at the saved start. Its central ray goes through to the closed D cover.
const [,vx,vy,yaw,pitch,deck]=views[shortcuts.indexOf('GRATE546')]
assert(deck==='W'&&clear(vx,vy,deck))
const eye=floor(vx,vy,deck)+1.65
const target=sight(vx,-vy,eye,vx+6*Math.cos(pitch)*Math.sin(yaw),
                   -vy-6*Math.cos(pitch)*Math.cos(yaw),eye+6*Math.sin(pitch))
assert(target?.object.userData.name==='shell.DHatch607.deck')
assert(Math.abs(target.point.y-floor(target.point.x,-target.point.z,'U')-.3048)<.003)
