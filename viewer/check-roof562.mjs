// The forepeak tank roof ends at the actual shell, not the register inset.
import {floor,nav,clear} from './walk.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const raw=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'')
scene.updateMatrixWorld(true)
const hull=[],roof=[],all=[]
scene.traverse(m=>{
 if(!m.isMesh)return
 if(m.parent?.userData.name==='Hull | station loft')hull.push(m)
 else if(m.userData.name==='shell.PeakRoof562.deck')roof.push(m)
 else if(m.userData.name!=='shell.deck')return
 m.material.side=DoubleSide
 m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
 m.raycast=acceleratedRaycast
 all.push(m)
})
assert(roof.length&&hull.length)
const plate=all.filter(m=>!hull.includes(m))
function cast(group,x,s,z,dx,ds,dz,length){
 const ray=new Raycaster(new Vector3(x,z,s),new Vector3(dx,dz,ds),0,length)
 return ray.intersectObjects(group,false)
}
const A=-22.6292,upper=-26.2868,span=1.38
const top=(x,s)=>floor(span,-s,'Peak')+(floor(3.3,-s,'Peak')-floor(span,-s,'Peak'))*Math.max(0,Math.abs(x)-span)/(3.3-span)
const near=(a,b,t=.00002)=>assert(Math.abs(a-b)<t,[a,b])
const prev=(x,s)=>s> -28.22&&s<upper&&Math.abs(x)<span
assert.deepEqual(nav.areas.filter(r=>r[0]==='Peak'),[['Peak',nav.store628[0][0],upper,-2.5,2.5]])
let corners=0,layers=0,through=0,legacy=0
let limit=-36
for(let i=0;i<5;i++)limit=cast(hull,0,-35,top(0,limit),0,-1,0,2)[0].point.z
assert(Math.abs(limit+36.622)<.002)
for(const d of [0,.085]){
 let tip=limit
 for(let i=0;i<5;i++)tip=cast(hull,0,-35,top(0,tip)-d,0,-1,0,2)[0].point.z
 for(const hand of [-1,1])for(let j=0;j<281;j++){
   const s=tip+(j+.39)*(A-tip)/281
   let x=0
   for(let i=0;i<4;i++)x=cast(hull,0,s,top(x,s)-d,hand,0,0,5)[0].distance
   assert(x>.0005)
   const height=top(x,s)-d
   for(const step of [-.00025,.00025]){
     const hits=cast(roof,hand*(x+step),s,height+.015,0,0,-1,.03)
     if(step<0){
       assert.equal(hits.length,1,[s,hand,x,d])
       near(hits[0].point.y,height)
       assert(hits[0].face.normal.y*(d?-1:1)>.99)
     }else assert(!hits.length,[s,hand,x,d])
     corners++
   }
   for(let k=0;k<13;k++){
     const u=x*hand*(k+.34)/13,z=top(u,s)-d
     const hits=cast(plate,u,s,z+.016,0,0,-1,.032)
     assert.equal(hits.length,1,[u,s,z,hits.length])
     near(hits[0].point.y,z)
     assert.equal(roof.includes(hits[0].object),!prev(u,s))
     if(prev(u,s))legacy++
     else if(s>=upper-.037||s<nav.store628[0][0]||Math.abs(u)>x-.42)assert(!clear(u,-s,'Peak'))
     layers++
   }
 }
}
for(let j=0;j<250;j++){
 const s=-36.4+(j+.31)*(A+36.4)/250
 const hit=cast(all,.016,s,top(0,s)-.10,0,0,-1,16)[0]
 assert(hit&&hull.includes(hit.object),[s,hit?.object.userData.name])
 through++
}
for(let i=-30;i<=30;i++){
 const x=(i+.13)/10
 const hit=cast(roof,x,A-.12,top(x,A)-.04,0,1,0,.25)
 assert.equal(hit.length,1)
 near(hit[0].point.z,A)
 assert(hit[0].face.normal.z>.99)
}
console.log('Peak roof to stem and A',{limit,corners,layers,legacy,through})
