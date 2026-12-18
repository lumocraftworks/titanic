import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {q,nav,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const [c,run]=q.passage.dining
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const pair=sys.leaves.filter(d=>d.study===287)
assert.equal(pair.length,2)
const near=(v,w)=>assert(Math.abs(v-w)<.001,[v,w])
const find=n=>links.find(g=>g.id==='X'+n)
let walks=0
function exercise(points){
 for(const speed of [1,3,6])for(const route of [points,[...points].reverse()]){
   const pos={x:route[0][0],y:-route[0][1],level:'m'}
   assert(clear(pos.x,pos.y,pos.level))
   for(const [x,s] of route.slice(1)){
     const dx=x-pos.x,dy=-s-pos.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
     for(let j=0,n=Math.ceil(time*35);j<n;j++)walk(pos,1,0,Math.atan2(dx,dy),time/n,speed)
     assert(pos.level==='m'&&Math.hypot(pos.x-x,pos.y+s)<.001,JSON.stringify({pos,x,s,speed}))
   }
   walks++
 }
}
const offset=run/2+1.04
useDoorCollision(sys.blocks)
try{
 for(const [i,d] of pair.entries()){
   const side=i?1:-1,other=pair[1-i]
   const link=find(158+i)
   assert.equal(d.gate287,link.id)
   assert.equal(link.kind,'bulkhead')
   assert.equal(link.name,'H bulkhead')
   assert.deepEqual(link.spaces,i?['F043','F046']:['F042','F045'])
   near(link.points[0][1],c)
   near(link.points[0][2],d.x)
   near(d.x,side*21.75*.3048)
   near(d.w,3*.3048)
   near(d.h,6.5*.3048)
   assert(d.slide>d.w&&!d.lift&&d.level==='m'&&d.ux===-side)
   assert(!clear(d.x,-c,'m'))
   for(const sign of [-1,1]){
     const eye={x:d.x,z:d.s+sign*.65,y:d.z+1.52}
     assert.equal(sys.target(eye,{x:0,z:-sign},'m'),d)
   }
   sys.set(d,true)
   sys.advance(.08)
   assert(d.shift>0&&d.shift<d.slide&&d.angle===0&&!clear(d.x,-c,'m'))
   sys.advance(1)
   assert(d.angle===0&&d.shift===d.slide&&!d.raise&&clear(d.x,-c,'m'))
   assert(!clear(other.x,-c,'m')&&!clear(d.x-d.ux*d.slide,-d.s,'m'))
   assert(!sys.set(d,false,{x:d.x,z:c,y:d.z+1.6}))
   for(const lane of [-.18,0,.18])exercise([[d.x+lane,c-offset],[d.x+lane,c+offset]])
   sys.set(d,false)
   sys.advance(1)
   assert(!clear(d.x,-c,'m'))
 }
 for(let i=0;i<4;i++){
   const crossing=find(880+i),[[deck,s,x,k]]=crossing.points
   assert(crossing.kind==='open edge'&&deck==='F'&&k==='m')
   assert(!clear(x,-(c+(i<2?-1:1)*7.62),k))
   exercise([[x-.52,s],[x+.52,s]])
 }
 for(const id of [1143,1144])assert.equal(find(id).kind,'review')
}finally{useDoorCollision()}
console.log(walks,'F Deck saloon walks, two independently operated lateral doors, four open side aisles')

// Inspect the moving castings from both compartments, including the
// offset to the aft face. The upper and lower guides must stay put.
const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
const {Group,Raycaster,Vector3}=await import('three')
const group=new Group(),fixed=[]
for(const file of ['shell','amidships']){
 const bytes=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name||o.parent.userData.name||''
   if(name.includes('.SaloonSlide.'))assert(sys.bind(group,name,o.geometry,o.material))
   if(name.includes('.SaloonGuide.'))fixed.push(o)
 })
}
assert(fixed.length&&group.children.length)
group.updateMatrixWorld(true)
function hit(x,z,h,dir){
 const ray=new Raycaster(new Vector3(x,h,z),new Vector3(0,0,dir),0,1.4)
 return ray.intersectObjects(group.children,false).length>0
}
for(const d of pair){
 sys.set(d,false)
 sys.advance(1);sys.sync(group)
 for(const dir of [-1,1])for(const u of [-.39,0,.39])for(const h of [.22,.93,1.85]){
   assert(hit(d.x+u,c-dir*.7,d.z+h,dir))
 }
 sys.set(d,true)
 sys.advance(1);sys.sync(group)
 for(const dir of [-1,1])for(const u of [-.39,0,.39])for(const h of [.22,.93,1.85]){
   assert(!hit(d.x+u,c-dir*.7,d.z+h,dir))
   assert(hit(d.x-d.ux*d.slide+u,c-dir*.7,d.z+h,dir))
 }
}
console.log('Both faces of both iron plates clear and park laterally')
