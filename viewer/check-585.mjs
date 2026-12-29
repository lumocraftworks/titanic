// No. 3 lower fit. The specie-room door and access across the cover remain unproved.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {clear,floor,nav,q,walk,travelSpeed,shortcuts,views} from './walk.js'

const [n,k,a,b,w,H,u,v,,r]=nav.cargo37[2]
const z=q.levels[k],base=z+H,top=q.levels.Mail+q.cover594[0],cover=top-q.cover594[1],axis=(u+v)/2
const tunnel=q.levels.Pipe+q.crew37.height,crown=tunnel+.07
const C=6.6316,D=22.1764,old=q.hatchStations[2]
const near=(x,y,t=.00003)=>assert(Math.abs(x-y)<t,[x,y])
assert.equal(n,3)
near(a-C,6*.3048)
near(v-u,12*.3048)
near(r,10*.3048)
near(old,9.30)
near(a-(old-6*.3048),.9892)
near(u-a,.9396)
near(cover-crown,2.131)
// Plate V tank top and Orlop plus court exhibit 14b. Allow six
// pixels per registration, with the court profile as a cross-check.
for(const [fore,aft,tank,start,stop] of [[747,155,677,638,505],[625,30,null,519,384],[778,153,705,661,517]]){
 const fit=i=>C+(fore-i)*(D-C)/(fore-aft)
 if(tank)near(fit(tank),a,.05)
 near(fit(start),u,.158)
 near(fit(stop),v,.158)
}
const [,,view]=views[shortcuts.indexOf('COVER3')]
near(-view,axis+2.1)
const hull=[],plate=[],shell=[],all=[]
const bounds=new Box3(new Vector3(-13,-22,C-.02),new Vector3(13,-13,b+.02))
for(const region of ['shell','bow','well','fine-bow','fine-well','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
  if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
  m.material.side=DoubleSide
  m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
  m.raycast=acceleratedRaycast
  if(m.parent?.userData.name==='Hull | station loft')hull.push(m)
  if(region==='shell'){
   shell.push(m)
   if(/^shell\.Hold3\.(deck|chalk)$/.test(m.userData.name))plate.push(m)
  }
  all.push(m)
 })
}
const cast=(group,x,s,h,dx,ds,dh,limit)=>new Raycaster(new Vector3(x,h,s),new Vector3(dx,dh,ds),0,limit).intersectObjects(group,false)
let stacks=0,through=0,side=0,edges=0,joints=0,minimum=Infinity
function stack(x,s){
 const hits=cast(plate,x,s,top+.01,0,0,-1,top-base+.1)
 const edge=Math.min(s-u,v-s,r-Math.abs(x))
 const lid=edge>q.cover594[2]
 assert.equal(hits.length,lid?2:1,[x,s,hits.length])
 near(hits[0].point.y,lid?top:base+.01*Math.max(0,edge)/q.cover594[2])
 if(lid){
   near(hits[1].point.y,cover)
   assert(hits[0].face.normal.y>.99)
 }
 assert(hits.at(-1).face.normal.y<(edge>0&&!lid?-.50:-.99))
 assert.equal(hits.at(-1).object.userData.name,'shell.Hold3.'+(edge>0?'deck':'chalk'))
 stacks++
}
for(let i=0;i<307;i++){
 const s=C+(b-C)*(i+.36)/307
 assert(clear(0,-s,'Pipe')&&!clear(0,-s,k))
 for(const hand of [-1,1]){
   const width=cast(plate,hand,s,base-.01,hand,0,0,13)[0].distance+1
   const margin=cast(hull,0,s,base,hand,0,0,13)[0].distance-width
   minimum=Math.min(margin,minimum)
   assert(margin>.18)
   for(let j=0;j<21;j++)stack(hand*width*(j+.17)/21,s)
   for(const h of [.09,.67,1.28,1.96,2.55,3.15]){
     const hits=cast(shell,hand*.69,s,z+h,hand,0,0,.119)
     assert(hits.some(o=>Math.abs(Math.abs(o.point.x)-w-.025)<.00002))
     side++
   }
   for(const x of [.17,.693]){
     const hits=cast(shell,x*hand,s,crown+.07,0,0,-1,.21)
     near(hits[0].point.y,crown)
     near(hits[1].point.y,tunnel)
     through++
   }
 }
 for(const h of [crown+.12,crown+.47,crown+.98,crown+1.30]){
   assert.equal(cast(all,-1.11,s,h,1,0,0,2.22).length,0,[s,h])
 }
}
for(let i=0;i<59;i++){
 for(const distance of [-.0005,.0005]){
   for(const x of [-r,r])stack(x+distance,u+(i+.18)*(v-u)/59)
   for(const s of [u,v])stack(-r+(i+.81)*2*r/59,s+distance)
   edges+=4
 }
 for(const S of [C,a,b]){
   for(const h of [.07,.54,1.06,1.53]){
     const x=w*((i+.81)/59*2-1)
     const hits=cast(plate,x,S-.01,crown+h,0,1,0,.03)
     assert.equal(hits.length,1)
     near(hits[0].point.z,S)
     joints++
   }
 }
}
console.log('585 · tank top to lower hatch and reserved passage',{stacks,edges,side,through,joints,minimum})
const beams=all.filter(m=>m.userData.name==='well.HoldFrame204.iron')
const iron=all.filter(m=>m.userData.name==='well.Hold3.iron')
let clearBay=0,lintels=0,seats=0
for(const S of nav.frames204[2][2]){
 const cut=u-.08<S&&S<v+.08
 for(const x of [-.673,-.217,.099,.617]){
   const hits=cast(beams,x,S+.029,base-.34,0,0,1,.35)
   if(cut){assert.equal(hits.length,0);clearBay++}
   else{near(hits[0].point.y,base-.254);lintels++}
 }
}
for(const x of [-r+.04,r-.04]){
 for(let j=0;j<31;j++){
   const s=u+(j+.39)*(v-u)/31
   near(cast(iron,x,s,cover+.01,0,0,-1,.04)[0].point.y,cover)
   seats++
 }
}
for(const s of [u+.045,v-.045,...Array.from({length:6},(_,i)=>u+(v-u)*(i+1)/7)]){
 for(let j=0;j<31;j++){
   const x=(r-.085)*(2*(j+.45)/31-1)
   near(cast(iron,x,s,cover+.01,0,0,-1,.04)[0].point.y,cover)
   seats++
 }
}
console.log('585 · trimmed bays and bearing seats',{clearBay,lintels,seats})

// Follow the two courses next to the tank. The plate of the independent
// mail and baggage deck is 20 mm above this roof. The enclosure is sealed
// around the passage, including both transitions above the crown.
let envelope=0,sides=0,clearance=Infinity,aisle=0,returns=0
for(let j=0;j<37;j++){
 const s=C+(a-C)*(j+.41)/37
 assert(clear(0,-s,'Pipe'))
 for(const hand of [-1,1]){
   for(let i=0;i<100;i++){
     const y=z+(i+.5)*H/100
     const width=cast(plate,hand,s,y,hand,0,0,13)[0].distance+1
     const margin=cast(hull,0,s,y,hand,0,0,13)[0].distance-width
     assert(margin>.18)
     minimum=Math.min(minimum,margin)
     envelope+=(width-(y<crown?w:0))*H/100*(a-C)/37
     const x=hand*(1+(width-1)*(i+.17)/100)
     for(const dir of [-1,1]){
       const end=cast(plate,x,s,y,0,dir,0,2)[0]
       // Near the narrowing bow the ray may meet the longitudinal
       // side first. Check both end faces from nearer the passage.
       assert(end)
       near(cast(plate,hand*(1.01+3.5*(i+.17)/100),s,y,0,dir,0,2)[0].point.z,dir>0?a:C)
     }
     sides++
   }
   for(let x=.15;x<8.5;x+=.125)assert(!clear(hand*x,-s,k))
 }
}
// Compare the fitted envelope against the reported tank capacity.
// Allow for the nominal tunnel profile, excluding lining and stiffeners.
near(envelope,123.83,.2)
for(const hand of [-1,1]){
 for(let i=0;i<121;i++)for(let j=0;j<(i<27?29:5);j++){
   const s=7.61+i*.046,x=hand*(3.73+j*.145),room=hand>0?'Mail':'Baggage'
   assert(clear(x,-s,room),[x,s,room])
   const h=floor(x,-s,room)
   const roof=cast(plate,x,s,h+.015,0,0,-1,.16)[0]
   const deck=cast(shell,x,s,h+.015,0,0,-1,.16)
   near(roof.point.y,base)
   assert(deck.some(o=>Math.abs(o.point.y-h)<.00003))
   assert(deck.some(o=>Math.abs(o.point.y-h+.070)<.00003))
   clearance=Math.min(clearance,h-.07-roof.point.y)
   aisle++
 }
 for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const pos={x:hand*1.63,y:-20.91,level:k}
   for(const s of [a+.54,20.91]){
     const dy=-s-pos.y,count=Math.ceil(Math.abs(dy)*hz/travelSpeed(speed))
     for(let i=0;i<count;i++){
       assert(!walk(pos,1,0,dy<0?Math.PI:0,Math.abs(dy)/count/travelSpeed(speed),speed))
       assert(pos.level===k&&clear(pos.x,pos.y,k)&&-pos.y>=a+.53)
       const obstructions=cast(all,pos.x,-pos.y,z+.06,0,0,1,1.82)
       assert(!obstructions.length,[pos.x,pos.y,obstructions[0]?.object.userData.name])
     }
     near(-pos.y,s)
   }
   returns++
 }
}
near(clearance,.020)
console.log('585 · tank gross m³, approaches and clearance in metres',{envelope,sides,aisle,returns,minimum,clearance})
if(!process.argv.includes('--geometry585')){
 const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
 const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
 const [mouth,lower,door,ladder]=[123,129,292,333].map(n=>atlas.links[n-1])
 near(mouth.points[0][1],old)
 near(mouth.points.at(-1)[1],axis)
 for(const end of lower.points)near(end[1],axis)
 near(ladder.points[0][1],old)
 near(ladder.points.at(-1)[1],axis)
 assert.equal(ladder.kind,'proposed')
 assert.equal(door.kind,'proposed door')
 near(door.points[0][1],u)
 const tank=atlas.spaces.find(o=>o.id==='Hold004').tank585
 assert.equal(tank.walkable,false)
 assert.deepEqual(tank.stations,[C,a])
 near(tank.levels[1],base)
 const first=graph.findIndex(([x,s,l])=>l==='U'&&s===-113&&x===0)
 assert(first>=0)
 const reached=new Set([first])
 for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
 const cargo=[[],[]]
 for(const [i,[x,s,l]] of graph.entries())if(l===k&&s>66&&s<220){
   assert(s/10>a&&reached.has(i),[x,s])
   cargo[+(x>0)].push(s)
 }
 for(const points of cargo){
   near(Math.min(...points)/10,a+.54,.051)
   assert(Math.max(...points)>=216)
 }
 console.log('585 · connected port and starboard cargo samples',cargo.map(samples=>samples.length))
}
