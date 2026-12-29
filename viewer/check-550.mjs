// Starboard alignment at N. Keep the fitted approach openable through X177.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {floor,nav,views,shortcuts,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {assets} from './sections.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const {N}=atlas.bulkheads
assert.deepEqual(views[shortcuts.indexOf('ENS550')].slice(1),[3.74,-175.89,Math.PI,-.12,'E'])
assert.deepEqual(atlas.links[176].points,[['E',N,3.7338,'E']])
assert.equal(atlas.links[176].width,.9144)
assert(atlas.links[124].spaces.includes('E074')&&!atlas.links[124].spaces.includes('E073'))
assert.deepEqual(atlas.links[866].points,[['E',181.42,2.90]])
assert(!clear(6.85,-N,'E'))
let beds=0,stands=0
for(const [,id] of nav.bays558){
 const [k,a,b,l,r,label]=nav.lowerRooms[id-1]
 assert.equal(label,'E Deck · After starboard cabin bay')
 assert(l>=4.41)
 const inside=([K,x,t])=>k===K&&x>l&&x<r&&t>a&&t<b
 beds+=nav.thirdBerths59.filter(inside).length
 stands+=nav.thirdWash59.filter(inside).length
 assert(b<=175.90||a>=177.8812)
}
assert.deepEqual([beds,stands],[18,6])
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let count=0
function walkPath(path,gate){
 for(const speed of [1,3,6])for(const back of [false,true]){
   const slide=sys.leaves.find(o=>o.gate553)
   assert(slide&&sys.set(slide,false))
   sys.advance(1)
   const [[x,s,level],...steps]=back?[...path].reverse():path
   const p={x,y:-s,level}
   if(gate){
     assert(sys.set(gate,false))
     sys.advance(1)
     assert(!clear(gate.x,-gate.s,gate.level))
     for(const height of [1.15,1.65]){
       const eye={x,y:floor(x,-s,level)+height,z:s}
       assert(sys.target(eye,{x:Math.sign(gate.x-x),z:0},level)===gate)
     }
   }
   assert(clear(p.x,p.y,p.level),JSON.stringify(p))
   for(let i=0;i<2000&&steps.length;i++){
      const v=stepRoute(p,steps,1/60,speed,sys)
      sys.advance(1/60)
      assert(!v.blocked,JSON.stringify([p,steps,back,speed]))
   }
   assert(!steps.length&&clear(p.x,p.y,p.level))
   if(gate){
     assert.equal(gate.progress,1)
     const eye={x:p.x,y:floor(p.x,p.y,p.level)+1.65,z:-p.y}
     assert(sys.set(gate,false,eye))
     for(let i=0;i<40;i++){
       sys.advance(1/90,eye)
       assert(clear(p.x,p.y,p.level))
     }
     assert.equal(gate.progress,0)
   }
   const through=path.some(q=>q[1]<N)&&path.some(q=>q[1]>N)
   assert.equal(slide.progress,through?1:0)
   count++
 }
}
useDoorCollision(sys.blocks)
try{
 walkPath([[6.85,148.2,'E'],[6.85,163.32,'E'],[3.74,163.32,'E'],[3.74,181.42,'E']])
 walkPath([[12.41,163.32,'E'],[-12.41,163.32,'E']])
 const second=sys.leaves.find(o=>o.gate55==='X867')
 assert(second)
 walkPath([[3.74,181.42,'E'],[1.30,181.42,'k']],second)
 for(const path of nav.lowerPaths.filter(p=>p[0][0]===3.74&&p[0][1]===181.42&&p[0][2]==='E')){
  const d=sys.leaves.find(o=>o.level==='E'&&o.bay558&&path.some(([x,s],i)=>i>0&&(o.us?Math.abs(o.s-s)<.001&&(o.x-path[i-1][0])*(o.x-x)<0:Math.abs(o.x-x)<.001&&(o.s-path[i-1][1])*(o.s-s)<0)))
  assert(d&&sys.set(d,true));sys.advance(1)
  walkPath(path)
  sys.set(d,false);sys.advance(1)
 }
 assert.equal(count,84)
 console.log(count,'starboard trips')
}finally{useDoorCollision(null)}

const raw=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
scene.updateMatrixWorld(true)
const walls=[]
scene.traverse(m=>{
 if(!m.isMesh||!['shell.deck','shell.chalk','shell.iron'].includes(m.userData.name))return
 m.material.side=DoubleSide
 m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
 m.raycast=acceleratedRaycast
 walls.push(m)
})
const slab=walls.filter(m=>m.userData.name==='shell.deck')
const ray=(group,x,s,z,u,v,length)=>new Raycaster(new Vector3(x,z,s),new Vector3(u,v,0),0,length).intersectObjects(group,false)
let probes=0,deckSamples=0
for(const [x,s,X,S] of [[6.85,163.32,3.74,163.32],[3.74,163.32,3.74,182.32]]){
 const n=Math.ceil(Math.hypot(X-x,S-s)/.025)
 for(let j=0;j<=n;j++)for(const d of [-.21,0,.21]){
   const u=x+(X-x)*j/n+(x===X?d:0),v=s+(S-s)*j/n+(s===S?d:0)
   const h=floor(u,-v,'E')
   const under=ray(slab,u,v,h+.06,0,-1,.12)[0]
   assert(under&&Math.abs(under.point.y-h)<.015,[u,v,h,under?.point.y])
   assert(!ray(walls,u,v,h+.08,0,1,1.74).length,[u,v])
   if(!d)assert(clear(u,-v,'E'),[u,v])
   probes++
 }
}
console.log(probes,'E passage probes')
// These pieces of the former E ceiling carry D, even after the alley shifts.
for(const [a,b,l,r] of [[176.03,182.68,6.18,7.52],[180.76,182.08,2.90,6.18]]){
 for(let u=l+.027;u<r;u+=.05)for(let t=a+.029;t<b;t+=.05){
   const z=floor(u,-t,'j')
   const layers=ray(slab,u,t,z+.02,0,-1,.18)
   const top=layers.filter(f=>f.face.normal.y>0&&Math.abs(f.point.y-z)<.004)
   assert.equal(top.length,1,[u,t,z,top.map(f=>f.point.y)])
   deckSamples++
 }
}
console.log(deckSamples,'D floor checks')
// The retired branch once took the open X867 panel. Follow the new
// inboard hand and include both grips while checking the fixed lobby.
const lobby=[...walls]
const bounds=new Box3(new Vector3(1.55,-10,180.65),new Vector3(3.1,-7.7,182.12))
for(const id of assets.filter(k=>k.includes('after'))){
 const data=readFileSync('dist/form/'+id+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   if((m.userData.name??'').includes('.Panel55.'))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   lobby.push(m)
 })
}
const leaf=sys.leaves.find(d=>d.gate55==='X867')
assert(leaf.turn===-1&&sys.set(leaf,true))
sys.advance(1)
assert(leaf.dx<-.999&&Math.abs(leaf.ds)<.001)
let nearest=Infinity,sweep=0
for(let i=0;i<=90;i++){
 const a=Math.PI*i/180,dx=-Math.sin(a),ds=Math.cos(a)
 for(let j=1;j<=60;j++)for(const v of [-1,0,1]){
   const r=leaf.w*j/60,t=v*(r>1.06&&r<1.18?.113:.037)
   const x=leaf.hx+r*dx+t*ds,s=leaf.hs+r*ds-t*dx
   const h=ray(lobby,x,s,leaf.z+.025,0,1,leaf.h-.025)
   assert(!h.length,[h[0]?.object.userData.name,x,s,r,i,h[0]?.point.y])
   nearest=Math.min(nearest,3.74-x-.21)
   sweep++
 }
}
assert(nearest>.47)
console.log('X867 inward sweep',sweep,'vertical checks and starboard shoulder margin',nearest.toFixed(3))
// Probe the posted width as well. A ray rising inside a tall jamb could miss
// the contact if both ends of the timber lie beyond the ray.
let jamb=Infinity
for(const dx of [-.124,-.09,0,.09,.124])for(const ds of [-1,1])for(const z of [.13,.87,1.99]){
 const r=new Raycaster(new Vector3(leaf.x+dx,leaf.z+z,leaf.s),new Vector3(0,0,ds),0,.8)
 const hit=r.intersectObjects(lobby,false)[0]
 assert(hit,[dx,ds,z])
 const margin=hit.distance-leaf.w/2-.037
 jamb=Math.min(jamb,margin)
 assert(margin>.003,[dx,ds,z,margin,hit.object.userData.name])
}
console.log('X867 projected rail clearance at jamb',jamb.toFixed(4))
