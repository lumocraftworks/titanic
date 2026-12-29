import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import assert from 'node:assert/strict'
import {floor,clear,walk,p,travelSpeed} from './walk.js'
const objects=[],bounds=new Box3(new Vector3(-4,-16,-17),new Vector3(4,3,-10))
for(const stem of process.argv.includes('--shell-only')?['shell']:['shell','well','fine-well','bow','fine-bow']){
 const buf=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.raycast=acceleratedRaycast
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   objects.push(o)
 })
}
import {glassType219,glaze219} from './glass219.js'
const name=o=>o.object.userData.name
const S=-13.75,A=2.1336,B=1.8288,H=floor(0,-S,'W')+.762
const lenses=[-1.60,-.71,.71,1.60],s=S+1.37
const crown=x=>H+.17+.495*(1-(x/A)**2)
const ray=(x,t,z,dx,ds,dz,l)=>new Raycaster(new Vector3(x,z,t),new Vector3(dx,dz,ds),0,l).intersectObjects(objects,false)
const pane='shell.Hatch1.glass',iron='shell.Hatch1.iron'
const clearLens=objects.find(o=>o.userData.name===pane)
assert(clearLens&&glassType219(pane)==='clear')
glaze219(clearLens)
assert(clearLens.material.transparent&&!clearLens.material.depthWrite)
let panes=0,bars=0,cover=0,frames=0,roof=0
for(const u of lenses)for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){
 const x=u+i*.018+.003,t=s+j*.018+.002
 if(Math.hypot(x-u,t-s)>.142)continue
 const hits=ray(x,t,2.65,0,0,-1,16)
 assert.equal(name(hits[0]),pane)
 assert.equal(hits.filter(o=>name(o)===pane).length,1)
 assert(Math.abs(hits[0].point.y-crown(x)-.009)<.003)
 assert(hits[1].point.y< -1.76,[x,t,name(hits[1])])
 if(Math.abs(hits[1].point.y-floor(x,-t,'g')-.26)<.05)cover++
 else{assert(Math.abs(hits[1].point.y-floor(x,-t,'L')-.20)<.12);bars++}
 panes++
}
for(const u of lenses)for(let i=0;i<40;i++){
 const a=(i+.231)*Math.PI/20
 const hit=ray(u+.163*Math.cos(a),s+.163*Math.sin(a),2.65,0,0,-1,2)[0]
 assert.equal(name(hit),'shell.Hatch1.port')
 frames++
}
for(let i=-39;i<=39;i++)for(let j=-35;j<=35;j++){
 const x=i*.05+.002,t=S+j*.05+.003
 if(lenses.some(u=>Math.hypot(x-u,t-s)<.18))continue
 const cap=ray(x,t,2.65,0,0,-1,2).find(h=>name(h)===iron)
 assert(cap&&Math.abs(cap.point.y-Math.min(crown(x),H+.17+B+t-S))<.012,[x,t,cap?.point.y])
 roof++
}
assert(cover>420&&bars>50)
for(const sign of [-1,1]){
 for(const y of [12.89,14.61])assert(!clear(sign*2.90,y,'W'))
 for(const y of [11.32,12.89,14.61,16.34])assert(clear(sign*3.55,y,'W'))
 for(const speed of [1,3,6])for(const d of [-1,1]){
  const pos={x:sign*3.55,y:d>0?11.32:16.34,level:'W'}
  for(let i=0;i<181;i++)walk(pos,1,0,d>0?0:Math.PI,5.02/(181*travelSpeed(speed)),speed)
  assert(Math.abs(pos.y-(d>0?16.34:11.32))<.001,[pos,speed])
 }
}
console.log('580 · lenses, C and G contacts, bezels, steel plate',{panes,bars,cover,frames,roof})
// A standing visitor sees the pane from aft. The seated line meets steel.
for(const h of [p.seated,p.standing])for(const u of lenses){
 assert(clear(u,11.58,'W'))
 let n=0
 for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){
   const dx=i*.018+.003,ds=j*.018+.002
   const z=floor(u,11.58,'W')+h,dt=s+ds+11.58,dz=crown(u+dx)+.009-z
   const a=Math.hypot(dx,dt,dz)
   const first=ray(u,-11.58,z,dx/a,dt/a,dz/a,4)[0]
   if(first&&name(first)===pane)n++
 }
 assert(h===p.seated?n===0:n>100,[u,h,n])
}
// The straight approach at 16.42 m clipped the new apron. Replay both
// transverse approaches with the permissible lateral offset at all speeds.
for(const side of [-1,1]){
 assert(!clear(side*1.7,16.42,'W'))
 for(const dir of [-1,1])for(const speed of [1,3,6])for(const offset of [-.015,0,.015]){
   const pos={x:side*(dir===1?.5:5.25),y:16.565+offset,level:'W'}
   const dt=4.75/travelSpeed(speed),ticks=Math.ceil(30*dt)
   for(let j=0;j<ticks;j++){
     assert(clear(pos.x,pos.y,'W'))
     walk(pos,1,0,dir*side*Math.PI/2,dt/ticks,speed)
   }
   assert(Math.abs(pos.x-side*(dir===1?5.25:.5))<.001)
 }
}
