import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {nav,floor,clear,useDoorCollision,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const rooms=[['Port bath and WC 14','C093','C096','X437',-1],['Starboard bath and WC 15','C135','C138','X438',1]]
let legs=0,rays=0
useDoorCollision(sys.blocks)
try{
 for(const [label,id,branch,link,side] of rooms){
   const gate=atlas.links.find(g=>g.id===link)
   assert.deepEqual(gate.spaces.slice().sort(),[id,branch])
   assert.deepEqual(gate.points,[['C',26.73,side*7.915]])
   const door=sys.leaves.find(d=>d.label===label)
   const fixtures=nav.fit28.filter(r=>r[0]===label)
   assert.deepEqual(fixtures.map(r=>r[1]),['WC','Bath','Basin'])
   for(const speed of [1,3,6]){
     const p={x:side*7.915,y:-27.195,level:'C'}
     const target=dir=>sys.target({x:p.x,z:-p.y,y:door.z+1.54},{x:0,z:dir},'C')
     assert(target(-1)===door)
     sys.set(door,true)
     for(let i=0;i<28;i++){
       sys.advance(1/60)
       for(let j=0;j<=32;j++){
         const x=door.hx+door.dx*door.w*j/32,s=door.hs+door.ds*door.w*j/32
         for(const [,name,u,v,w,h] of fixtures)
           assert(Math.abs(x-u)>w/2+.04||Math.abs(s-v)>h/2+.04,label+' '+name)
       }
     }
     assert(door.ds<-.99)
     for(const dir of [1,-1]){
       for(let j=0;j<20;j++)walk(p,dir,0,0,.1/travelSpeed(speed),speed)
       assert(Math.abs(p.y+(dir===1?25.195:27.195))<.001&&clear(p.x,p.y,'C'),JSON.stringify(p))
       if(dir===1){
         sys.set(door,false);sys.advance(1)
         assert(target(1)===door)
         sys.set(door,true);sys.advance(1)
       }
       legs++
     }
     sys.set(door,false);sys.advance(1)
   }
 }
}finally{useDoorCollision(null)}
console.log(legs,'bath crossing legs at three speeds')
const file=readFileSync('dist/form/room-bridge-1.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
scene.updateMatrixWorld(true)
const meshes=[]
scene.traverse(o=>{
 if(!o.isMesh||!o.userData.name?.includes('.Closet221.'))return
 o.material.side=DoubleSide
 meshes.push(o)
})
assert.equal(meshes.length,4)
for(const [label] of rooms){
 const [,,x,s,w,h,d,axis]=nav.fit28.find(r=>r[0]===label&&r[1]==='WC')
 assert(d===-1&&!axis&&w===.76&&h===.57)
 const z=floor(x,-s,'C')
 const [,a,b,l,r]=nav.accommodation.find(r=>r[0]===label)
 assert(Math.abs(r-.05-x-.43)<.001)
 function top(u,v,start,expected){
   const ray=new Raycaster(new Vector3(x-v,z+start,s-u),new Vector3(0,-1,0),0,1)
   const hit=ray.intersectObjects(meshes,false)[0]
   assert(hit&&Math.abs(hit.point.y-z-expected)<.001,[label,u,v,expected,hit?.point.y-z])
   rays++
 }
 top(0,.075,.57,.198)
 for(const j of [-1,1]){
   top(j*.143,-.425,.56,.485)
   top(j*.143,-.352,.56,.434)
   top(j*.18,-.26,.90,.847)
 }
 for(let i=0;i<20;i++){
   const t=i*Math.PI/10
   top(.16*Math.cos(t),.075+.19*Math.sin(t),.51,.456)
 }
}
console.log(rays,'seat, bowl, lid and bracket probes')
