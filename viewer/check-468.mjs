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

assert.deepEqual(room('G077').box,[-.78,.115,-3.17,3.17])
assert.equal(room('G005').kind,'V')
const rows=readFileSync('docs/spaces/clearances.csv','utf8').trim().split('\n')
  .filter(l=>l.startsWith('X122,No. 2,G,'))
assert.equal(rows.length,1)
assert.deepEqual(rows[0].split(',').slice(3,9),['G005','No. 2 hatch clearance','0.1754','5.2046','-3.048','3.048'])
assert(+rows[0].split(',')[5]>room('G077').box[1]+.037)
assert(atlas.links[12].spaces.includes('G078'))
assert.equal(atlas.links[285].kind,'review')
for(const [n,spaces] of [[1813,['G078','G076']],[1814,['G076','G077']],[1815,['G075','G077']]]){
 const link=atlas.links[n-1]
 assert.deepEqual(link.spaces,spaces)
 assert.equal(link.kind,'open edge')
 const [[deck,s,x,k]]=link.points
 assert.equal(deck,'G')
 assert(clear(x,-s,k),n)
}
for(const [i,id] of ['G006','G094','G095','G004','G097','G098'].entries()){
 const n=1816+i
 assert.deepEqual(atlas.links[n-1].spaces,[id,n<1819?'G076':'G075'])
 const {kind,points:[[deck,s,x,k]]}=atlas.links[n-1]
 assert.equal(kind,'door')
 assert.equal(deck,'G')
 assert.equal(nav.leaves.filter(d=>d.label==='G Deck · Forward third-class cabin'&&
   d.level===k&&Math.hypot(x-d.x,s-d.s)<.001).length,1)
}
const all=[],loft=[]
for(const region of ['shell','bow','well']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   const m=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(m.min.x>10||m.max.x< -10||m.max.z< -9||m.min.z>7||m.min.y> -10||m.max.y< -14)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   all.push(o)
   if(o.parent?.userData.name==='Hull | station loft')loft.push(o)
 })
}
let rays=0
function sight(x,s,u,v){
 const N=Math.ceil(Math.hypot(u-x,v-s)/.10)
 for(let i=0;i<N;i++){
   const X=x+(u-x)*i/N,S=s+(v-s)*i/N
   const a=new Vector3(X,floor(X,-S,'g'),S)
   const U=x+(u-x)*(i+1)/N,V=s+(v-s)*(i+1)/N
   const b=new Vector3(U,floor(U,-V,'g'),V)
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
 sight(4.23+off,-1.41,4.23+off,-.33)
 sight(4.23,-.33+off,-5.56,-.33+off)
 sight(-5.56+off,-.33,-5.56+off,3.335)
 sight(-5.56,3.335+off,-7.45,3.335+off)
}
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
let trips=0
for (const s of [-.47,-.40,-.33,-.26,-.19]){
 const lane=[[4.23,-1.41],[4.23,s],[-5.56,s],[-5.56,3.335],[-7.45,3.335]]
 for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const p={x:4.23,y:1.41,level:'g'}
   function move([X,S]){
     const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
     for(let i=0;i<steps;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),time/steps,speed))
     assert(p.level==='g'&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,'g'),[speed,X,S,p.x,-p.y,p.level])
   }
   lane.forEach(move);lane.slice(0,-1).reverse().forEach(move)
   trips++
 }
}
console.log(trips,'G Deck stair round trips through the crossing and',rays,'body rays checked')

// Both nav and mesh close the former route aft.
for(const s of [5.42,5.93,6.45]){
 for(let i=-30;i<=30;i++)assert(!clear(i/10,-s,'g'))
 for(const hand of [-1,1])for(const h of [.12,1.15,1.65,1.86]){
   const x=2.92*hand
   const ray=new Raycaster(new Vector3(x,floor(x,-s,'g')+h,s),new Vector3(hand,0,0),0,1)
   const hit=ray.intersectObjects(all,false)[0]
   assert(hit&&Math.abs(Math.abs(hit.point.x)-3.17)<.06,[x,s,h])
 }
}

// Integrate the exported hull breadth 50 mm above the deck, before lining.
const B=-8.9132,C=6.6316,step=(C-B)/200
let area=0,fore=0,prev
for(let j=0;j<=200;j++){
 const s=B+j*step
 let width=0
 for(const hand of [-1,1]){
   const ray=new Raycaster(new Vector3(0,floor(0,-s,'g')+.05,s),new Vector3(hand,0,0),0,16)
   ray.firstHitOnly=true
   const hit=ray.intersectObjects(loft,false)[0]
   assert(hit&&hit.distance>6.48,[s,hand])
   width+=hit.distance
 }
 if(j){
   area+=(prev+width)*step/2
   const span=Math.min(step,Math.max(0,-.78-s+step))
   fore+=span*(prev+(width-prev)*span/(2*step))
 }
 prev=width
}
assert(Math.abs(area-253.35)<.10&&Math.abs(fore-121.46)<.10)
console.log('Gross m² between B and C',area.toFixed(2),'forward of the side branches',fore.toFixed(2))
