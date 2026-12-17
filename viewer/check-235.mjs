// Local two-anchor trial on NARA 5722336, page 2. Never promote a survey
// estimate to the live door schedule from this check.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,walk,travelSpeed,useDoorCollision,clear} from './walk.js'
import {doorSystem} from './doors.js'
const rows=nav.accommodation
const fit=(id,type)=>nav.fit28.filter(([r,k])=>r===id&&k===type)
const room=id=>rows.find(([name])=>name===id)
const groups=[
 ['C-9','C-11','C-15',469,325,212,176,374,350,108,148],
 ['C-10','C-12','C-14',474,330,216,177,384,362,103,137]
]
for(const [inner,front,aft,F,T,A,P,I,O,dy,W] of groups){
 const [,start,end]=room(inner)
 const [,a,b,l,r]=room(front)
 const [,c,stop]=room(aft)
 assert(start===a&&end===b&&c===b)
 // Preserve the historic trial against the pre-238 station.
 // Trial B uses that common station for the far side of the missing passage.
 const neighbour=room(aft==='C-15'?'C-17':'C-16')
 assert(neighbour[1]>stop)
 const oldStop=26.96
 const project=(col,last)=>start+(F-col)*(oldStop-start)/(F-last)
 const station=col=>project(col,A)
 console.log(inner,'alternate bath, aft wall and passage width',
  [project(T,P),project(A,P),oldStop-project(A,P)].map(x=>x.toFixed(3)))
 assert(project(A,P)<26.44)
 const strip=station(T)
 const span=(r-l)*dy/W
 const at=x=>station(I)+(station(O)-station(I))*Math.min(1,(Math.abs(x)-Math.min(Math.abs(l),Math.abs(r)))/span)
 const [px,ps,pw,pd]=[front==='C-11'?11.075:-11.19,22.605,.79,.51]
 const edge=at(Math.abs(px)-pw/2)
 console.log(inner,front,aft,'bath, slant ends, press station range, slant at inner press edge, old branch depth consumed',
  [strip,station(I),station(O),ps-pd/2,ps+pd/2,edge,strip-22.96].map(x=>x.toFixed(3)))
 assert(strip>22.96&&strip<24)
 assert(edge>ps-pd/2&&edge<ps+pd/2)
}
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let walks=0
useDoorCollision(doors.blocks)
try{
 for(const id of groups.flatMap(g=>g.slice(0,3))){
   const d=doors.leaves.find(d=>d.label===id)
   assert(d&&d.kind==='room'&&d.us===0)
   assert(doors.blocks(d.x,d.s,'C'))
   doors.set(d,true)
   doors.advance(1)
   for(const speed of [1,3,6])for(const dir of [-1,1]){
     const p={x:d.x,y:-d.s-.38*dir,level:'C'}
     assert(clear(p.x,p.y,p.level))
     assert(!walk(p,dir,0,0,.76/travelSpeed(speed),speed))
     assert(Math.abs(p.y+d.s-.38*dir)<.001&&p.level==='C',id)
     walks++
   }
   doors.set(d,false)
   doors.advance(1)
 }
}finally{useDoorCollision(null)}
console.log(walks,'entry and return threshold checks')
const bytes=readFileSync('dist/form/room-bridge-1.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const meshes=new Map()
scene.traverse(o=>{if(o.isMesh){o.material.side=DoubleSide;meshes.set(o.userData.name,o)}})
let probes=0
for(const id of groups.flatMap(g=>g.slice(0,3))){
 const beds=fit(id,'Bed')
 assert.equal(beds.length,2)
 assert(nav.upper29.includes(id))
 for(const [i,[,,x,s,w,h,d,axis]] of beds.entries()){
   const z=floor(x,-s,'C')
   const vec=(u,v,h)=>new Vector3(d*(axis?u:v),h,d*(axis?-v:u))
   function probe(m,u,v,H,du,dv,min,max){
     const p=new Vector3(x,z,s).add(vec(u,v,H))
     const ray=new Raycaster(p,vec(du,dv,0),0,.125)
     const target=meshes.get('room-bridge-1.Cabin.'+Math.floor(s/8)+'.'+(x>0?'S':'P')+'.'+m)
     const hit=ray.intersectObject(target,false)[0]?.distance??Infinity
     assert(hit>=min&&hit<=max,[id,i,m,u,v,H,hit])
     probes++
   }
   for(const j of [-1,1]){
     probe('deck',-.875,j*.034,.566,-1,0,.05,.066)
     probe('deck',-.875,j*.068,.566,-1,0,Infinity,Infinity)
     if(!i){
       probe('buff',j*.805,-.22,1.119,0,-1,.075,.079)
       probe('buff',j*.805,-.22,1.163,0,-1,.082,.085)
       probe('chalk',j*.157,-.38,2.16,0,-1,.076,.082)
     }
   }
 }
}
console.log(probes,'footboard, pendant and panel checks')
