// Gratings, sloping discharge stubs and the proposed Orlop access at No. 2.
import {nav,p,clear,walk,travelSpeed,views,shortcuts} from './walk.js'
import {assets} from './sections.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const meshes=[]
const bounds=new Box3(new Vector3(-11,-25,33),new Vector3(11,-13,109))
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
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const id=t=>t?.object.userData.name||t?.object.name
const ash=h=>id(h)?.includes('.AshEjector.')
const plate=-21.35
const down=(x,s)=>vertical(x,s,plate+.18,-1)
let openings=0,bars=0,slope=0,seats=0
const list=nav.aux49.filter(([name])=>name==='AshEjector')
assert.equal(list.length,10)
for(const [,x,s] of list){
 const sign=Math.sign(x),dir=s>58&&s<59?-1:1
 assert(!clear(x,-s,'ER'))
 // There is no uncut firing plate hiding immediately under the bars.
 // Test the throat and every clear square within the fitted circle.
 const bottom=vertical(x,s,plate+.18,-3.7)
 assert.equal(id(bottom[0]),'shell.MachineryRoom.port')
 near(bottom[0].point.y,plate-.46)
 assert(bottom.some(t=>t.point.y<plate-2.5))
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   if(Math.hypot(i,j)*.076>.30)continue
   const hit=down(x+i*.076,s+j*.076)[0]
   assert(hit&&hit.point.y<plate-.025,[x,s,i,j,id(hit),hit?.point.y])
   openings++
 }
 for(const off of [-.266,-.190,-.114,-.038,.038,.114,.19,.266]){
   for(const [a,b,z] of [[off,0,.079],[0,off,.050]]){
     const hit=down(x+a,s+b)[0]
     assert(ash(hit),[x,s,a,b,id(hit)])
     near(hit.point.y,plate+z)
     bars++
   }
 }
 // Verify the firing plate still meets the seat on the four sides.
 for(const [a,b] of [[-.424,0],[.424,0],[0,.424],[0,-.424]]){
   const hit=down(x+a,s+b)[0]
   near(hit?.point.y,plate)
   assert.equal(id(hit),'shell.MachineryRoom.port')
   seats++
 }
 // Compare the two exposed sides of the inclined barrel, avoiding the
 // double flange at 0.68 m. Stop inside the existing bunker cheek.
 const line=s+dir*.39
 for(const z of [.22,.43,.95,1.10]){
   const ray=new Raycaster(new Vector3(x,plate+z,line),new Vector3(sign,0,0),0,1.40)
   const hits=ray.intersectObjects(meshes,false)
   const barrel=hits.filter(ash)
   near((barrel[0]?.distance+barrel.at(-1)?.distance)/2,.59+z*.5)
   const wall=hits.find(t=>!ash(t))
   near(wall?.distance,1.29)
   assert(barrel.at(-1).distance<wall.distance)
   assert(!clear(x+sign*(.59+z*.5),-line,'ER'))
   slope++
 }
}
const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf('ASH620')]
assert(k==='ER'&&clear(x,y,k))
const dir=new Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch))
// Keep the grate visible above the bottom controls, including in the narrow viewer.
const first=new Raycaster(new Vector3(x,plate+1.55,-y),dir,0,3).intersectObjects(meshes,false)[0]
assert(ash(first),id(first))
const [,cx,cs]=list.find(([,u,v])=>u>0&&v>95)
const right=new Vector3(Math.cos(yaw),0,Math.sin(yaw))
const up=new Vector3().crossVectors(right,dir)
const half=Math.tan(61*Math.PI/360)
for(const height of [p.standing,p.seated]){
 const eye=new Vector3(x,plate+height,-y)
 const target=new Vector3(cx+.038,plate+.079,cs)
 const hit=new Raycaster(eye,target.clone().sub(eye).normalize(),0,3).intersectObjects(meshes,false)[0]
 assert(ash(hit)&&hit.point.distanceTo(target)<.004,id(hit))
 for(const a of [-.266,0,.266])for(const b of [-.266,0,.266]){
   const delta=new Vector3(cx+a,plate+.079,cs+b).sub(eye)
   const depth=delta.dot(dir)
   const u=delta.dot(right)/(depth*half*390/760),v=delta.dot(up)/(depth*half)
   assert(depth>0&&Math.abs(u)<1&&Math.abs(v)<.65,[height,a,b,u,v])
 }
}
// The H proposals are forward of the aft ladder marks by more than
// ten metres. Projecting their port offset aft hits the bilge pump.
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
for(const key of ['X231','X232']){
 const row=atlas.links.find(d=>d.id===key)
 assert.equal(row.kind,'proposed')
 for(const [,s,x] of row.points){
   near(s,95.7564);near(x,-4)
   near(vertical(x,s,plate+.01,7)[0].point.y,-15.72)
 }
}
assert(!clear(-4,-105.89,'ER'))
assert(id(vertical(-4,105.89,plate+.01,2)[0]).includes('BallastBilge'))
let trials=0
for(const x of [-7.04,7.04])for(const s of [105.77,105.89,106.07]){
 assert(clear(x,-s,'ER'))
 for(const u of [-.21,0,.21])for(const v of [-.21,0,.21]){
   const r=vertical(x+u,s+v,plate+.01,7)
   const roof=r.find(t=>id(t)==='shell.MachineryRoom.chalk')
   near(roof?.point.y,-15.72)
   trials++
 }
}
console.log('620 · ash seats and No. 2 projection',{openings,bars,seats,slope,trials})
