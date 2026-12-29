// D Deck cargo covers. Shared checks for the closed condition.
import assert from 'node:assert/strict'
import {evidence} from './evidence.js'
import {q,zone,clear,floor,walk,travelSpeed,views,shortcuts} from './walk.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
const meshes=[],box=new Box3(new Vector3(-12,-25,-10),new Vector3(12,1,14))
for(const part of ['shell','bow','fine-bow','well','fine-well']){
 const f=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!box.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const cast=(x,s,z,X,S,Z,l)=>new Raycaster(new Vector3(x,z,s),new Vector3(X,Z,S),0,l).intersectObjects(meshes,false)
const up=(x,s,z,l)=>cast(x,s,z,0,0,1,l)
const id=o=>o.object.userData.name||o.object.name

export function check(idx,key,piece,B,R,H){
 const S=q.hatchStations[idx],A=3.048,D=(x,s)=>floor(x,-s,'U')
 const lid=o=>id(o)==='shell.'+piece+'.deck'
 const near=(x,t)=>assert(Math.abs(x-t)<.002,[x,t])
 const [label,vx,vy,yaw,pitch,k]=views[shortcuts.indexOf(key)]
 assert(k==='U'&&clear(vx,vy,k))
 assert.equal(zone(vx,vy,k),label)
 const info=evidence(label)
 for(const source of ['/n318/','DPLA'])assert(info.links.some(([url])=>url.includes(source)))
 for(const h of [1.15,1.65]){
   const head=cast(vx,-vy,D(vx,-vy)+h,Math.sin(yaw)*Math.cos(pitch),-Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),8)[0]
   assert(head&&id(head).includes(piece),[key,h,head&&id(head)])
 }
 let open=0,corners=0,lids=0,ends=0,walks=0
 // No remnant of the full-height box, through both long and short sides.
 for(const height of [.86,1.15,1.65,2.15]){
   for(let j=-9;j<=9;j++){
     const x=A*j/10,s=S+B*j/10
     assert.equal(cast(-A-.15,s,D(0,s)+height,1,0,0,2*A+.3).length,0)
     assert.equal(cast(x,S-B-.15,D(x,S)+height,0,1,0,2*B+.3).length,0)
     open+=2
   }
 }
 // Check the eight chords at each corner, with continuous deck outside.
 for(const sign of [-1,1])for(const face of [-1,1]){
   const x=sign*(A-R),s=S+face*(B-R)
   for(let i=0;i<8;i++){
     const t=(i+.5)*Math.PI/16,u=sign*Math.cos(t),v=face*Math.sin(t)
     const hit=cast(x,s,D(x,s)+.042,u,v,0,1).find(o=>id(o)==='shell.'+piece+'.iron')
     near(hit?.distance,(R-.022)*Math.cos(Math.PI/32))
     const X=x+u*(R+.001),T=s+v*(R+.001)
     near(up(X,T,D(X,T)-.025,.05).find(lid)?.point.y,D(X,T))
     corners++
   }
 }
 // Every axis in the interior must meet a closed board, with no D slab behind it.
 for(let i=0;i<37;i++)for(let j=0;j<29;j++){
   const x=(A-.04)*(2*(i+.27)/37-1),s=S+(B-.04)*(2*(j+.43)/29-1)
   if(Math.hypot(Math.max(0,Math.abs(x)-A+R),Math.max(0,Math.abs(s-S)-B+R))>R-.036)continue
   const z=D(x,s),shots=up(x,s,z-.17,H+.21),boards=shots.filter(lid)
   assert(!clear(x,-s,'U'))
   assert(!shots.some(o=>id(o)==='shell.deck'))
   assert.equal(boards.length,2)
   near(boards[0].point.y,z+H-.055)
   near(boards[1].point.y,z+H)
   lids++
 }
 // Count the transverse beams independently of the number of board banks.
 const third=(B-.022)/3
 for(const x of [-1.57,1.57])for(const shift of (idx===1?[-1.5*third,0,1.5*third]:[-third,third])){
   const s=S+shift,z=D(x,s)
   near(up(x,s,z,.7).find(o=>id(o)==='well.'+piece+'.iron')?.point.y,z+H-.235)
 }
 for(let j=-6;j<6;j++){
   const x=(j+.5)*(A-.022)/6
   const span=B-R+Math.sqrt((R-.022)**2-Math.max(0,Math.abs(x)-A+R)**2)
   const inner=idx===1?[-.11,.11]:[-third-.11,-third+.11,third-.11,third+.11]
   for(const h of [-span+.11,...inner,span-.11]){
     const s=S+h,z=D(x,s)+H
     const hit=cast(x+.0285,s+.0003,z+.04,0,0,-1,.09)[0]
     assert.equal(id(hit),'well.Detail.'+piece+'.iron')
     near(hit.point.y,z+.004)
     ends++
   }
 }
 for(const side of [-1,1])for(const speed of [1,3,6]){
   const p={x:side*3.58,y:-S+B+.35,level:'U'}
   for(const direction of [1,-1]){
     assert(!walk(p,1,0,direction===1?Math.PI:0,(2*B+.7)/travelSpeed(speed),speed))
     near(p.y,-S-direction*(B+.35))
     assert.equal(p.level,'U')
     walks++
   }
   p.y=-S
   assert(!walk(p,1,0,-side*Math.PI/2,.55,speed))
   assert(side*p.x>A+.20)
 }
 console.log(piece,{open,corners,lids,ends,walks})
}

// D promenade between the cargo mouths. Check each margin and the centre.
export function crossing(){
 const fore=q.hatchStations[1]+16.5*.1524,aft=q.hatchStations[2]-12*.1524
 assert(Math.abs(aft-fore-2.2666)<.0001)
 let walks=0,profiles=0,head=Infinity
 for(const s of [fore+.35,(fore+aft)/2,aft-.35]){
   for(let i=0;i<=130;i++){
     const x=(i-65)*.1,z=floor(x,-s,'U')
     assert(clear(x,-s,'U'))
     const below=cast(x,s,z+.034,0,0,-1,.065)[0]
     assert(below&&Math.abs(below.point.y-z)<.005)
     const above=up(x,s,z+.034,2.8)[0]
     assert(above&&above.point.y-z>2.2)
     head=Math.min(head,above.point.y-z)
     profiles++
   }
   for(const speed of [1,3,6]){
     const p={x:-6.5,y:-s,level:'U'}
     for(const side of [1,-1]){
       assert(!walk(p,1,0,side*Math.PI/2,13/travelSpeed(speed),speed))
       assert(p.level==='U'&&Math.abs(p.y+s)<.002&&Math.abs(p.x-side*6.5)<.002)
       walks++
     }
   }
 }
 console.log('D transverse promenade',{profiles,head,walks})
}
