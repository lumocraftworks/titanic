import assert from 'node:assert/strict'
import {inspectBank} from './bank116.mjs'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'

const ids=Array.from({length:22},(_,j)=>88+j)
await inspectBank('E',ids,['bridge','amidships','after'])
await inspectBank('E',[114,115,116],['after'])
await inspectBank('i',[218,219,220,221,222,233,234,235],['after'])
const shell=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(shell.buffer.slice(shell.byteOffset,shell.byteOffset+shell.byteLength),'')
scene.updateMatrixWorld(true)
const deck=scene.children.find(o=>o.userData.name==='shell.deck')
deck.material.side=DoubleSide
deck.geometry.boundsTree=new MeshBVH(deck.geometry)
deck.raycast=acceleratedRaycast
let surface=0,returns=0
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
try{
 for(const id of ids){
   const [k,a,b,l,r,label]=nav.lowerRooms[id-1],s=(a+b)/2
   assert.equal(k,'E')
   const leaf=doors.leaves.find(d=>d.level===k&&d.label===label&&Math.hypot(d.x-r,d.s-s)<.001)
   assert(leaf,id)
   // Include the passage profile break and the changes of sheer.
   for(const t of [a+.08,s,b-.08,40,48,65,90,112].filter(t=>t>a&&t<b)){
     for(let j=0;j<9;j++){
       const x=l+.16+j*(r-l-.32)/8
       const hit=new Raycaster(new Vector3(x,floor(x,-t,k)+.06,t),new Vector3(0,-1,0),0,.10).intersectObject(deck,false)[0]
       assert(hit&&Math.abs(hit.distance-.06)<.001,[id,x,t,hit?.distance])
       surface++
     }
   }
   for(const speed of [1,3,6]){
     const lane=r< -8?-8.54:s>70.36&&s<72.92?-6.54:s>39.14&&s<41.86?-6.40:-5.78
     const p={x:lane,y:-s,level:k}
     for(const end of [r-1.15,lane]){
       const dx=end-p.x,dir=Math.sign(dx)
       const eye={x:p.x,y:floor(p.x,p.y,k)+1.5,z:s}
       assert(!clear(r,-s,k)&&doors.target(eye,{x:dir,z:0},k)===leaf,id)
       doors.set(leaf,true)
       doors.advance(1)
       const n=Math.ceil(Math.abs(dx)*30/travelSpeed(speed))
       for(let j=0;j<n;j++)walk(p,1,0,dir*Math.PI/2,Math.abs(dx)/n/travelSpeed(speed),speed)
       assert(Math.hypot(p.x-end,p.y+s)<.001&&p.level===k,id)
       doors.set(leaf,false)
       doors.advance(1)
       assert(!clear(r,-s,k),id)
     }
     returns++
   }
 }
}finally{useDoorCollision(null)}
console.log(surface,'deck height comparisons and',returns,'working passage round trips passed')
