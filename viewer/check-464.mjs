// The passage across the head of No. 2 stays outside the projected hatch.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {readFileSync} from 'node:fs'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import assert from 'node:assert/strict'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const room=id=>atlas.spaces.find(r=>r.id===id)

assert.deepEqual(room('F015').box,[-.73,.115,-3.65,3.52])
for(const [n,key] of [[122,'F089'],[123,'F090']]){
 assert.equal(room(key).kind,'V')
 assert(atlas.links[n-1].spaces.includes(key))
 const rows=readFileSync('docs/spaces/clearances.csv','utf8').trim().split('\n')
   .filter(l=>l.startsWith('X'+n+',')&&l.split(',')[2]==='F')
 assert.equal(rows.length,1)
 assert.equal(rows[0].split(',')[3],key)
 assert(+rows[0].split(',')[5]>room('F015').box[1]+.037)
}
for(const n of [11,12,13])assert(atlas.links[n-1].spaces.includes('F091'))
assert.equal(atlas.links[285].kind,'review')
for(const n of [1109,1110,1161,1162,1807,1812]){
 const {kind,points:[[deck,s,x,k]]}=atlas.links[n-1]
 assert.equal(kind,'open edge')
 assert.equal(deck,'F')
 assert(clear(x,-s,k),n)
}
assert.equal(nav.lowerRooms[181][2],1.71)
assert.equal(nav.lowerRooms[182][1],1.71)
for(const n of [872,873,1808,1809,1810,1811]){
 const {kind,points:[[deck,s,x,k]]}=atlas.links[n-1]
 assert.equal(kind,'door')
 assert.equal(deck,'F')
 assert.equal(nav.leaves.filter(d=>d.label==='F Deck · Forward third-class cabin'&&
   d.level===k&&Math.hypot(x-d.x,s-d.s)<.001).length,1)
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
   if(m.min.x>5||m.max.x< -5||m.max.z< -6||m.min.z>9.6||m.min.y> -5||m.max.y< -12)return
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
   const a=new Vector3(X,floor(X,-S,'f'),S)
   const U=x+(u-x)*(i+1)/N,V=s+(v-s)*(i+1)/N
   const b=new Vector3(U,floor(U,-V,'f'),V)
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
 sight(4.23+off,-1.41,4.23+off,-.30)
 sight(4.23,-.30+off,-4.43,-.30+off)
 // Study 488 checks the low slide and both walks from this turn.
 sight(-4.43+off,-.30,-4.43+off,5.88)
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
let trips=0
for (const s of [-.41,-.35,-.30,-.25,-.20]){
 const lane=[[4.23,-1.41],[4.23,s],[-4.43,s],[-4.43,5.88]]
 for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const p={x:4.23,y:1.41,level:'f'}
   function move([X,S]){
     const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
     for(let i=0;i<steps;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),time/steps,speed))
     assert(p.level==='f'&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,'f'),[speed,X,S,p.x,-p.y,p.level])
   }
   lane.forEach(move);lane.slice(0,-1).reverse().forEach(move)
   trips++
 }
}
console.log(trips,'F Deck forward stair round trips through the crossing and',rays,'body rays checked')
