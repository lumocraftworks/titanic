// Full-depth service-side audit. Study 244 intentionally stopped one metre
// behind the glass. Use the actual D room face as a second acceptance plane.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const meshes=[]
for(const zone of ['shell','amidships','after','fine-amidships','fine-after']){
 const b=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const g=m.geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox.clone().applyMatrix4(m.matrixWorld)
   if(min.y>-5||max.y< -7||max.z<107||min.z>154.68||max.x<10&&min.x> -10)return
   m.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g)
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const name=t=>t.object.userData.name||t.object.parent.userData.name
const glass='shell.Lights.glass'
const cast=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(meshes,false)
const holds=[],medical=[],furniture=[]
let ports=0
for(const [i,r] of rows.entries()){
 const [deck,,S,X,Z,,,,mesh]=r
 if(deck!=='D'||mesh!==glass||+S<107||+S>154.68)continue
 const id=i+1,s=+S,x=+X,z=+Z,hand=Math.sign(x)
 const hits=cast(new Vector3(11.70*hand,z,s),new Vector3(x+.15*hand,z,s))
 assert(hits.some(t=>name(t)===glass),id)
 ports++
 const obstacles=hits.filter(t=>name(t)!==glass)
 if(!obstacles.length)continue
 if(obstacles.some(t=>name(t)==='Hull | station loft'))holds.push(id)
 else if(obstacles.some(t=>name(t)==='shell.chalk'))medical.push(id)
 else{
   assert(obstacles.every(t=>name(t).includes('.Galley.')),[id,obstacles.map(name)])
   furniture.push(id)
 }
}
assert.equal(ports,85)
assert.deepEqual(holds,[1218,1220,1222,1228])
assert.deepEqual(medical,[1613])
assert.deepEqual(furniture,[1349,1512,1526])
console.log('Full-depth D service sector', {ports,holds,medical,furniture})
let count=0,held=0,probes=0
for(const [i,r] of rows.entries()){
 const [deck,side,S,X,Z,,,D,mesh]=r
 if(deck!=='D'||side!=='starboard'||mesh!==glass||+S<138.65||+S>154.20)continue
 const id=i+1,s=+S,x=+X,z=+Z,radius=.383*D
 const point=(a,u=0,v=0)=>new Vector3(a,z+v*radius,s+u*radius)
 if(s===150.55){
   assert(cast(point(12.70),point(13.0)).some(t=>name(t)==='shell.chalk'))
   held++
   continue
 }
 for(const u of [-.5,0,.5])for(const v of [-.5,0,.5]){
   const inside=point(12.75,u,v),outside=point(x+.18,u,v)
   for(const ray of [cast(inside,outside),cast(outside,inside)]){
     assert(ray.length&&ray.every(t=>name(t)===glass),[id,u,v,ray.map(name)])
     probes++
   }
 }
 for(let j=0;j<24;j++){
   const a=j*Math.PI/12,u=Math.cos(a),v=Math.sin(a)
   const hits=cast(point(12.77,1.06*u,1.06*v),point(12.91,1.06*u,1.06*v))
   assert(hits.some(t=>name(t)==='after.Port244.D.buff'&&Math.abs(t.point.x-12.857)<.001),[id,j])
   const backing=cast(point(12.77,1.20*u,1.20*v),point(12.91,1.20*u,1.20*v))
   assert(backing.some(t=>name(t)==='shell.chalk'&&Math.abs(t.point.x-12.865)<.001),[id,j])
   probes+=2
 }
 count++
}
assert.equal(count,12)
assert.equal(held,1)
console.log(count,'deeper D medical sleeves,',probes,'two-way aperture and rim probes, one backed ward divider')
