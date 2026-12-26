// Compare the two handings against the fitted schedule and exported furniture.
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import assert from 'node:assert/strict'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision,shortcuts,views} from './walk.js'
import {doorSystem} from './doors.js'
const read=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split(/\r?\n/).slice(1).map(r=>r.split(','))
const doors=read('doors32')
const rows=read('cabins496')
const near=(x,y,e=.001)=>assert(Math.abs(x-y)<e,[x,y])
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const bytes=readFileSync('dist/form/bridge.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts={}
scene.traverse(o=>{
 if(!o.isMesh||!/^bridge\.Permanent\w+496\./.test(o.userData.name))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
 o.raycast=acceleratedRaycast
 parts[o.userData.name.split('.').slice(1).join('.')]=o
})
useDoorCollision(sys.blocks)
try{
for(const [id,x,s] of [['FD496',-5.65,22.6336],['FNECK496',7.12,23.548],['PERM134',-6.53,24.85]]){
 const [,u,v,,,k]=views[shortcuts.indexOf(id)]
 near(u,x);near(-v,s);assert(k==='f'&&clear(u,v,k))
}
const tests=[]
let tiers=0,stands=0
assert.equal(rows.length,24)
for(const [id,assembly,index,role,L,R,start,end,X,S,direction,n] of rows){
 const j=Math.sign(+X),u=Math.abs(+X),s=+S,dir=+direction
 const [k,a,b,l,r,label]=nav.lowerRooms[+id-1]
 assert.equal(k,'f')
 assert.deepEqual([a,b,l,r],[+start,+end,...j>0?[+L,+R]:[-R,-L]])
 const row=doors.find(t=>t[0]===assembly)
 assert.equal(row[2],label)
 near(+row[3],+X);near(+row[4],s)
 const door=sys.leaves[+index]
 near(door.x,+X);near(door.s,s);near(door.w,.675)
 assert(!clear(door.x,-door.s,k))
 const inside=([K,x,t])=>k===K&&x>l&&x<r&&t>a&&t<b
 const fixtures=[...nav.fit496,...nav.wash496].filter(inside)
 for(const [i,[,x,t,w,h]] of fixtures.entries()){
   assert(x-w/2>l+.037&&x+w/2<r-.037&&t-h/2>a+.037&&t+h/2<b-.037)
   for(const [,U,T,W,H] of fixtures.slice(i+1))assert(Math.abs(x-U)>(w+W)/2||Math.abs(t-T)>(h+H)/2)
   assert(!clear(x,-t,k))
 }
 const stacks=nav.fit496.filter(inside)
 assert.equal(stacks.length,+n,id)
 for(const [,x,t,w,h] of stacks){
   const head=w>h?[-j,0]:[0,-1]
   const guard=w<h?[j,0]:[0,role==='A'?(t<25||t>26&&t<27?1:-1):t<(a+b)/2?1:-1]
   const z=floor(x,-t,k)
   const hit=(name,v,d,top,depth)=>{
     const ray=new Raycaster(new Vector3(x+v[0]*d,z+top+.35,t+v[1]*d),new Vector3(0,-1,0),0,.36)
     near(ray.intersectObject(parts[name],false)[0]?.distance,depth)
   }
   for(const top of [.33,1.23]){
     hit('PermanentBerth496.chalk',head,.715,top,.075)
     hit('PermanentBerth496.chalk',head,-.715,top,.172)
     hit('PermanentEdge496.deck',guard,.271,top,.112)
     hit('PermanentBerth496.buff',guard.map((v,q)=>v*.285+head[q]*.55),1,top,.070)
     tiers++
   }
 }
 const wash=nav.wash496.filter(inside)
 assert.equal(wash.length,+/^M[1-6]$/.test(role))
 for(const [,x,t] of wash){
   const z=floor(j*8.01,-t,k)
   for(const [name,dx,ds,y,H] of [['Mount496.deck',.205,0,1.922,2],['Mount496.buff',-.055,0,1.094,1.21],['Wash496.chalk',-.068,.203,.77,.9]]){
     const ray=new Raycaster(new Vector3(x+j*dx,z+H,t+ds),new Vector3(0,-1,0),0,.36)
     near(ray.intersectObject(parts['Permanent'+name],false)[0]?.distance,H-y,.003)
   }
   const glass=parts['PermanentWash496.glass']
   for(const h of [1.62,1.74,1.83,1.87])for(const off of [-.10,0,.10]){
     const ray=new Raycaster(new Vector3(x,z+h,t+off),new Vector3(j,0,0),0,.2)
     const first=ray.intersectObjects([glass,parts['PermanentWash496.deck'],parts['PermanentMount496.deck']],false)[0]
     assert(first?.object===glass)
     near(first.distance,.1225)
   }
   stands++
 }
 const M0=direction==='port'
 const d=M0?7.12:role==='M0'?22.6336:role==='A'?26.3:role==='M6'?36.68:role==='B4'?36.50:s+dir*(role.startsWith('M')?.92:.91)
 const route=role==='A'?[[9.12,26.3],[9.12,24.65]]:role.startsWith('B')&&n!=='0'?[[10.97,d]]:[]
 tests.push({label:id,door,u,s,j,dir,d,route,M0})
}
assert.deepEqual([tiers,stands],[84,12])
let trips=0,targets=0,swings=0
assert.equal(tests.length,24)

for(const {u,s,j,dir,label,d,route,M0,door} of tests){
 const approach=M0?s:s-dir*.4572
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const h of [1.15,1.65]){
   const p={x:j*5.35,y:-23.548,level:'f'}
   function go(x,t){
     const dx=x*j-p.x,dy=-t-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*hz)
     for(let i=0;i<n;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),time/n,speed))
     assert(p.level==='f'&&Math.hypot(p.x-x*j,p.y+t)<.001&&clear(p.x,p.y,'f'),[label,speed,x,t,p.x,-p.y,p.level])
   }
   function swing(open){
     const e={x:p.x,z:-p.y,y:floor(p.x,p.y,'f')+h}
     const distance=Math.hypot(door.x-e.x,s-e.z)
     assert(sys.target(e,{x:(door.x-e.x)/distance,z:(s-e.z)/distance},'f')===door,[label,h,'target',open,p.x,-p.y])
     targets++
     assert(sys.set(door,open,e),[label,h,'swing'])
     for(let i=0;i<40;i++){
       sys.advance(1/90,e)
       assert(clear(p.x,p.y,'f'),[label,h,i,'occupied'])
       swings++
     }
     assert.equal(door.progress,+open,label)
   }
   if(M0){go(5.65,23.548);go(5.65,s);swing(true);go(d,s);swing(false);swing(true);go(5.65,s);swing(false);go(5.65,23.548);go(5.35,23.548);trips++;continue}
   go(5.35,approach)
   go(u,approach)
   swing(true)
   go(u,d)
   if(label==="270")go(7.73,d)
   swing(false)
   for(const q of route)go(...q)
   for(const q of route.slice().reverse())go(...q)
   if(label!=="270")go(u,d)
   swing(true)
   if(label==="270")go(u,d)
   go(u,approach)
   swing(false)
   go(5.35,approach)
   go(5.35,23.548)
   trips++
 }
}
assert.deepEqual([trips,targets,swings],[432,1728,69120])
console.log('496 · F Deck permanent rooms',{tiers,stands,trips,targets,swings})
}finally{useDoorCollision(null)}
