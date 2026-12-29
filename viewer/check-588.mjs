// The facing ash hoppers at F are independent of the pump room door.
import {nav,clear,walk,travelSpeed,views,shortcuts} from './walk.js'
import {assets} from './sections.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const meshes=[]
const bounds=new Box3(new Vector3(-11,-22,51),new Vector3(11,-13,72))
for(const part of assets){
 const bytes=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function vertical(x,s,z,reach){
 const r=new Raycaster(new Vector3(x,z,s),new Vector3(0,Math.sign(reach),0),0,Math.abs(reach))
 return r.intersectObjects(meshes,false)
}

const hoppers=nav.aux49.filter(([k])=>k==='AshEjector')
assert.equal(hoppers.length,10)
const near=(u,v)=>assert(Math.abs(u-v)<.001,[u,v])
let motions=0,heads=0,screens=0
for(const [n,face,lane,side,code] of [[5,52.5592,51.39,1,'ASH'],[4,58.7524,59.8124,-1,'ASH588']]){
 const row=nav.boilerBanks[6-n]
 near(row[n===5?2:1],face)
 const [,x,y,yaw,pitch,level]=views[shortcuts.indexOf(code)]
 assert(level==='ER'&&clear(x,y,level))
 near(lane,-y)
 // The camera can see the actual hopper above the firing floor.
 const look=new Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
 const seen=new Raycaster(new Vector3(x,-21.35+1.55,lane),look,0,3).intersectObjects(meshes,false)[0]
 assert(seen?.object.userData.name.includes('AshEjector'),[code,seen?.object.userData.name])
 for(const hand of [-1,1]){
   const u=7.60*hand,s=face+.075*side
   assert.equal(hoppers.filter(([,a,b])=>Math.abs(a-u)<.001&&Math.abs(b-s)<.001).length,1)
   assert(!clear(u,-s,level))
   const lip=vertical(u+.39,s,-19.95,-.60)[0]
   assert(lip?.object.userData.name.includes('.AshEjector.'))
   near(lip.point.y,-21.35+1.02)
   // The envelope includes the outboard elbow. The coal screen, return
   // and ladder must all stay clear above the supporting plate.
   const bay=new Box3(new Vector3(Math.min(hand*7.17,hand*8.86),-21.349,s+.06*side-.49),new Vector3(Math.max(hand*7.17,hand*8.86),-16.86,s+.06*side+.49))
   const hits=meshes.filter(m=>!m.userData.name?.includes('AshEjector')&&m.geometry.boundsTree.intersectsBox(bay,m.matrixWorld.clone().invert()))
   assert.deepEqual(hits.map(o=>o.userData.name),[])
   for(const a of [6.83,7.37,8.27,8.83]){
     const ray=new Raycaster(new Vector3(hand*a,-19.44,lane),new Vector3(0,0,side),0,3)
     const wall=ray.intersectObjects(meshes,false).find(h=>/\.(MachineryRoom|BunkerEnd574)\./.test(h.object.userData.name))
     near(wall?.point.z,face+side*.68)
     screens++
   }
 }
 for(let i=0;i<=170;i++){
   const u=-7.90+15.80*i/170
   assert(clear(u,-lane,level))
   for(const a of [-.21,0,.21])for(const b of [-.21,0,.21]){
     near(vertical(u+a,lane+b,-21.31,-.08)[0]?.point.y,-21.35)
     assert.equal(vertical(u+a,lane+b,-21.31,1.78).length,0,[code,u,a,b])
     heads++
   }
 }
 for(const hz of [20,30,60])for(const speed of [1,3,6]){
   const p={x:2.794,y:-lane,level}
   for(const target of [x,7.84,2.794]){
     const seconds=Math.abs(target-p.x)/travelSpeed(speed),count=Math.ceil(hz*seconds),yaw=Math.sign(target-p.x)*Math.PI/2
     for(let i=0;i<count;i++){
       walk(p,1,0,yaw,seconds/count,speed)
       assert(clear(p.x,p.y,p.level)&&p.level===level)
       motions++
     }
     near(p.x,target)
     near(-p.y,lane)
   }
 }
}
// No duplicate ash plant and no newly inferred doorway at G.
assert(!hoppers.some(([,x,s])=>s>70&&s<74))
assert(!nav.leaves.some(d=>d.level==='ER'&&d.s>70.73&&d.s<73.38&&d.family==='LowerLeaf'))
console.log({screens,heads,motions})
