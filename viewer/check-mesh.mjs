import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Ray,Vector3} from 'three'
import {readFileSync} from 'node:fs'
import {doorSystem} from './doors.js'
import {Group} from 'three'
import {eye488} from './headroom488.js'
import {nav,floor} from './walk.js'
import {assets} from './sections.js'
// Vertical rays can only hit triangles overlapping their horizontal metre cell.
const grid=new Map()
function index(o){
 const {position}=o.geometry.attributes,ids=o.geometry.index
 const vertices=Array.from({length:position.count},(_,i)=>
   new Vector3().fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld))
 for(let i=0;i<(ids?.count??position.count);i+=3){
   const a=vertices[ids?ids.getX(i):i],b=vertices[ids?ids.getX(i+1):i+1],c=vertices[ids?ids.getX(i+2):i+2]
   const left=Math.floor(Math.min(a.x,b.x,c.x)),right=Math.floor(Math.max(a.x,b.x,c.x))
   const fore=Math.floor(Math.min(a.z,b.z,c.z)),aft=Math.floor(Math.max(a.z,b.z,c.z))
   for(let x=left;x<=right;x++)for(let z=fore;z<=aft;z++){
     const key=x*1024+z
     if(!grid.has(key))grid.set(key,[])
     grid.get(key).push(a,b,c,o.name)
   }
 }
}
// Survey passable thresholds with leaves fully open. check-29 tests closed stops.
const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms])
for(const d of doors.leaves)if(['leisure','public'].includes(d.kind)||d.kind==='lamp'||d.kind==='room'||d.kind==='suite'||(d.kind==='gym'||d.kind==='officer')){
 doors.set(d,true)
}
doors.advance(1)
for(const n of assets){
 const file=readFileSync('dist/form/'+n+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength),'')
 scene.updateMatrixWorld(true)
 const group=new Group()
 scene.traverse(o=>{
   if(o.isMesh&&(!/[.](SaloonSlide|Gallery55|Screen55|Glazed55|Panel55|RoomLeaf|ParlourLeaf|SuiteLeaf|LobbyLeaf|GymEntry|GymService|OfficersDoor|LampRoom|LeisureLeaf|ThirdRear|ThirdFront|ThirdSide|AfterAccess|PipeGate|Reserve521|MailLeaf530|BunkerLeaf|CoalSlide593|PlantGate|TandemLeaf331|InnerLeaf326|BathLeaf316|BathLeaf363|HouseLeaf|ForwardLeaf|CrewLeaf|EndLeaf|WatchLeaf|PantryLeaf|ServiceLeaf|MidLeaf|B\.FrontDoor|MessLeaf|LowerLeaf|A\.Door|GrandSide|GrandLobby|GrandService|GrandEntry|QuarterLeaf)[.]/.test(o.userData.name)||!doors.bind(group,o.userData.name,o.geometry,o.material)))index(o)
 })
 doors.sync(group)
 for(const o of group.children)index(o)
}
const ray=new Ray(new Vector3(),new Vector3(0,-1,0)),point=new Vector3()
const seen=new Set(),faults=new Map()
// Eight perimeter samples around a 420 mm wide walking envelope. Use the
// centre floor even beside an opening or step. This tests torso to shoulder.
export function envelope(x,s,h,level){
 for(let k=0;k<8;k++){
   const X=x+.21*Math.cos(k*Math.PI/4),S=s+.21*Math.sin(k*Math.PI/4)
   // Each low slide lowers the torso as well as the camera.
   const shoulder=(level==='AftStore'||level==='ER')?eye488({x,y:-s,level},1.65):1.65
   ray.origin.set(X,h+shoulder,S)
   const cell=grid.get(Math.floor(X)*1024+Math.floor(S))??[]
   for(let i=0;i<cell.length;i+=4){
     if(!ray.intersectTriangle(cell[i],cell[i+1],cell[i+2],false,point)||point.y<h+.65)continue
     const id=level+' body '+cell[i+3]
     if(!faults.has(id))faults.set(id,[x.toFixed(2),s.toFixed(2),X.toFixed(2),S.toFixed(2),point.y-h])
   }
 }
}
export function check(pos,height){
 const {x,y,level}=pos
 const key=[level,height===undefined?null:Math.round(height*32),Math.round(x*16),Math.round(y*16)].join('/')
 if(seen.has(key))return
 seen.add(key)
 const h=height??floor(x,y,level)
 envelope(x,-y,h,level)
 // Retain the floor-step tolerances. At the low F opening cast
 // from the lowered crown, with the same 170 mm above the eyes.
 const drop=1.65-eye488(pos,1.65)
 ray.origin.set(x,h+1.82-drop,-y)
 let hit
 const cell=grid.get(Math.floor(x)*1024+Math.floor(-y))??[]
 for(let i=0;i<cell.length;i+=4){
   if(!ray.intersectTriangle(cell[i],cell[i+1],cell[i+2],false,point))continue
   const distance=ray.origin.y-point.y+drop
   if(distance<=2.13&&(!hit||distance<hit.distance))hit={distance,name:cell[i+3]}
 }
 if(!hit||hit.distance<1.55){
   const id=level+' '+(hit?.name??'missing support')
   if(!faults.has(id))faults.set(id,[x.toFixed(2),(-y).toFixed(2),hit?.distance])
 }
}
export function results(){
 console.log(seen.size,'sampled floor and headroom probes and',seen.size*8,'body probes')
 if(faults.size)throw Error(JSON.stringify([...faults]))
}
