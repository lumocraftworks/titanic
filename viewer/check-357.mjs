// D-38 and D-39. The inboard and outboard berth assignments reverse
// compared with the adjacent tandem rooms.
import {zone,guidance,views,shortcuts} from './walk.js'
import {evidence} from './evidence.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,clear,useDoorCollision,floor,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {routes357} from './routes357.js'
import {stepRoute} from './promenade.js'
const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(row=>row.split(','))
const plan=csv('d291'),marks=csv('d357')
assert.equal(marks.length,2)

const errors=[0,0,0,0,0]
const rooms=nav.rooms357,fit=nav.fit357
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const paths=routes357(nav)
assert.equal(rooms.length,2)
assert.equal(fit.length,10)
assert.equal(paths.length,10)
let walks=0,min=Infinity,max=0
function gap(x,s,[,,X,S,w,d]){
 return Math.hypot(Math.max(0,Math.abs(x-X)-w/2),Math.max(0,Math.abs(s-S)-d/2))
}
useDoorCollision(doors.blocks)
for(const [name,key,a,b,l,r,wall,door,width,outer,hinge] of rooms){
 const row=plan.find(r=>r[0]===name)
 const j=wall<a?1:-1

 assert.deepEqual(row.slice(9,12),['1+2+3','','aft'])
 const room=atlas.spaces.find(r=>r.deck==='D'&&r.name===name)
 const gate=atlas.links.find(r=>r.name===name&&r.spaces.includes(room.id))
 const crossing=atlas.spaces.find(r=>r.name==='Forward crossway between alleys')
 assert.deepEqual(gate.spaces,[crossing.id,room.id])
 assert.equal(gate.kind,'door')
 assert.deepEqual(gate.points,[['D',wall,door,'d']])
 assert.equal(gate.width,width)
 assert(Math.abs((row[8]-2015)/(door<0?60.40:60.66)-door)<.00006)
 const leaf=doors.leaves.find(d=>d.study===357&&d.label===name)
 assert(leaf&&leaf.ux===hinge&&hinge===Math.sign(door))
 assert(!clear(door,-wall,'d'))
 for(const sign of [-1,1]){
   const eye={x:door,y:leaf.z+1.5,z:wall+sign*.36}
   assert.equal(doors.target(eye,{x:0,z:-sign},'d')?.label,name)
 }
 const [title,X,Y,,,level]=views[shortcuts.indexOf(name.replace('-',''))]
 assert(clear(X,Y,level)&&zone(X,Y,level).includes(name),title)
 assert.match(guidance({x:X,y:Y,level}),/Forward to the crossway/)
 const sources=evidence(zone(X,Y,level),leaf)
 assert(sources.links.some(([url])=>url.endsWith('love_art_006.jpg')))
 const pieces=fit.filter(f=>f[0]===name)
 const mark=marks.find(r=>r[0]===name)
 const [U,T,V,B]=row.slice(3,7).map(Number)
 const labels=['Berths 1 and 2','Berth 3','Dressing table','Washstand','Wardrobe']
 assert.deepEqual(pieces.map(p=>p[1]).sort(),[...labels].sort())
 for(const [n,label] of labels.entries()){
   const [,,x,s,w,d]=pieces.find(f=>f[1]===label)
   const u=+mark[n*2+1],v=+mark[n*2+2]
   const error=Math.hypot(x-l-(v-V)/(B-V)*(r-l),s-b+(u-U)/(T-U)*(b-a))
   assert(error<.12,[name,label,error])
   errors[n]=Math.max(errors[n],error)
   if(label.startsWith('Berth'))assert(d>1.95)
   if(n===0||n===4)assert(Math.abs(x)>2.5)
   if(n===1||n===2)assert(Math.abs(x)<.5)
 }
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
       const margin=gap(X,S,pieces[i])-(reach>=width-.21&&reach<=width-.064?.096:.04)
       assert(margin>0,[name,kind,angle,reach,margin])
       min=Math.min(min,margin)
     }
   }
 }
}
for(const [i,piece] of fit.entries()){
 const [name,kind]=piece
 const door=doors.leaves.find(d=>d.study===357&&d.label===name)
 const path=paths[i]
 const reach=gap(...path.at(-1).slice(0,2),piece)
 max=Math.max(max,reach)
 assert(reach<.42,[name,kind,reach])
 doors.set(door,true)
 doors.advance(1)
 for(const speed of [1,3,6])for(const route of [path,[...path].reverse()]){
   const [[u,t,level],...steps]=route.map(row=>[...row])
   const pos={x:u,y:-t,level}
   for(let j=0;steps.length&&j<1200;j++)assert(!stepRoute(pos,steps,.044,speed).blocked,JSON.stringify([name,kind,pos,steps]))
   assert(!steps.length)
   const p={x:u,y:-t,level}
   for(const [X,S] of route.slice(1)){
     const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
     for(let m=0,n=Math.ceil(time*20);m<n;m++)walk(p,1,0,Math.atan2(dx,dy),time/n,speed)
     assert(p.level==='d'&&Math.hypot(p.x-X,p.y+S)<.001,JSON.stringify([name,kind,p,X,S]))
   }
   walks+=2
 }
 doors.set(door,false)
 doors.advance(1)
}
useDoorCollision(null)
console.log('Maximum local offsets in m for pair, third, table, basin and wardrobe',errors.map(e=>e.toFixed(3)))
console.log(walks,'directed guided and manual tests · minimum swing margin',min.toFixed(3),'m · maximum reach',max.toFixed(3),'m')

import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
const meshes=[],seen=new Set()
let triangles=0
function index(o){
 const label=o.userData.name||''
 if(!o.isMesh||!label.startsWith('bridge.D357'))return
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
   if(kind==='Berth'||kind==='Berths')assert(s>21.75,[label,s])
 }
 o.material.side=DoubleSide
 meshes.push(o)
}
const data=readFileSync('dist/form/bridge-deck-cabins.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')
scene.updateMatrixWorld(true)
scene.traverse(index)
assert.equal(seen.size,fit.length)
assert(triangles>0&&triangles<3500)
const mirrors=nav.mirrors220.filter(row=>row.family==='D Deck centre washstand')
assert.equal(mirrors.length,2)
const cast=(p,v,length)=>new Raycaster(p,v,0,length).intersectObjects(meshes,false)
for(const [name,kind,x,s,w,d] of fit){
 const [,key,a,b,l,r,wall]=rooms.find(row=>row[0]===name)
 const j=wall<a?1:-1,h=floor(x,-s,'d')
 const expected={'Berths 1 and 2':.563,'Berth 3':.563,'Dressing table':.797,'Wardrobe':1.978,'Washstand':.844}[kind]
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
   const hit=cast(new Vector3(x,h+1.78,s),new Vector3(Math.sign(x),0,0),w/2)[0]
   assert(hit?.object.userData.name==='bridge.D357Berths.deck',name)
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

// Check surrounding surfaces against the whole export, separately from
// the cabin stream above. A graph centre can sit on either side of a wall.
import {cast as trace,name as objectName} from './check-250.mjs'
let samples=0,minimum=Infinity
for(const [label,,a,b,l,r] of rooms){
 for(let X=l+.22;X<r-.22;X+=.11)for(let S=a+.22;S<b-.22;S+=.11){
   if(!clear(X,-S,'d'))continue
   const at=h=>new Vector3(X,floor(X,-S,'d')+h,S)
   const down=trace(at(.16),at(-.16))[0],up=trace(at(.16),at(3.5))[0]
   assert(down&&Math.abs(down.distance-.16)<.004,[label,X,S,down?.distance])
   assert(up&&up.distance+.16>2.45,[label,X,S,up&&objectName(up)])
   minimum=Math.min(minimum,up.distance+.16)
   samples++
 }
}
for(let i=0;i<20;i++){
 const s=20.6+i*.15,z=floor(0,-s,'d')+1.61
 for(const k of [-1,1]){
   const hit=trace(new Vector3(.17*k,z,s),new Vector3(0,z,s))[0]
   assert(hit&&objectName(hit)==='shell.chalk'&&Math.abs(hit.point.x-.04*k)<.001)
 }
}
console.log(samples,'floor and overhead pairs · minimum',minimum,'m · 40 centreline probes')

const graph=JSON.parse(readFileSync('docs/spaces/paths37.json','utf8'))
const near=(x,s,k)=>graph.flatMap(([u,v,z],i)=>k===z&&Math.hypot(x-u/10,s-v/10)<.26?[i]:[])
const [start]=near(-6.125,26.38,'d')
assert(Number.isInteger(start))
const reached=new Set([start])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
for(const label of ['D38','D39','CROSS353P4','CROSS353S4','RACKETS']){
 const [,x,y,,,level]=views[shortcuts.indexOf(label)]
 const nodes=near(x,-y,level)
 assert(nodes.length&&nodes.every(i=>reached.has(i)),label)
}
