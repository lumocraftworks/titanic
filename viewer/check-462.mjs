// Forward E Deck sanitary banks. Exercise the actual doors from the cross
// passage and keep the old blocked door proposal as a negative control.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,views,shortcuts,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),fixed=[]
const link=n=>atlas.links.find(r=>r.id==='X'+n)
const room=n=>atlas.spaces.find(r=>r.id==='E'+String(n).padStart(3,'0'))
const near=(a,b)=>assert(Math.abs(a-b)<.001,[a,b])
for(const area of ['shell','well','fine-well','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+area+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const g=o.geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(min.y> -5||max.y< -10||min.z>15||max.z<0)return
   o.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g)
   o.raycast=acceleratedRaycast
   fixed.push(o)
 })
}
function hit(x,s,h,dir,length){
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'E')+h,s),new Vector3(0,0,dir),0,length)
 ray.firstHitOnly=true
 return ray.intersectObjects(fixed,false)[0]
}
assert.equal(link(826).kind,'review')
assert.deepEqual(link(826).points,[['E',12.96,-8]])
for(const h of [.18,1.15,1.9]){
 const old=hit(-8,14.32,h,-1,2)
 near(old.point.z,12.9484)
 for(const hand of [-1,1]){
   for(const dx of [-.18,0,.18])assert(!hit(hand*4.43+dx,9.55,h,1,4.77))
   for(const u of [5.82,7.27,9.48])for(const j of [-1,1]){
     const wall=hit(hand*u,7.32+j*.1,h,-j,.2)
     near(wall.point.z,7.32+j*.037)
   }
 }
}
for(const [id,m,n,x,s] of [[1799,8,10,-4.43,12.96],[1748,9,10,4.43,12.96],
                            [1800,8,9,0,6.29],[1801,9,122,4.43,5.38]]){
 const threshold=link(id)
 assert.equal(threshold.kind,'open edge')
 assert.deepEqual(threshold.points,[['E',s,x,'E']])
 assert.deepEqual(threshold.spaces,[room(m).id,room(n).id])
 assert(clear(x,-s,'E'))
}
for(const key of ['WCPORT462','WCSTBD462']){
 const view=views[shortcuts.indexOf(key)]
 assert(view&&view[5]==='E'&&clear(view[1],view[2],'E'),key)
}
let approaches=0,returns=0
useDoorCollision(sys.blocks)
try{
 for(const [i,[number,parent,kind,count]] of [
     [123,8,'Closet',5],[124,8,'Basin',3],[7,122,'Closet',4],
     [125,9,'Closet',5],[126,9,'Basin',3]].entries()){
   const [k,a,b,l,r,label]=nav.lowerRooms[209+i],edge=link(1802+i)
   assert.deepEqual(room(number).box,[a,b,l,r])
   assert.deepEqual(edge.spaces,[room(number).id,room(parent).id])
   const [,s,x]=edge.points[0]
   const door=sys.leaves.find(v=>v.label===label&&Math.abs(v.s-s)<.001&&Math.abs(v.x-x)<.001)
   near(door.w,edge.width-.035)
   const hand=Math.sign(x)
   const rows=nav.wash163.filter(([,X,S])=>X>l&&X<r&&S>a&&S<b)
   assert.equal(rows.filter(t=>t[5]===kind).length,count)
   if(kind==='Closet'){
     const screens=rows.filter(t=>t[5]==='Screen')
     assert.equal(screens.length,count+1)
     const pitch=number===7?.770:.700
     screens.forEach((t,j)=>near(t[1]*hand,(number===7?5.045:6.340)+j*pitch))
   }
   for(const [,X,S,w,h] of rows){
     assert(X-w/2>=l+.037-1e-6&&X+w/2<=r-.037+1e-6)
     assert(S-h/2>=a+.037-.001&&S+h/2<=b-.037+.001)
   }
   for(const speed of [1,3,6])for(const hz of [20,30,60]){
     const p={x:hand*4.43,y:-14.32,level:k}
     function go(u,t){
       const dx=hand*u-p.x,dy=-t-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
       for(let j=0;j<steps;j++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
       near(p.x,hand*u);near(p.y,-t)
       assert(p.level===k&&clear(p.x,p.y,k))
     }
     function swing(open){
       assert(sys.set(door,open));sys.advance(1)
       assert.equal(clear(x,-s,k),open)
     }
     go(4.43,9.55);go(4.43,s);swing(true);go(6.07,s);swing(false)
     for(const [,X,S,,,type] of rows){
       if(type==='Screen')continue
       const side=type==='Basin'&&number===7
       const aisle=side?S:number===7?3.77:kind==='Closet'?6.78:7.94
       const u=side?7.69:Math.abs(X)
       go(6.07,aisle);go(u,aisle)
       if(type==='Closet'){go(u,number===7?4.185:6.45);go(u,aisle)}
       go(6.07,aisle)
       approaches++
     }
     go(6.07,s);swing(true);go(4.43,s);swing(false)
     go(4.43,9.55);go(4.43,14.32)
     returns++
   }
 }
}finally{useDoorCollision(null)}
assert.deepEqual([approaches,returns],[207,45])
console.log('462 · five doors, 23 fixture destinations, two stair aisles',{approaches,returns})
