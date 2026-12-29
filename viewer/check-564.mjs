// No. 2 Orlop plate, closed cover and lower crew passage.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {clear,nav,q} from './walk.js'
const [n,k,a,b,w,H,u,v,,r]=nav.cargo37[1]
const top=q.levels.Mail,base=q.levels[k]+H,cover=base-.042
const tunnel=q.levels.Pipe+q.crew37.height,crown=tunnel+.07
const close=(x,y)=>assert(Math.abs(x-y)<.00002,[x,y])
close(top-base,.09)
close(cover-crown,1.6476)
assert.equal(n,2)
const hull=[],plate=[],shell=[],all=[]
const bounds=new Box3(new Vector3(-10,-22,a-.02),new Vector3(10,-15,b+.02))
for(const region of ['shell','bow','well','fine-bow','fine-well']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
  if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
  m.material.side=DoubleSide
  m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
  m.raycast=acceleratedRaycast
  if(m.parent?.userData.name==='Hull | station loft')hull.push(m)
  if(region==='shell'){
   shell.push(m)
   if(/^shell\.Hold2\.(deck|chalk)$/.test(m.userData.name))plate.push(m)
  }
  all.push(m)
 })
}
const cast=(group,x,s,z,dx,ds,dz,limit)=>new Raycaster(new Vector3(x,z,s),new Vector3(dx,dz,ds),0,limit).intersectObjects(group,false)
let stacks=0,through=0,side=0,edges=0,joints=0,minimum=Infinity
function stack(x,s){
 const hits=cast(plate,x,s,top+.02,0,0,-1,.17)
 assert.equal(hits.length,2,[x,s,hits.length])
 const lid=s>u&&s<v&&Math.abs(x)<r
 close(hits[0].point.y,top)
 close(hits[1].point.y,lid?cover:base)
 assert(hits[0].face.normal.y>.99&&hits[1].face.normal.y<-.99)
 assert.equal(hits[1].object.userData.name,'shell.Hold2.'+(lid?'deck':'chalk'))
 stacks++
}
for(let i=0;i<307;i++){
 const s=a+(b-a)*(i+.36)/307
 assert(clear(0,-s,'Pipe')&&!clear(0,-s,k))
 for(const hand of [-1,1]){
   const width=cast(plate,0,s,top-.04,hand,0,0,10)[0].distance
   const margin=cast(hull,0,s,base,hand,0,0,10)[0].distance-width
   minimum=Math.min(margin,minimum)
   assert(margin>.18)
   for(let j=0;j<21;j++)stack(hand*width*(j+.17)/21,s)
   for(const h of [.09,.67,1.28,1.96,2.55,3.15]){
     const hits=cast(shell,hand*.69,s,q.levels.Pipe+h,hand,0,0,.119)
     assert(hits.some(o=>Math.abs(Math.abs(o.point.x)-w-.025)<.00002))
     side++
   }
   for(const x of [.17,.693]){
     const hits=cast(shell,x*hand,s,crown+.07,0,0,-1,.21)
     close(hits[0].point.y,crown)
     close(hits[1].point.y,tunnel)
     through++
   }
 }
 for(const z of [crown+.12,crown+.47,crown+.98,crown+1.30]){
   // 633. Only the short end brackets and their vertical channels
   // should enter the last foot above the tunnel at the C end.
   for(const hit of cast(all,-1.11,s,z,1,0,0,2.22)){
     const x=hit.point.x,off=b-s,kind=hit.object.userData.name
     const d=Math.min(...[-1.5,-.5,.5,1.5].map(n=>Math.abs(x-n*29.875*.0254)))
     if(kind==='bow.Stay633.iron')assert(off<=.15241&&d<=.03801)
     else{
       assert.equal(kind,'bow.Knee633.iron',[x,s,z,kind])
       assert(off>=.15239&&off<=.30481&&d<=.00601&&Math.min(z-crown,base-z)<.381)
     }
   }
 }
}
for(let i=0;i<59;i++){
 for(const distance of [-.0005,.0005]){
   for(const x of [-r,r])stack(x+distance,u+(i+.18)*(v-u)/59)
   for(const s of [u,v])stack(-r+(i+.81)*2*r/59,s+distance)
   edges+=4
 }
 for(const [S,dir] of [[a,1],[b,-1]]){
   for(const h of [.07,.54,1.06,1.53,1.74]){
     const x=w*((i+.81)/59*2-1)
     const hits=cast(plate,x,S-.01*dir,crown+h,0,dir,0,.03)
     assert.equal(hits.length,1)
     close(hits[0].point.z,S)
     joints++
   }
 }
}
console.log('564 · fitted No. 2 Orlop and covered passage',{stacks,edges,side,through,joints,minimum})
const beams=all.filter(m=>m.userData.name==='bow.HoldFrame204.iron')
const iron=all.filter(m=>m.userData.name==='bow.Hold2.iron')
let clearBay=0,lintels=0,seats=0
for(const S of nav.frames204[1][2]){
 const cut=u-.08<S&&S<v+.08
 for(const x of [-.673,-.217,.099,.617]){
   const hits=cast(beams,x,S+.029,base-.34,0,0,1,.35)
   if(cut){assert.equal(hits.length,0);clearBay++}
   else{close(hits[0].point.y,base-.254);lintels++}
 }
}
for(const x of [-r+.04,r-.04]){
 for(let j=0;j<31;j++){
   const s=u+(j+.39)*(v-u)/31
   close(cast(iron,x,s,cover+.01,0,0,-1,.04)[0].point.y,cover)
   seats++
 }
}
for(const s of [u+.045,v-.045,...Array.from({length:6},(_,i)=>u+(v-u)*(i+1)/7)]){
 for(let j=0;j<31;j++){
   const x=(r-.085)*(2*(j+.45)/31-1)
   close(cast(iron,x,s,cover+.01,0,0,-1,.04)[0].point.y,cover)
   seats++
 }
}
console.log('564 · sides, trimmed bays and bearing seats',{clearBay,lintels,seats})
