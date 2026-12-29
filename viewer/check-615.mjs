import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import assert from 'node:assert/strict'
import {evidence} from './evidence.js'
import {floor,zone,clear,walk,travelSpeed,views,shortcuts} from './walk.js'
const objects=[],bounds=new Box3(new Vector3(-4,-8,0),new Vector3(4,1,12))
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
const S=9.3,A=3.048,B=1.8288,H=floor(0,-S,'W')+.762,P=(A-.033)/5,L=B-.033
const z=x=>H+.085*(1-Math.abs(x)/A)
function sight(x,s,h,u=x,v=s,y=h-6){
 const a=new Vector3(x,h,s),b=new Vector3(u,y,v).sub(a)
 const ray=new Raycaster(a,b.clone().normalize(),0,b.length()+.02)
 return ray.intersectObjects(objects,false)[0]
}
const shellOnly=process.argv.includes('--shell-only')
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b,t])
const part=hit=>hit?.object.userData.name
const step=L/18,seen=[0,0],aa=['W','U']
let beam=0,corners=0,joint=0,heads=0,walks=0,planks=0,eyes=0,cleats=0
// Read fig. 11. Eleven rows forward of the joint, 23 aft. At each
// rounded corner only the four inboard holes reach the end row.
for(const sign of [-1,1]){
 for(let i=0;i<6;i++)for(let j=-17;j<=17;j++){
   const x=sign*(4*P+P*(i+.5)/6),s=S-j*step
   const hit=sight(x,s,z(x)+.15)
   for(const k of aa)assert(!clear(x,-s,k))
   if(i+Math.abs(j)>=21){
     assert(/^shell\.Hatch3\./.test(part(hit)))
     corners++
   }else if(j===6){
     assert.equal(part(hit),'shell.Hatch3.deck')
     joint++
   }else if(j===-6){
     assert.equal(part(hit),'shell.Hatch3.iron')
     near(hit.point.y,z(x))
     beam++
   }else{
     assert.equal(part(hit),'shell.DHatch610.deck')
     near(hit.point.y,floor(x,-s,'U')+.6096,.002)
     // Check real aperture area on both sides of the centreline, not just a pinhole.
     for(const dx of [-.008,.008])for(const ds of [-.012,.012]){
       const h=sight(x+dx,s+ds,z(x)+.15)
       assert(part(h)?.includes('.DHatch610.'),[x,s,dx,ds,part(h)])
     }
     seen[+(j<6)]++
   }
 }
 for(let i=1;i<6;i++){
   const x=sign*P*(4+i/6)
   near(sight(x,S,z(x)+.15).point.y,z(x)+.049)
 }
 for(const j of [-1,1]){
   const x=sign*1.21,s=S-j*L/3
   const t=sight(x,s,z(x)-.24,x,s,z(x)-.11)
   assert.equal(part(t),'shell.Hatch3.iron')
   near(t.point.y,z(x)-.133)
 }
 for(let i=0;i<4;i++)for(const [l,r] of [[-L,L/3],[L/3,L]]){
   const x=sign*(i+.5)*P,s=S-(l+r)/2
   const hit=sight(x,s,z(x)+.15)
   assert.equal(part(hit),'shell.Hatch3.deck')
   near(hit.point.y,z(x)+.049)
   planks++
   if(!shellOnly)for(const j of [-1,1]){
     const X=x-j*(P/2-.085),t=s-j*((r-l)/2-.085)
     const eye=sight(X,t,z(X)+.09)
     assert.equal(part(eye),'well.Detail.Hatch3.deck')
     near(eye.point.y,z(X)+.055)
     assert.equal(part(sight(X+.034,t,z(X)+.09)),'well.Detail.Hatch3.iron')
     eyes++
   }
 }
 if(!shellOnly){
   for(const [end,r,count] of [[false,B,11],[true,A,19]])for(let i=0;i<count;i++){
     const u=(r-.19)*(2*i/(count-1)-1)
     const x=end?u:sign*(A+.09),s=S-(end?sign*(B+.09):u)
     assert.equal(part(sight(x,s,z(x)+.16)),'well.Detail.Hatch3.port')
     cleats++
   }
   for(const j of [-.67,-.06,.73]){
     const eye=sight(sign*(A+.048),S-j*B,H+.05)
     assert.equal(part(eye),'well.Detail.Hatch3.port')
     assert(eye.point.y>H+.01)
   }
 }
 for(const k of aa){
   for(let i=0;i<=35;i++){
     const s=S-1.75+i*.10,x=sign*3.44,h=floor(x,-s,k)
     assert(clear(x,-s,k))
     near(sight(x,s,h+.05,x,s,h-.05)?.point.y,h,.022)
     assert(!sight(x,s,h+.05,x,s,h+1.79))
     heads++
   }
   for(const speed of [1,3,6]){
     const p={x:sign*3.44,y:-S+1.75,level:k}
     for(const dir of [1,-1]){
       assert(!walk(p,1,0,dir===1?Math.PI:0,3.5/travelSpeed(speed),speed))
       assert.equal(p.level,k)
       near(p.y,-S-dir*1.75)
       walks++
     }
     p.y=-S
     assert(!walk(p,1,0,-sign*Math.PI/2,.6,speed))
     assert(sign*p.x>A+.20)
   }
 }
}
assert.deepEqual([...seen,beam,corners,joint,planks],[126,258,12,12,12,16])
// Check the seam at the Boolean cut and the short D frame below.
for(const [x,s,size] of [[1,0,A],[-1,0,A],[0,1,B],[0,-1,B]]){
 for(const drop of [.09,.12,.19]){
   const y=H-.762-drop
   const ray=new Raycaster(new Vector3(0,y,S),new Vector3(x,0,s),0,size+.10)
   const hits=ray.intersectObjects(objects,false)
   const gap=size-.033-hits[0]?.distance
   assert(part(hits[0])==='shell.Hatch3.iron'&&gap>.002&&gap<.0031)
   assert(hits.some(t=>(part(t)==='C.Well'&&Math.abs(t.distance-size+.033)<.001)
     ||(part(t)==='shell.DHatch610.chalk'&&Math.abs(t.distance-size)<.001)))
 }
}
for(const code of ['GRATE546','GRATE615']){
 const [title,x,y,yaw,pitch,k]=views[shortcuts.indexOf(code)]
 assert.equal(zone(x,y,k),title)
 assert(evidence(title).links.some(([url])=>url.includes('Hatches.pdf')))
 if(code!=='GRATE615')continue
 assert(k==='W'&&clear(x,y,k))
 for(const h of [1.15,1.65]){
   const eye=floor(x,y,k)+h
   const t=sight(x,-y,eye,x+6*Math.cos(pitch)*Math.sin(yaw),
                 -y-6*Math.cos(pitch)*Math.cos(yaw),eye+6*Math.sin(pitch))
   assert.equal(part(t),'shell.DHatch610.deck')
 }
}
const pieces=objects.filter(o=>/^\w+\.(Detail\.)?Hatch3\./.test(o.userData.name))
const triangles=pieces.reduce((n,o)=>n+o.geometry.index.count/3,0)
assert(triangles<=(shellOnly?2000:7100))
console.log('No. 3 grating',{seen,beam,joint,corners,planks,eyes,cleats,heads,walks,triangles})
