import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear} from './walk.js'

const meshes=[]
for(const region of ['shell','room-bridge-3']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function ray(x,s,z,dx,ds,dy,limit){
 const r=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dy,ds),0,limit)
 r.firstHitOnly=true
 return r.intersectObjects(meshes,false)
}
for(const [id,X,S] of [['C-42',-12.15,55.25],['C-46',-12.1,58.7]]){
 assert(clear(X,-S,'C'))
 const [,a,b]=nav.accommodation.find(t=>t[0]===id)
 const [,,x,s,w,h,d,axis]=nav.fit28.find(t=>t[0]===id&&t[1]==='Bed')
 const [light]=nav.cabinLights.filter(o=>o.room===id)
 assert(d===1&&!axis&&light.hand===-1)
 const wall=b-.05,head=s+h/2
 const top=t=>ray(x,t,floor(x,-t,'C')+1.03,0,0,-1,.7)[0].point.y-floor(x,-t,'C')
 assert(top(head-.28)>.595&&top(s-h/2+.28)<.57)
 for(const [name,offset,z,depth] of [['Call121.chalk',.236,1.145,.044],['Lamp121.buff',.236,1.45,.203],['Basket121.buff',-.12,1.12,.13]]){
   const u=x+offset
   const hits=ray(u,wall-.35,floor(u,-wall,'C')+z,0,1,0,.42)
   assert(hits[0]?.object.userData.name.endsWith(name),id+' '+name)
   assert(Math.abs(hits[0].point.z-wall+depth)<.004)
   assert(hits.some(o=>o.object.userData.name==='shell.chalk'&&Math.abs(o.point.z-wall)<.003))
 }
 for(const m of meshes.filter(o=>o.userData.name?.includes('121.'))){
   const p=m.geometry.attributes.position
   let n=0
   for(let i=0;i<p.count;i++){
     const v=new Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
     if(v.z<a||v.z>b)continue
     n++
     assert(Math.abs(v.x-x)<w/2&&v.z<=wall+(m.userData.name.endsWith('Basket121.deck')?.0016:.001),[id,m.userData.name,v.x,v.z,wall])
     assert(v.y>floor(x,-s,'C')+1.006,[id,m.userData.name,v.y-floor(x,-s,'C')])
     // The sill is wider than the opening and projects into the room.
     assert(v.z>light.s+light.w+.084||v.x> -13.19+.152)
   }
   assert(n>0)
 }
 for(const dir of [-1,1])for(let i=0;i<36;i++){
   const angle=i*Math.PI/18,c=Math.cos(angle),r=.78*Math.min(light.height/2,light.width/2/Math.abs(c))
   const hits=ray(dir===1?-14:-12.46,light.s+c*r,light.z+Math.sin(angle)*r,dir,0,0,1.54)
   assert(hits.length&&hits.every(o=>o.object.userData.name==='shell.CabinReveal.pane'),id)
 }
}
console.log('Two aft headboards, six mounts, two pillow pairs of probes and 144 clear glass paths')
