import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
const bytes=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const loft=[],lining=[]
scene.traverse(o=>{
 if(!o.isMesh)return
 if(o.parent?.userData.name==='Hull | station loft'){
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   loft.push(o)
 }else if(/^shell\.(chalk|deck|iron)$/.test(o.userData.name))lining.push(o)
})
function gap(p){
 const ray=new Raycaster(p,new Vector3(Math.sign(p.x),0,0),0,3)
 ray.firstHitOnly=true
 const hit=ray.intersectObjects(loft,false)[0]
 assert(hit,p.toArray())
 return hit.distance
}
function corner(id,forward,aft,r,sign,k){
 const material=new Map(),actual=[]
 const point=new Vector3()
 for(const o of lining){
   const pos=o.geometry.attributes.position
   const m=o.userData.name.slice(6)
   const boundary=[]
   for(let i=0;i<pos.count;i++){
     point.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
     const x=sign*point.x,s=point.z
     if(x<r-.08||x>r+.10||s<forward-.001||s>aft+.045)continue
     const h=point.y-floor(point.x,-s,k)
     if(h<-.10||h>.115)continue
     boundary.push({x,s,h,p:point.clone()})
     if(s>aft-.10)actual.push(gap(point))
   }
   material.set(m,boundary)
 }
 function edge(m,x,s,h){
   const vertex=material.get(m).find(v=>Math.hypot(x-v.x,s-v.s,h-v.h)<.001)
   assert(vertex,[id,m,x,s,h])
   return vertex.p
 }
 const stop=aft-.037
 const cases=[['deck',r-.032,aft,-.085],['chalk',r+.037,stop,0],
              ['iron',r-.032,stop,.015],['iron',r-.051,stop,.015]]
 for(const [m,x,s,h] of cases){
   const a=edge(m,x,forward,h),b=edge(m,x,s,h)
   for(let i=0;i<=100;i++)actual.push(gap(a.clone().lerp(b,i/100)))
 }
 // The extreme aft edge is at the end wall, above the bottom of the flooring.
 edge('chalk',r,aft+.037,0)
 const min=Math.min(...actual)
 assert(min>.2,[id,min])
 console.log('R36-'+String(id).padStart(3,'0'),'least sampled physical clearance',min.toFixed(4),'m')
}
for(const id of [8,50,127]){
 const [k,a,b,l,r]=nav.lowerRooms[id-1]
 const hand=Math.sign(l)
 assert.equal(k,id===127?'E':'i')
 assert(Math.abs(Math.max(-l,r)-(id===127?8.62:5.04))<.001)
 corner(id,a,b,Math.max(-l,r),hand,k)
}
// Check the physical passage at shoe height, between the hatch skirt and cabin lining,
// and test the original inspection line with all the doors shut.
const alley=lining.filter(o=>['shell.iron','shell.chalk'].includes(o.userData.name))
scene.traverse(o=>{if(o.isMesh&&o.userData.name==='shell.Hold6.iron')alley.push(o)})
for(const o of alley){
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
try{
 for(const hand of [-1,1]){
   for(const s of [198.64,200.01,200.77,202.09]){
     const x=hand*3.08
     const p=new Vector3(x,floor(x,-s,'i')+.06,s)
     const widths=[-1,1].map(direction=>{
       const ray=new Raycaster(p,new Vector3(hand*direction,0,0),0,.5)
       const hit=ray.intersectObjects(alley,false)[0]
       assert(hit,[hand,s,direction])
       return hit.distance
     })
     assert(Math.abs(widths[0]-(s===198.64?.280:.229))<.001&&Math.abs(widths[1]-.383)<.001,[hand,s,widths])
   }
   for(const speed of [1,3,6]){
     const p={x:hand*3.08,y:-198.20,level:'i'}
     for(const s of [202.22,198.20]){
       const delta=-s-p.y,dt=Math.abs(delta)/travelSpeed(speed),n=Math.ceil(30*dt)
       for(let i=0;i<n;i++)walk(p,1,0,delta<0?Math.PI:0,dt/n,speed)
       assert(p.level==='i'&&Math.hypot(p.x-hand*3.08,p.y+s)<.001&&clear(p.x,p.y,'i'))
     }
   }
 }
}finally{useDoorCollision(null)}
console.log('663 mm at two G coaming samples, 612 mm at six lining samples, six closed-door returns')
