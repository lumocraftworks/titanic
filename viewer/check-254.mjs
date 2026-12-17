import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {clear,nav,zone,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

// Study 254, Fig. 76. A least-squares translation holding the inquiry
// length fixed diagnoses a conflict, without moving the dining room.
const pixels=[60,77.5,122.5,142.5,162.5,211,229,283,299.5,316.5,346,361.5,394.5,414.5,431.5,482.5,501,550.5,568,584,633,648.5]
const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const plate=rows.filter(([k,side,s,,,,,d,m])=>k==='D'&&side==='port'&&s>=75.65&&s<=107.55&&d>.48&&m==='shell.Lights.glass').reverse()
assert.equal(plate.length,pixels.length)
const ends=plate.map((r,i)=>+r[2]+(pixels[i]-34)*112*.3048/640)
assert(Math.abs(ends.reduce((a,b)=>a+b)/ends.length-108.743)<.001)
assert(Math.min(...ends)>107.55+.4)

const meshes=[]
for(const file of ['shell','amidships']){
 const bytes=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   if(['shell.chalk','shell.Lights.glass'].includes(m.userData.name)||m.userData.name?.startsWith('amidships.Galley.PantryDresser.')){
     m.material.side=DoubleSide
     meshes.push(m)
   }
 })
}
const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
let trips=0
for(const [side,num,u,v,s,frontPixel,aftPixel] of [[-1,73,109.33,111.78,110.56,383,314],[1,74,109.09,112.74,110.92,389,300]]){
 const estimate=x=>107.436+(429-x)/24.25
 assert(Math.abs(u-estimate(frontPixel))<.02&&Math.abs(v-estimate(aftPixel))<(num===73?.41:.03))
 const [,,name,...dims]=nav.pantryRooms.find(r=>r[1]===num)
 assert.deepEqual(dims,[u,v,s])
 const link=atlas.links.find(l=>l.name===name&&l.spaces.includes('D0'+num))
 assert.deepEqual(link.points[0],['D',s,side*10.62,'d'])
 assert(!clear(side*10.62,-s,'d'))
 const mid=(u+107.436)/2
 for(const x of [10.62,11.68,12.86]){
   assert(clear(side*x,-mid,'d'))
   assert(zone(side*x,-mid,'d').includes('pantry return'))
   assert(!clear(side*x,-u,'d')&&!clear(side*x,-v,'d'))
   // Check actual exported walls from within the clear space.
   for(const dir of [-1,1]){
     const ray=new Raycaster(new Vector3(side*x,floor(side*x,-mid,'d')+1.45,mid),new Vector3(0,0,dir),0,1.2)
     const hit=ray.intersectObjects(meshes,false)[0]
     assert(hit&&Math.abs(hit.point.z-(dir<0?107.486:u-.05))<.002,[num,x,dir,hit?.point.z])
   }
 }
 assert(!clear(side*12.86,-s,'d'))
 // Verify the shelf endpoints on the actual export, including local Y sign.
 const dresser=meshes.find(o=>o.userData.name==='amidships.Galley.PantryDresser.deck')
 const pos=dresser.geometry.attributes.position
 const high=[]
 for(let i=0;i<pos.count;i++){
   const a=new Vector3().fromBufferAttribute(pos,i).applyMatrix4(dresser.matrixWorld)
   if(a.x*side>12.4&&a.z>=u&&a.z<=v&&a.y-floor(a.x,-a.z,'d')>1.3)high.push(a.z)
 }
 assert(Math.abs(Math.min(...high)-110.64)<.001)
 assert(Math.abs(Math.max(...high)-(num===73?111.60:111.81))<.001)
 const route=[[side*9.51,109,'d'],[side*9.51,mid,'d'],[side*12.2,mid,'d']]
 for(const reverse of [false,true])for(const speed of [1,3,6]){
   const path=reverse?[...route].reverse():route.slice()
   const [x,start,level]=path.shift(),pos={x,y:-start,level}
   for(let i=0;path.length&&i<600;i++)assert(!stepRoute(pos,path,i%2?.016:.08,speed).blocked,[num,speed,reverse])
   assert(!path.length)
   trips++
 }
}
useDoorCollision(null)
// Survey both levels of the side lights from inboard of each counter.
let probes=0
for(const id of [1238,1239,1241,1245,1254,1257,1258,1261]){
 const [,,s,x,z]=rows[id-1],side=Math.sign(x)
 for(const ds of [-.09,0,.09])for(const dh of [-.09,0,.09]){
   const ray=new Raycaster(new Vector3(11.68*side,+z+dh,+s+ds),new Vector3(side,0,0),0,2.6)
   const hits=ray.intersectObjects(meshes,false)
   assert(hits.length&&hits.every(h=>h.object.userData.name==='shell.Lights.glass'),[id,ds,dh,hits.map(h=>h.object.userData.name)])
   probes++
 }
}
console.log(probes,'pantry lining and dresser sightlines')
console.log('22 saloon groups compared, 12 wall checks and',trips,'forward pantry return walks with both shop doors closed')
