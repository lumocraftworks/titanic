import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const doors=doorSystem(nav.leaves,[],nav.obstacles)
const six=doors.leaves.filter(d=>d.level==='N'&&d.family==='LowerLeaf'&&d.s>204)
assert.equal(six.length,6)
useDoorCollision(doors.blocks)
try{
 for(const door of six){
   const {x,s}=door,side=Math.sign(x),inner=s>209
   const lane=side*(inner?3.08:4.27),entry=side*(inner?1.32:5.265)
   for(const speed of [1,3,6]){
     const pos={x:lane,y:-s,level:'N'}
     function move(u){
       const dx=u-pos.x,time=Math.abs(dx)/travelSpeed(speed),n=Math.ceil(time*30)
       for(let i=0;i<n;i++)walk(pos,1,0,Math.sign(dx)*Math.PI/2,time/n,speed)
       assert(pos.level==='N'&&Math.hypot(pos.x-u,pos.y+s)<.001&&clear(pos.x,pos.y,'N'),[x,s,pos.x,u])
     }
     for(const u of [entry,lane]){
       assert(!clear(x,-s,'N'))
       assert.equal(doors.target({x:pos.x,y:floor(pos.x,-s,'N')+1.48,z:s},{x:Math.sign(x-pos.x),z:0},'N'),door)
       doors.set(door,true)
       doors.advance(1)
       move(u)
       doors.set(door,false)
       doors.advance(1)
     }
   }
 }
}finally{useDoorCollision(null)}
console.log('18 two-way live door checks on the aft E landing')
const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const surfaces={}
scene.traverse(o=>{
 const key=o.userData.name
 if(!o.isMesh||!['shell.chalk','shell.deck'].includes(key))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
 surfaces[key]=o
})
function face(mat,x,s,h,dx,ds,dy,expected){
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'N')+h,s),new Vector3(dx,dy,ds),0,expected+.02)
 ray.firstHitOnly=true
 const hit=ray.intersectObject(surfaces['shell.'+mat],false)[0]
 assert(hit&&Math.abs(hit.distance-expected)<.001,[mat,x,s,h,hit?.distance,expected])
}
for(const side of [-1,1]){
 const room=nav.lowerRooms[side<0?281:284]
 assert.equal(room[5],'E Deck · After compartment')
 assert.equal(room[side<0?4:3],side*.72)
 for(let i=0;i<=30;i++){
   const s=209.5+.1*i,x=side*1.32
   assert(!clear(side*.5,-s,'N'))
   // Probe the geometry right up to the ends. The walker's 210 mm
   // radius excludes the two samples within 180 mm of the end walls.
   assert.equal(clear(x,-s,'N'),i>0&&i<30)
   face('deck',x,s,.17,0,0,-1,.17)
   face('chalk',x,s,2.14,0,0,1,.28)
   for(const h of [.19,1.2,2.35])face('chalk',x,s,h,-side,0,0,.563)
 }
 for(const s of [210.44,211.98]){
   face('deck',side*1.32,s,1,-side,0,0,.542)
   face('chalk',side*.33,s-.3,1,0,1,0,.263)
 }
 face('chalk',side*1.32,209.74,1,0,-1,0,.38)
 face('chalk',side*1.32,212.34,1,0,1,0,.283)
}
console.log('Centreline reserve, adjoining floors, deckheads and closure faces checked')
