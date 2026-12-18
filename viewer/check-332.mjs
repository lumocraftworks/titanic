import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,useDoorCollision,floor,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {routes332} from './routes332.js'
import {stepRoute} from './promenade.js'
const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(row=>row.split(','))
const plan=csv('d291'),marks=csv('d332')
assert.equal(marks.length,24)
const errors=[0,0,0,0]
const rooms=nav.tandem331,fit=nav.fit332
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const paths=routes332(nav)
assert.equal(rooms.length,24)
assert.equal(fit.length,168)
assert.equal(paths.length,156)
let walks=0,min=Infinity,max=0
function gap(x,s,[,,X,S,w,d]){
 return Math.hypot(Math.max(0,Math.abs(x-X)-w/2),Math.max(0,Math.abs(s-S)-d/2))
}
useDoorCollision(doors.blocks)
for(const [name,key,a,b,l,r,wall,door,width,outer,hinge] of rooms){
 const row=plan.find(r=>r[0]===name)
 const j=wall<a?1:-1
 assert.equal(row[1],outer?'tandem-outer':'tandem-inner')
 assert.equal(row[9],'1+2+3')
 assert.equal(row[11],j>0?'aft':'forward')
 const pieces=fit.filter(f=>f[0]===name)
 // Register printed centres inside each box, independently of the
 // ship-wide porthole regression. The after group is slightly compressed.
 const mark=marks.find(r=>r[0]===name)
 assert.equal(pieces.filter(f=>f[1]==='Wardrobe').length,+mark[9])
 assert.equal(pieces.filter(f=>f[1]==='Drawers').length,+mark[10])
 const [U,T,V,B]=row.slice(3,7).map(Number)
 for(const [n,label] of ['Berths 1 and 2','Berth 3','Dressing table','Washstand'].entries()){
   const [,,x,s]=pieces.find(f=>f[1]===label)
   const u=+mark[n*2+1],v=+mark[n*2+2]
   const error=Math.hypot(x-l-(v-V)/(B-V)*(r-l),s-b+(u-U)/(T-U)*(b-a))
   assert(error<(n===3?.35:.28),[name,label,error])
   errors[n]=Math.max(errors[n],error)
 }
 const labels=['Berths 1 and 2','Berth 3','Wardrobe','Dressing table','Washstand']
 if(outer)labels.push('Wardrobe','Wardrobe','Drawers')
 if(outer)labels.push('Return')
 assert.deepEqual(pieces.map(f=>f[1]).sort(),labels.sort())
 for(const [i,[,kind,x,s,w,d]] of pieces.entries()){
   assert(x-w/2>l&&x+w/2<r&&s-d/2>a&&s+d/2<b,[name,kind])
   assert(!clear(x,-s,'d'),[name,kind])
   for(const [,,X,S,W,D] of pieces.slice(0,i))assert(Math.abs(x-X)>(W+w)/2||Math.abs(s-S)>(D+d)/2,[name,kind])
   // Every degree of the operating leaf including projecting knobs.
   for(let angle=0;angle<=90;angle++){
     const rad=angle*Math.PI/180
     for(let p=0;p<=80;p++){
       const reach=width*p/80
       const X=door+hinge*(reach*Math.cos(rad)-width/2),S=wall+j*reach*Math.sin(rad)
       const margin=gap(X,S,pieces[i])-(kind!=='Berth 3'&&reach>=.585&&reach<=.736?.096:.04)
       assert(margin>0,[name,kind,angle,reach,margin])
       min=Math.min(min,margin)
     }
   }
 }
}
for(const [i,piece] of fit.filter(r=>r[1]!=='Return').entries()){
 const [name,kind]=piece
 const door=doors.leaves.find(d=>d.study===331&&d.label===name)
 const path=paths[i]
 const reach=gap(...path.at(-1).slice(0,2),piece)
 max=Math.max(max,reach)
 assert(reach<.62,[name,kind,reach])
 doors.set(door,true)
 doors.advance(1)
 for(const speed of [1,3,6])for(const route of [path,[...path].reverse()]){
   const [[u,t,level],...steps]=route.map(row=>[...row])
   const pos={x:u,y:-t,level}
   for(let j=0;steps.length&&j<300;j++)assert(!stepRoute(pos,steps,.044,speed).blocked,JSON.stringify([name,kind,pos,steps]))
   assert(!steps.length)
   const p={x:u,y:-t,level}
   for(const [X,S] of route.slice(1)){
     const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
     for(let m=0,n=Math.ceil(time*20);m<n;m++)walk(p,1,0,Math.atan2(dx,dy),time/n,speed)
     assert(p.level==='d'&&Math.hypot(p.x-X,p.y+S)<.001,JSON.stringify([name,kind,p,X,S]))
   }
   walks++
 }
 doors.set(door,false)
 doors.advance(1)
}
useDoorCollision(null)
console.log('Maximum local offsets in m for pair, third, table and basin',errors.map(e=>e.toFixed(3)))
console.log(walks,'directed guided and manual tests · minimum swing margin',min.toFixed(3),'m · maximum reach',max.toFixed(3),'m')

import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
const meshes=[],seen=new Set()
let triangles=0
function index(o){
 const label=o.userData.name||''
 if(!o.isMesh||!label.startsWith('bridge.D332'))return
 const kind=label.split('.')[1].slice(4)
 const pieces=fit.filter(p=>p[1].split(' ')[0]===kind)
 const pos=o.geometry.getAttribute('position')
 triangles+=(o.geometry.index?.count??pos.count)/3
 const point=new Vector3()
 for(let i=0;i<pos.count;i++){
   point.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
   const {x,y,z:s}=point
   const piece=pieces.find(p=>gap(x,s,p)<.0001)
   assert(piece,[label,x,s])
   seen.add(piece)
   const h=y-floor(x,-s,'d')
   assert(h>-.01&&h<2.26,[label,x,s,h])
   // The 0.995 m handle passes above the low foot, never the headboard.
   if(kind==='Berth'){
     const room=rooms.find(r=>r[0]===piece[0])
     if(Math.abs(s-room[6])<=.85)assert(h<.93,[label,x,s,h])
   }
 }
 o.material.side=DoubleSide
 meshes.push(o)
}
const data=readFileSync('dist/form/bridge-deck-cabins.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
scene.updateMatrixWorld(true)
scene.traverse(index)
assert.equal(seen.size,fit.length)
assert(triangles>0&&triangles<38000)
const mirrors=nav.mirrors220.filter(row=>row.family==='D Deck tandem washstand')
assert.equal(mirrors.length,24+nav.rooms360.length+nav.rooms361.length)
const cast=(p,v,length)=>new Raycaster(p,v,0,length).intersectObjects(meshes,false)
for(const [name,kind,x,s,w,d] of fit){
 const [,key,a,b,l,r,wall]=rooms.find(row=>row[0]===name)
 const j=wall<a?1:-1,h=floor(x,-s,'d')
 const expected={'Berths 1 and 2':.563,'Berth 3':.563,'Dressing table':.797,'Drawers':.758,'Wardrobe':1.978,'Return':2.189,'Washstand':.844}[kind]
 const top=(S,H)=>{
   // Sample on both sides of the centre seam between the cap triangles.
   for(const dx of [-.011,.011]){
     const hit=cast(new Vector3(x+dx,h+2.35,S),new Vector3(0,-1,0),2.35)[0]
     assert(hit&&Math.abs(hit.point.y-h-H)<.003,[name,kind,S,H,dx,hit?.point.y-h])
   }
 }
 top(s,expected)
 if(kind.startsWith('Berth'))top(s+j*(d/2-.237),.655)
 if(kind==='Berths 1 and 2'){
   const hit=cast(new Vector3(x,h+1.78,s),new Vector3(-Math.sign(x),0,0),w/2)[0]
   assert(hit?.object.userData.name==='bridge.D332Berths.deck',name)
 }
 if(kind==='Washstand'){
   const mirror=mirrors.find(({center:[X,Y,S]})=>Math.abs(x-X)<.001&&Math.abs(s-S)<.23)
   assert(mirror&&mirror.normal[2]===-j,name)
   const p=new Vector3(...mirror.center)
   p.z-=.2*j
   const hit=cast(p,new Vector3(0,0,j),.25)[0]
   assert(hit?.object.userData.name===mirror.owner&&Math.abs(hit.distance-.2)<.001,name)
 }
}
console.log(seen.size,'verified fixtures ·',triangles,'triangles in regional cabin stream')
