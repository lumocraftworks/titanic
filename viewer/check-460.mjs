// Door X824 from the paired stairs, through the former solid stair lining.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {readFileSync} from 'node:fs'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import assert from 'node:assert/strict'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const room=id=>atlas.spaces.find(r=>r.id===id)
const {box,returnBox,aftBox}=room('E005')
const boxes=[box,returnBox,aftBox]
assert.equal(+boxes.reduce((sum,[a,b,l,r])=>sum+(b-a)*(r-l),0).toFixed(4),63.6119)
assert.equal(room('E120').kind,'V')
assert.deepEqual(atlas.links[121].spaces.filter(v=>v.startsWith('E')),['E120'])
const cut=readFileSync('docs/spaces/clearances.csv','utf8').trim().split('\n').filter(r=>r.startsWith('X122,No. 2,E,'))
assert.equal(cut.length,1)
assert.equal(cut[0].split(',')[3],'E120')
for(const n of [9,10,11,12])assert(atlas.links[n-1].spaces.includes('E121'))
assert.equal(atlas.links[318].kind,'review')
for(const n of [825,1798]){
 const {kind,points:[[k,s,x]]}=atlas.links[n-1]
 assert.equal(kind,'open edge')
 assert(clear(x,-s,k))
}
const all=[]
for(const region of ['shell','bow','well']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   const m=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(m.min.x>5||m.max.x< -3.3||m.max.z< -6||m.min.z>9.6||m.min.y> -5||m.max.y< -10)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   all.push(o)
 })
}
let rays=0
function sight(x,s,u,v){
 const N=Math.ceil(Math.hypot(u-x,v-s)/.10)
 for(let i=0;i<N;i++){
   const X=x+(u-x)*i/N,S=s+(v-s)*i/N
   const a=new Vector3(X,floor(X,-S,'E'),S)
   const U=x+(u-x)*(i+1)/N,V=s+(v-s)*(i+1)/N
   const b=new Vector3(U,floor(U,-V,'E'),V)
   const delta=b.sub(a),len=delta.length()
   const deck=new Raycaster(a.clone().add(new Vector3(0,.10,0)),new Vector3(0,-1,0),0,.12)
   const under=deck.intersectObjects(all,false)[0]
   assert(under&&Math.abs(under.distance-.10)<.01,['floor',X,S,under?.distance])
   const ray=new Raycaster(a.clone(),delta.normalize(),0,len)
   ray.firstHitOnly=true
   for(const h of [.12,.48,1.15,1.65,1.86]){
     ray.ray.origin.y=a.y+h
     const hit=ray.intersectObjects(all,false)[0]
     assert(!hit,[X,S,h,hit?.object.userData.name])
     rays++
   }
 }
}
for(const off of [-.21,0,.21]){
 sight(4.2+off,9.55,4.2+off,-5.19)
 sight(4.2,-5.19+off,-2.93,-5.19+off)
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const [[level,t,X]]=atlas.links[823].points
const leaf=sys.leaves.find(d=>d.level===level&&Math.hypot(d.x-X,d.s-t)<.001)
assert.equal(leaf.label,'E Deck · Seamen’s quarters')
let trips=0
useDoorCollision(sys.blocks)
try{
 for(const [,x,station,width,depth,facing] of nav.seamen171){
   for(const i of [-1,1])for(const j of [-1,1]){
     const u=x+i*width/2,v=station+j*depth/2
     assert(boxes.some(([a,b,l,r])=>a<v&&v<b&&l<u&&u<r))
   }
   const s=station+.645*facing
   const entry=[[4.2,9.55],[4.2,-5.19],[X,-5.19]]
   const lane=x===-1.25?X:-5.9
   const targets=[[X,-3.185],[lane,-3.185],[lane,s],[x-.69,s]]
   for(const speed of [1,3,6])for(const hz of [20,30,60])for(const eye of [1.15,1.65]){
     const p={x:4.43,y:-9.55,level}
     function move([u,v]){
       const dx=u-p.x,dy=-v-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
       for(let i=0;i<steps;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),time/steps,speed))
       assert(p.level===level&&Math.hypot(p.x-u,p.y+v)<.001&&clear(p.x,p.y,level),[speed,u,v,p.x,-p.y,p.level])
     }
     function cross(z){
       assert(!clear(X,-t,level))
       assert.equal(sys.target({x:p.x,y:floor(p.x,p.y,level)+eye,z:-p.y},{x:0,z},level),leaf)
       assert(Math.hypot(p.x-leaf.hx,-p.y-leaf.hs)>leaf.w+.21)
       assert(sys.set(leaf,true))
       sys.advance(1)
       move([X,z>0?-3.0:-5.19])
       assert(sys.set(leaf,false))
       sys.advance(1)
     }
     entry.forEach(move)
     cross(1)
     targets.forEach(move)
     targets.slice(0,-1).reverse().forEach(move)
     move([X,-3.0])
     cross(-1)
     entry.slice(0,-1).reverse().forEach(move)
     move([4.43,9.55])
     trips++
   }
 }
}finally{useDoorCollision(null)}
assert.equal(trips,396)
console.log(trips,'seamen’s returns and',rays,'access probes')
