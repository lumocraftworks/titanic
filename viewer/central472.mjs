// Cross both passages and inspect the moving hardware beside the central berths.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster,Group} from 'three'
import {readFileSync} from 'node:fs'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import assert from 'node:assert/strict'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

export const room=id=>atlas.spaces.find(r=>r.id===id)

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const all=[],moving=new Group()
for(const region of ['shell','bow','well']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   if(/\.LowerLeaf\./.test(o.userData.name)&&sys.bind(moving,o.userData.name,o.geometry,o.material))return
   o.geometry.computeBoundingBox()
   const m=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(m.min.x>9||m.max.x< -9||m.max.z< -9||m.min.z>7||m.min.y> -10||m.max.y< -14)return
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
   const a=new Vector3(X,floor(X,-S,'g'),S)
   const U=x+(u-x)*(i+1)/N,V=s+(v-s)*(i+1)/N
   const b=new Vector3(U,floor(U,-V,'g'),V)
   const delta=b.sub(a),len=delta.length()
   const deck=new Raycaster(a.clone().add(new Vector3(0,.10,0)),new Vector3(0,-1,0),0,.12)
   // Sample deck beneath the 35 mm metal thresholds at the cabin doors.
   const under=deck.intersectObjects(all,false).find(hit=>hit.object.userData.name==="shell.deck")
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

let trips=0
function trip(path){
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const rev of [false,true]){
  const lane=rev?path.slice().reverse():path
  const p={x:lane[0][0],y:-lane[0][1],level:'g'}
  for(const [X,S] of lane){
    const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
    for(let i=0;i<steps;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),time/steps,speed))
    assert(p.level==='g'&&Math.hypot(p.x-X,p.y+S)<.001&&clear(p.x,p.y,'g'),[speed,X,S,p.x,-p.y,p.level])
  }
  trips++
 }
}

export function verifyCabins({title,numbers,roomStart,linkStart,access,lanes,extra=[],outline=key=>room(key).box}){
 useDoorCollision(sys.blocks)
 trips=0
 rays=0
 const paths=[],gates=[]
 const loop=[[4.23,-1.41],[4.23,-.33],[-4.56,-.33],[-4.56,-5.53],[3.91,-5.53],[3.91,-1.41]]
 trip(loop)
 for(const n of [1822,1823]){
  const {kind,points:[[deck,s,x,k]]}=atlas.links[n-1]
  assert.equal(deck,'G')
  assert.equal(kind,'open edge')
  assert(clear(x,-s,k))
 }
 const close=(a,b)=>assert(Math.abs(a-b)<.001,[a,b])
 const keys=atlas.spaces.filter(r=>r.deck==='G'&&!numbers.includes(r.id)).map(r=>r.id)
 for(const [j,key] of numbers.entries()){
  const row=Array.isArray(roomStart)?roomStart[j]:roomStart+j
  const entry=Array.isArray(linkStart)?linkStart[j]:linkStart+j
  const [level,a,b,l,r,label]=nav.lowerRooms[row-1]
  assert.equal(label,title)
  assert.deepEqual(outline(key),[a,b,l,r])
  for(const id of keys){
    const {box,returnBox,aftBox,thirdBox}=room(id)
    for(const [u,v,L,R] of [box,returnBox,aftBox,thirdBox].filter(Boolean))
      assert(Math.min(v,b)-Math.max(u,a)<.001||Math.min(R,r)-Math.max(L,l)<.001,[key,id])
  }
  keys.push(key)
  const {kind,spaces,points:[[deck,s,x,k]]}=atlas.links[entry-1]
  assert.equal(kind,'door')
  assert.equal(deck,'G')
  assert.equal(k,level)
  const {via,station,stop,aisle,path:approach}=access(j,a,b,x)
  assert.deepEqual(spaces,[key,aisle])
  close(s,station)
  const door=sys.leaves.find(t=>t.level===k&&Math.hypot(t.x-x,t.s-s)<.001)
  assert.equal(door.label,label)
  close(door.w,.675)
  close(atlas.links[entry-1].width,.710)
  assert(!clear(x,-s,k))
  for(const d of [-1,1])for(const eye of [1.15,1.65]){
    const origin={x,y:floor(x,-s-d*.43,k)+eye,z:s+d*.43}
    assert(sys.target(origin,{x:0,z:-d},k)===door,key)
  }
  assert(sys.set(door,true))
  sys.advance(1)
  const path=approach??[[3.91,via],[x,via],[x,(a+b)/2],[x,stop]]
  trip(path)
  assert(sys.set(door,false))
  sys.advance(1)
  paths.push(path)
  gates.push(door)
 }
 for(const gate of gates)assert(sys.set(gate,true))
 sys.advance(1)
 for(const path of [...paths,loop])trip(path)
 sys.sync(moving)
 const bound=new Set(moving.userData.doors.flatMap(batch=>batch.ranges.map(r=>r.leaf)))
 assert(gates.every(d=>bound.has(d)))
 // A signed distance to the edge of the walking line also checks points
 // between the sampled rays. The entire open leaf must stay on one side.
 let margin=Infinity
 for(const {ranges,p} of moving.userData.doors)for(const {leaf,start,end} of ranges){
  if(!gates.includes(leaf))continue
  for(let i=start;i<end;i+=3)margin=Math.min(margin,leaf.ux*(leaf.x-p[i])-.21)
 }
 assert(margin>0&&Number.isFinite(margin),margin)
 console.log('Minimum open-leaf clearance from the walking envelope, mm',(margin*1000).toFixed(2))
 for(const mesh of moving.children){
  mesh.geometry.boundsTree=new MeshBVH(mesh.geometry,{indirect:true})
  mesh.raycast=acceleratedRaycast
  if(!all.includes(mesh))all.push(mesh)
 }
 // With a 645 mm leaf the opened hinge at 1.04 m clipped this sweep.
 // Scan both outer edges through the hinge, grip and trim heights.
 for(const gate of gates){
  const direction=-gate.ux*gate.turn
  for(const off of [-.21,.21])for(let j=0;j<=110;j++){
    const origin=new Vector3(gate.x+off,gate.z+.65+j*.01,gate.s-.30*direction)
    const ray=new Raycaster(origin,new Vector3(0,0,direction),0,1.15)
    ray.firstHitOnly=true
    const hit=ray.intersectObjects(all,false)[0]
    assert(!hit,[gate.x,gate.s,off,j,hit?.object.name])
  }
 }

 for(const path of extra)trip(path)
 for(const off of [-.21,0,.21]){
   lanes(sight,off)
   for(const path of paths){
     const [x,s]=path.at(-3),[u,t]=path.at(-1)
     assert(Math.abs(x-u)<.001)
     sight(x+off,s,u+off,t)
   }
 }
 for(const gate of gates)assert(sys.set(gate,false))
 sys.advance(1)
 useDoorCollision(null)
 assert.equal(trips,36*(numbers.length+1)+18*extra.length)
 console.log(trips,'G Deck walks,',4*numbers.length,'door targets and',rays,'clearance rays')
}
