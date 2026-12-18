// Cross-register the forward Grand. These are sensitivity tests only.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q,nav,floor,clear,useDoorCollision} from './walk.js'
import {cars218,height218,near218} from './lift218.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
const near=(x,y,max=.0001)=>assert(Math.abs(x-y)<max,[x,y,max])
const ft=.3048
const floors=['e','d','C','B','A']
const feet=[9,10.5,9,9]
const cars=cars218.filter(c=>c.dir===1)
assert.equal(cars.length,3)
for(const car of cars){
 for(const [i,k] of floors.entries()){
   if(i)near(height218(car,k)-height218(car,floors[i-1]),feet[i-1]*ft)
   const p={x:car.x,y:.71-car.s,level:k}
   assert.equal(near218(p),car)
   assert(clear(p.x,p.y,k))
 }
 near(height218(car,'A')-height218(car,'e'),37.5*ft)
}
// NARA 14b, 1160 × 1080 profile from (7680,2420).
const left=[946,836,707,587,481],right=[948,833,704,590,478]
for(const rows of [left,right]){
 const scale=37.5*ft/(rows[0]-rows.at(-1))
 const residual=feet.map((f,i)=>(rows[i]-rows[i+1])*scale-f*ft)
 assert(Math.max(...residual.map(Math.abs))<.22)
 console.log('Profile residuals E to A',residual.map(n=>+n.toFixed(3)))
}
const landings=[['d','C','2',836,701,752,760],['C','B','3',701,590,630,639],['B','A','4',590,484,521,528]]
for(const [l,h,k,lo,hi,t,u] of landings){
 const frac=(q.levels[k]-q.levels[l])/(q.levels[h]-q.levels[l])
 console.log(l,'turn ratios',...( [t,u].map(p=>(lo-p)/(lo-hi))).map(n=>n.toFixed(3)),'model',frac.toFixed(3))
}
// White Star C, approximate columns of recurrent strokes near centre on row 225.
const strokes=[256,266,279,291,303,315,326,337,348,361,371,382]
const side=[294,306,319,330,344,356,367]
for(const list of [strokes,side])for(let i=1;i<list.length;i++)
 assert(Math.abs(list[i]-list[i-1]-12)<=2)
// Compare one landing shift with a coordinated shift through B. A 2.52 m
// field and 106 mm turn slab must fit between consecutive landing tops.
const space=(u,v)=>u-v-2.52-.106
const levels=q.levels
for(const [n,r] of [[11,6],[12,7],[11,7],[12,6]]){
 const trial=k=>levels[k]+9*ft*n/(n+r)
 const single=space(levels.B+.60*9*ft,trial('C'))
 const linked=[space(trial('C'),levels['2']),space(trial('B'),trial('C')),space(levels['5'],trial('B'))]
 if(n===11&&r===6)assert(single<0)
 assert(Math.min(...linked)>0)
 console.log(n,r,'C-only and linked panel clearances mm',[single,...linked].map(v=>Math.round(v*1000)))
}

// Three estimates of the forward wall. The third uses the previous
// cabin register and exposes the incompatible local origins.
const hull=x=>(10507-x)*198.9582/(10507-2510)
const print=x=>q.liftFront+(547-x)*(57.76-q.liftFront)/(547-376)
const local=x=>27.195+(1285-(x-8120))*20.805/914
const planWall=print(681),hullWall=hull(8490)
console.log('Front wall, cross passage and casing',planWall,hullWall,local(8490),hull(8529),hull(7858))
near(planWall,hullWall,.25)
assert(hullWall-local(8490)>2)
const links=JSON.parse(readFileSync('docs/spaces/manifest.json')).links
const gate=n=>links.find(l=>l.id==='X'+n)
for(const i of [416,417,466,484])near(gate(i).points[0][1],48)
for(const i of [338,339])near(gate(i).points[0][1],65.8)
const chairX=[130,171,213,269,309,349].map(y=>(y-242)*6.1/(368-115))
const trialWall=50.05,seatS=50.62
const simulated=(x,s,k)=>k==='C'&&(
  Math.abs(s-trialWall)<.26&&Math.abs(x)<5.38||
  Math.abs(s-seatS)<.52&&chairX.some(u=>Math.abs(x-u)<.54))
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let trips=0
function verify(row){
 for(const speed of [1,3,6])for(const backward of [false,true]){
   const path=backward?[...row].reverse():row.slice()
   const [x,s,level]=path.shift(),p={x,y:-s,level}
   assert(clear(x,-s,level))
   for(let n=0;n<5000&&path.length;n++){
     const step=stepRoute(p,path,n%2?.016:.08,speed)
     assert(!step.blocked,JSON.stringify([p,path[0],speed]))
     if(typeof p.level==='number'&&['C','B'].includes(nav.stairs[p.level][1]))
       assert(Math.abs(p.x)>.38)
   }
   assert.equal(path.length,0)
   trips++
 }
}
useDoorCollision((x,s,k)=>sys.blocks(x,s,k)||simulated(x,s,k))
try{
 for(const hand of [-1,1]){
   const lane=hand*5.8,x=hand*.79,outer=hand*3.91
   for(const car of cars)verify([[lane,46.7,'C'],[lane,52.69,'C'],[car.x,52.69,'C']])
   verify([[lane,46.7,'C'],[lane,49.48,'C'],[-lane,49.48,'C'],[-lane,52.69,'C']])
   verify([[x,62.04,'d'],[x,56.68,'2'],[outer,56.68,'C'],[outer,62.04,'C'],
     [x,62.04,'C'],[x,56.68,'3'],[outer,56.68,'B'],[outer,62.04,'B'],
     [x,62.04,'B'],[x,56.68,'4'],[outer,56.68,'A']])
 }
}finally{useDoorCollision()}
console.log(trips,'directed trial approaches without geometry changes')
if(existsSync('output/paths34.json')){
 const routes=JSON.parse(readFileSync('output/paths34.json'))
 for(const k of ['C','B']){
   const i=nav.stairs.findIndex(([n,l])=>l===k&&n==='Grand forward')
   const hits=routes.flatMap((line,j)=>line.some(([x,s,l])=>l===i&&Math.abs(x)<.4)?[j]:[])
   console.log(k,'centre routes to reroute before fitting any division',hits)
 }
 console.log('Forward screen trial intersections',routes.filter(a=>a.some(p=>simulated(...p))).length)
}
const bounds=new Box3(new Vector3(-10,-9,47),new Vector3(10,2,67))
const mesh=[],walls=[]
for(const file of ['shell','bridge','fine-bridge','bridge-deck-main','bridge-deck-cabins','bridge-deck-lower','room-bridge-0','room-bridge-1','room-bridge-2','room-bridge-3','room-bridge-4','amidships','amidships-deck-cabins']){
 const data=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   const name=o.userData.name||o.parent.userData.name||''
   if(['shell.deck','shell.chalk','shell.iron'].includes(name))walls.push(o)
   mesh.push(o)
 })
}
const first=(set,x,y,s,dx,dy,ds,d)=>{
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,ds),0,d)
 ray.firstHitOnly=true
 return ray.intersectObjects(set,false)[0]
}
const deck=walls.filter(o=>o.userData.name==='shell.deck')
const chalk=walls.filter(o=>o.userData.name==='shell.chalk')
const gateMesh=walls.filter(o=>o.userData.name==='shell.iron')
const down=(set,x,s,h,d)=>first(set,x,h,s,0,-1,0,d)
for(const car of cars){
 for(const k of floors){
   const x=car.x
   const y=floor(x,-q.liftFront,k)+1.44
   const s=q.liftFront-.2
   near(first(gateMesh,x,y,s,0,0,1,.3).point.z,53.3735)
   near(first(deck,x,y,s,0,0,1,.3).point.z,53.4)
   near(first(deck,x,y,55.4,0,0,1,.3).point.z,55.6)
 }
}
const [a,run,w,len]=q.grand.forward
const mid=a+len/2
let least=Infinity
for(const [l,h,k] of landings){
 const station={d:65.15,C:65.8,B:64.6}[l]
 const x=1.15,y=floor(x,-63,l)+1.44
 const face=first(chalk,x,y,63,0,0,1,4)
 assert(face,l)
 near(face.point.z,station,.10)
 for(const sign of [-1,1])for(const u of [.59,.79,1.03]){
   const x=sign*u
   const z=floor(x,-mid,k)
   const tread=down(deck,x,mid,z+.06,.12)
   near(tread.point.y,z,.003)
   const head=first(mesh,x,tread.point.y+.32,mid,0,1,0,4)
   assert(head&&head.point.y-tread.point.y>2.1,[l,k,x])
   least=Math.min(least,head.point.y-tread.point.y)
 }
}
console.log('Axis',a,mid,'outer post',a+len+run,'minimum local turn height',least)
const cut=(x,s,h,dx,ds,set=mesh,range=18)=>{
 const y=floor(x,-s,'C')+h
 return first(set,x,y,s,dx,0,ds,range)
}
for(const sign of [-1,1]){
 near(cut(sign*2.44,51,1.49,0,-1,chalk).point.z,48.05)
 near(cut(sign*2.44,63.18,1.49,0,1,chalk).point.z,65.75)
 for(const s of [51.29,52.57,63.48]){
   const x=sign*4.53
   near(down(deck,x,s,floor(x,-s,'B')+.06,.12).point.y,floor(x,-s,'B'),.004)
 }
}
// Measure the last clear strip under the B grid. Higher angle rays
// can hit the slab edge before reaching the far side. Count only
// crossings of the full thickness under the next floor.
for(const [u,v,a,b] of [[48.05,47.95,53,59],[53.4,55.6,48.4,52],[65.75,65.85,50.5,61]]){
 const dir=Math.sign(v-u)
 for(const h of [1.15,1.65]){
   let pass=0,total=0
   for(let s=a;s<b;s+=.55)for(let x=.17;x<6.95;x+=.32){
     if(u===53.4&&x>2.99||u===48.05&&x>5.17||!clear(x,-s,'C'))continue
     const eye=floor(x,-s,'C')+h
     const pitch=(floor(x,-v,'B')-.004-eye)/Math.abs(v-s)
     const ray=new Raycaster(new Vector3(x,eye,s),new Vector3(0,pitch,dir).normalize(),0,20)
     ray.firstHitOnly=true
     const hit=ray.intersectObjects(mesh,false)[0]
     assert(hit)
     total++
     if((hit.point.z-v)*dir>.001)pass++
   }
   console.log('Wall, eye, rays past far plane and tested',u,h,pass,total)
 }
}
for(const [x,s,dir] of [[.66,53.08,1],[3.78,63,1],[2.44,50,-1]]){
 const pitch=(floor(x,-s-1,'B')-floor(x,-s,'B'))*dir
 const hits=[]
 for(const d of [.016,.028,.052]){
   const ray=new Raycaster(new Vector3(x,floor(x,-s,'B')-d,s),new Vector3(0,pitch,dir).normalize(),0,16)
   ray.firstHitOnly=true
   const hit=ray.intersectObjects(mesh,false)[0]
   hits.push(hit?+hit.point.z.toFixed(3):null)
 }
 console.log('Slots under B, 16, 28 and 52 mm',x,s,hits)
}
for(const [x,s,dir] of [[.66,53.40,1],[3.78,65.75,1],[2.44,48.05,-1]]){
 let gap=0
 for(let i=1;i<=80;i++){
   const y=floor(x,-s,'B')-i/1000
   if(first(walls,x,y,s-dir*.03,0,0,dir,.06))break
   gap=i
 }
 console.log('Top slot against nominal B floor, mm',x,s,gap)
}
