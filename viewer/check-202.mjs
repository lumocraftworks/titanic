// Study 202. The strip is a bounded compartment, not a through route.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Group,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,forwardCode,forwardRoom,clear,floor,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const pair=sys.leaves.filter(d=>d.study===202)
assert.equal(pair.length,2)
const group=new Group(),shell={}
for(const zone of ['shell','amidships','fine-amidships']){
 const b=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const label=o.userData.name
   if(label?.includes('MidLeaf'))sys.bind(group,label,o.geometry,o.material)
   if(!['shell.chalk','shell.deck','shell.B.Window.pane'].includes(label))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   shell[label]=o
 })
}
function hit(x,s,h,dx,ds,dh,name='shell.chalk',limit=.8){
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'B')+h,s),new Vector3(dx,dh,ds),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObject(shell[name],false)[0]?.distance
}
const abs=Math.abs
const near=(x,y,e=.001)=>assert(abs(x-y)<e,[x,y,e])
// Study 280. Keep the fitted 1.05 m strip against 29A.
const aft=118.1204,fore=aft-1.05,s=(fore+aft)/2
let clearances=0,trips=0
useDoorCollision(sys.blocks)
try{
 for(const d of pair){
   const hand=Math.sign(d.x),tag=hand<0?'port':'starboard'
   const name='Narrow compartment · '+tag
   assert.equal(d.label,name)
   assert.equal(forwardCode(name),hand<0?'BSTRIPP':'BSTRIPS')
   assert.equal(d.family,'MidLeaf')
   near(d.x,hand*5.5)
   near(d.s,s)
   near(d.w,.700)
   near(d.hs,s+.350)
   const gates=atlas.links.filter(g=>g.name===name&&g.kind==='door')
   assert.equal(gates.length,1)
   const [deck,station,x,k]=gates[0].points[0]
   assert(deck==='B'&&k==='B')
   near(station,s)
   near(x,d.x)
   assert(gates[0].spaces.includes(hand<0?'B024':'B025'))
   assert(!nav.midFit.some(([n])=>n===name))
   const moved=hand<0?'B-88':'B-87'
   for(const n of [moved,'Wardrobe '+moved,hand<0?'Bath 88 / 90':'Bath 87 / 89']){
     const room=nav.midRooms.find(([label])=>label===n)
     near(room[1],aft)
     for(const [label,,x,u,w,length] of nav.midFit.filter(([label])=>label===n)){
       assert(u-length/2>aft+.05&&u+length/2<room[2]-.05,[label,u,length])
     }
   }
   // Confirm both boundaries from inside the strip, plus floor,
   // deckhead and continuous outboard collision.
   for(let i=0;i<32;i++){
     const X=hand*(5.75+i*.24)
     assert.equal(forwardRoom(X,s)?.[0],name)
     near(hit(X,s,.1,0,0,-1,'shell.deck'),.1,.002)
     near(hit(X,s,2.15,0,0,1),.39,.025)
     for(const dir of [-1,1]){
       assert(!clear(X,-s-dir*.525,'B'))
       for(const h of [.06,.93,1.45,2.44])near(hit(X,s,h,0,dir,0),.475)
     }
   }
   for(const t of [fore+.11,s,aft-.14]){
     near(hit(13*hand,t,1.35,hand,0,0),.31)
     assert.equal(hit(13*hand,t,1.35,hand,0,0,'shell.B.Window.pane'),undefined)
     assert(!clear(hand*13.36,-t,'B'))
   }
   assert.equal(forwardRoom(hand*11.3,118.50)?.[0],moved)
   assert.equal(forwardRoom(hand*11.3,fore-.39)?.[0],hand<0?'B-84':'B-83')
   assert(!clear(d.x,-s,'B'))
   for(const dir of [-1,1]){
     const eye={x:d.x-dir*.52,y:d.z+1.5,z:s}
     assert.equal(sys.target(eye,{x:dir,z:0},'B'),d)
   }
   sys.set(d,true)
   // Sample the actual transformed panels, grips and hinge barrels.
   const records=group.userData.doors.flatMap(({ranges,p})=>ranges.filter(r=>r.leaf===d).map(r=>[r,p]))
   assert(records.length>=4)
   for(let frame=0;frame<=30;frame++){
     sys.advance(frame===0?0:1/90)
     sys.sync(group)
     for(const [{start,end},p] of records)for(let j=start;j<end;j+=3){
       assert(p[j+2]>fore+.05&&p[j+2]<aft-.05,[tag,frame,p[j+2]])
       if(frame===30)assert(abs(p[j+2]-s)>.21,[tag,p[j+2]])
       clearances++
     }
   }
   near(d.dx,hand)
   for(const speed of [1,3,6]){
     const pos={x:hand*3.96,y:-s,level:'B'}
     for(const target of [12.70,3.96]){
       const dx=hand*target-pos.x,dt=abs(dx)/travelSpeed(speed),n=Math.ceil(dt*30)
       for(let i=0;i<n;i++)walk(pos,1,0,Math.sign(dx)*Math.PI/2,dt/n,speed)
       near(pos.x,hand*target)
       near(pos.y,-s)
       assert.equal(pos.level,'B')
     }
     trips++
   }
   sys.set(d,false)
   sys.advance(1)
   assert(!clear(d.x,-s,'B'))
 }
}finally{useDoorCollision(null)}
console.log('Two unassigned B compartments,',clearances,'moving vertex checks,',trips,'return walks')
