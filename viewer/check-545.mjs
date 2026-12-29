// E Deck port lane by the shaft tunnel. Do not count escape cutaways as stairs.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {floor,nav,clear,escapes,guidance,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {port543} from './escape52.js'
import {assets} from './sections.js'
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const {O}=atlas.bulkheads
const link=i=>atlas.links.find(l=>l.id==='X'+i)
assert.deepEqual(link(179).points,[['E',O,-3.429,'E']])
assert.equal(link(866).kind,'door')
assert.deepEqual(link(866).points,[['E',181.42,-2.9]])
for(const id of [317,318]){
 const r=link(id)
 assert.equal(r.kind,'escape')
 assert.deepEqual(r.points.at(-1),['E',184,-3.70])
}
assert.deepEqual(escapes.find(r=>r.id==='SHAFTEXIT').top,{x:-3.70,y:-186.5,level:'E'})
assert(!clear(-2.35,-193.65,'E')&&clear(-3.36,-193.65,'E'))
for(let i=121;i<=127;i++){
 const [k,a,b,l,r]=nav.lowerRooms[i-1]
 assert.equal(k,'E')
 assert.equal(r,i<125?-4.50:-4.16)
 const inside=([key,x,s])=>key===k&&l<x&&x<r&&a<s&&s<b
 assert.equal(nav.thirdBerths59.filter(inside).length,i<125?2:1)
 assert.equal(nav.thirdWash59.filter(inside).length,i<125?1:0)
 const leaf=nav.leaves.find(d=>d.level===k&&Math.abs(d.x-r)<.001&&d.s>a&&d.s<b)
 assert(leaf&&Math.abs(leaf.s-(i===126?193.16:(a+b)/2))<.001)
 assert(Math.abs(leaf.s-O)>.90)
}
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
const rim=[]
scene.traverse(m=>{
 if(m.isMesh&&m.userData.name==='shell.Hatch605.iron'){
   m.material.side=DoubleSide
   rim.push(m)
 }
})
assert(rim.length)
const slab=walls.filter(m=>m.userData.name==='shell.deck')
const ray=(group,x,s,z,u,v,length)=>new Raycaster(new Vector3(x,z,s),new Vector3(u,v,0),0,length).intersectObjects(group,false)
let floorChecks=0,gateChecks=0
for(let i=0;i<39;i++)for(let j=0;j<26;j++){
 const x=-4.836+.05*i,s=180.791+.05*j
 const h=floor(x,-s,'j')
 const hits=ray(slab,x,s,h+.02,0,-1,.16)
 for(const dy of [0,-.12]){
   // D trim sits directly on the walk. Its downward face is not a second floor.
   const layer=hits.filter(t=>Math.abs(t.point.y-h-dy)<.002&&(dy===0?t.face.normal.y>0:t.face.normal.y<0))
   assert.equal(layer.length,1,JSON.stringify({x,s,h,dy,hits:hits.map(t=>t.point.y)}))
 }
 floorChecks++
}
// Payne's secondary nominal opening. Check the fixed aperture and corners beyond the rail interruption.
for(const t of [O-.23,O,O+.38])for(const offset of [.07,.96,1.24,1.945]){
 const x=-3.429,z=floor(x,-t,'E')+offset
 for(const side of [-1,1]){
   const hit=ray(walls,x,t,z,side,0,1)[0]
   assert(hit&&(t===O?Math.abs(hit.distance-.6096)<.0001:hit.distance>.6096))
   if(offset===.96&&t!==O)assert(Math.abs(hit.distance-(side<0?.622:.760))<.002)
   gateChecks++
 }
}
for(const [a,b] of [[187.29,190.9476],[195.912,198.96]]){
 for(let i=0;i<50;i++){
   const s=a+(b-a)*(i+.5)/50
   const x=-3.36,z=floor(x,-s,'E')+(a>195?.12:1.25)
   const h=ray(a>195?rim:walls,x,s,z,1,0,.75)[0]
   if(a>195){
     assert(Math.abs(h.point.x+2.90)<.001)
     assert(!clear(-2.90,-s,'E'))
     assert(!ray(walls,x,s,z+1.13,1,0,.75).length)
   }
   assert(h&&h.point.x< -2.7432,[x,s,h?.point.x])
 }
}
console.log('Former E branch under D, fitted O gate and hatch guards',{floorChecks,gateChecks,hatchChecks:100})

// Test a visitor starting behind either closed landing door, including the
// change of direction aft of No. 6. Check the prompts during the actual walk.
const route=[[-1.85,181.42,'k'],[-3.70,181.42,'E'],...port543.slice(2),[-5.78,203.04,'E'],[-3.08,203.04,'N']]
let journeys=0
for(const reverse of [false,true])for(const speed of [1,3,6])for(const hz of [20,30,60]){
 const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
 const gates=sys.leaves.filter(d=>['X866','X871'].includes(d.gate55)||d.gate551)
 assert.equal(gates.length,3)
 assert(gates.every(d=>d.progress===0))
 useDoorCollision(sys.blocks)
 try{
   const [[x,s,level],...steps]=reverse?[...route].reverse():route
   const pos={x,y:-s,level}
   const prompts=new Set()
   for(let i=0;i<4000&&steps.length;i++){
     const result=stepRoute(pos,steps,1/hz,speed,sys)
     sys.advance(1/hz)
     assert(!result.blocked,JSON.stringify({pos,speed,hz,reverse,next:steps[0]}))
     if(pos.level==='E')prompts.add(guidance(pos))
   }
   assert.equal(steps.length,0)
   assert(gates.every(d=>d.progress===1))
   for(const expected of ['turn to port','turn inboard at the bend','Turn inboard here'])
     assert([...prompts].some(t=>t.includes(expected)),expected)
   journeys++
 }finally{useDoorCollision(null)}
}
console.log(journeys,'guided trips between E stair landings through X866, X179 and X871')

// The retired branch once took the open X866 panel. Follow the new
// inboard hand and include both grips while checking the fixed lobby.
const lobby=[...walls]
const bounds=new Box3(new Vector3(-3.1,-10,180.65),new Vector3(-1.55,-7.7,182.12))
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
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const leaf=sys.leaves.find(d=>d.gate55==='X866')
assert(leaf.turn===1&&sys.set(leaf,true))
sys.advance(1)
assert(leaf.dx>.999&&Math.abs(leaf.ds)<.001)
let nearest=Infinity,sweep=0
for(let i=0;i<=90;i++){
 const a=Math.PI*i/180,dx=Math.sin(a),ds=Math.cos(a)
 for(let j=1;j<=60;j++)for(const v of [-1,0,1]){
   const r=leaf.w*j/60,t=v*(r>1.06&&r<1.18?.113:.037)
   const x=leaf.hx+r*dx+t*ds,s=leaf.hs+r*ds-t*dx
   const h=ray(lobby,x,s,leaf.z+.025,0,1,leaf.h-.025)
   assert(!h.length,[h[0]?.object.userData.name,x,s,r,i,h[0]?.point.y])
   nearest=Math.min(nearest,x+3.70-.21)
   sweep++
 }
}
assert(nearest>.47)
console.log('X866 inward sweep',sweep,'vertical checks and port shoulder margin',nearest.toFixed(3))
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
console.log('X866 projected rail clearance at jamb',jamb.toFixed(4))
