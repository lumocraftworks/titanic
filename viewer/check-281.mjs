import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,floor,clear,walk,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const [s,foot,head,width]=q.bathStair
const index=nav.stairs.findIndex(([label])=>label==='Baths')
const upper=nav.stairs.findIndex(([label])=>label==='Baths upper')
const port=head-width/2,tail=q.grandCurves.lower.foot,back=s+width/2
const cross=q.passage.doors.find(([k])=>k==='e')[1]
// Check the actual guard radius on all seven gallery levels. Some
// corners also contain standards, so use the straight runs to prove
// that the same visitor is able to pass just outside the exclusion.
let arcSamples=0,returns=0
for(const [level,a,,,w,arc] of nav.wells){
 if(!arc)continue
 for(const side of [-1,1]){
   for(let i=1;i<arc.length;i++){
     const [u,t]=arc[i-1],[x,v]=arc[i]
     const angle=Math.atan2(t-v,x-u),r=.255
     assert(!clear(side*((u+x)/2+r*Math.sin(angle)),-(t+v)/2-r*Math.cos(angle),level),[level,a,i,side])
     arcSamples++
   }
   const t=arc.at(-1)[1]-.62
   assert(!clear(side*(w+.255),-t,level)&&clear(side*(w+.29),-t,level))
   returns++
 }
}
assert.equal(arcSamples,336)
assert.equal(returns,14)
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
for(const id of [1117,1136]){
 const link=links[id-1],[[,t,x]]=link.points
 assert.equal(link.kind,'review')
 assert(link.spaces.includes('E054'))
 assert(nav.obstacles.some(([k,a,b,l,r])=>['E','e'].includes(k)&&t>=a&&t<=b&&x>=l&&x<=r),link.id)
}
for(const id of [858,859]){
 const link=links[id-1],[[,t]]=link.points
 assert(['door','open edge'].includes(link.kind)&&Math.abs(t-cross)<.001,link.id)
}
assert.equal(links[1136].id,'X1137')
assert.equal(links[1136].kind,'open edge')
assert(clear(6.18,-q.passage.liftApproach,'E'))
console.log(arcSamples,'guard normals,',returns,'straight returns and two unresolved lift approaches')

// Cast from the real tread or landing surface. Each visitor position
// has one central overhead ray plus eight around its 210 mm envelope.
const meshes=[]
const bounds=new Box3(new Vector3(-4.1,floor(foot,-s,'Bath')-.4,s-width/2-.15),
                      new Vector3(5.4,floor(3,-62,'T')+2.2,65.2))
for(const file of ['shell','bridge','fine-bridge','bridge-deck-lower','bridge-deck-main',
 'room-bridge-0','room-bridge-1','room-bridge-2','room-bridge-3','room-bridge-4']){
  const bytes=readFileSync('dist/form/'+file+'.glb')
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  scene.updateMatrixWorld(true)
  scene.traverse(o=>{
    if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
    o.material.side=DoubleSide
    o.geometry.boundsTree=new MeshBVH(o.geometry)
    o.raycast=acceleratedRaycast
    meshes.push(o)
  })
}
function cast(x,y,t,dx,dy,dz,range){
 const ray=new Raycaster(new Vector3(x,y,t),new Vector3(dx,dy,dz),0,range)
 ray.firstHitOnly=true
 return ray.intersectObjects(meshes,false)[0]
}

const n=q.bathRisers.Baths,m=q.bathRisers['Baths upper']
const sector={}
function probe(category,x,t,level){
 const h=floor(x,-t,level)
 const top=cast(x,h+.30,t,0,-1,0,.55)
 assert(top&&Math.abs(top.point.y-h)<.24,JSON.stringify({x,t,h,y:top?.point.y,mesh:top?.object.userData.name}))
 const entry=sector[category]??={min:100,probes:0}
 for(let k=0;k<=8;k++){
   const a=Math.PI*k/4,r=k===8?0:.21
   const upper=cast(x+r*Math.sin(a),top.point.y+.35,t+r*Math.cos(a),0,1,0,6)
   if(!upper){
     // Some samples now look up through the open well above E.
     assert(['upper','head','approach'].includes(category),JSON.stringify({category,x,t,k,h}))
     entry.probes++
     continue
   }
   const gap=upper.point.y-top.point.y
   if(gap<entry.min)Object.assign(entry,{min:gap,x,t,k,name:upper.object.userData.name,base:top.object.userData.name})
   entry.probes++
 }
}
for(const off of [-.28,0,.28]){
 const t=s+off
 for(let i=0;i<n;i++)for(const f of [.1,.5,.9])probe('treads',foot+(head-foot)*(i+f)/n,t,index)
 for(let i=0;i<m;i++)for(const f of [.1,.5,.9])probe('upper',port+off,back+(tail-back)*(i+f)/m,upper)
 for(let x=head-.025;x>=port-.28;x-=.05)probe('turn',x,t,'8')
 for(let u=back-.025;u>=t;u-=.05)probe('turn',port+off,u,'8')
 for(let u=tail+.025;u<=cross;u+=.05)probe('head',port+off,u,'e')
 for(let x=port-.025;x>=-3.69;x-=.05)probe('approach',x,cross+off,'e')
 for(let x=foot+.025;x<=5;x+=.05)probe('foot',x,t,'Bath')
}
for(const [area,v] of Object.entries(sector)){
 console.log(area,v.probes,'overhead rays, minimum',v.min.toFixed(3),'m')
 assert(v.min>2,JSON.stringify(v))
}

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(sys.blocks)
const leaves=sys.leaves.filter(d=>d.level==='T'&&d.family==='GrandEntry'&&d.x>0)
assert.equal(leaves.length,2)
for(const leaf of leaves)sys.set(leaf,true)
for(let i=0;i<30;i++)sys.advance(.016)
const [ux,us]=nav.gym.corner
assert.equal(ux,3.30)
assert(Math.abs(us-61.955)<.0001)
const turn=Array.from({length:5},(_,i)=>[ux-.25*Math.sin(i*Math.PI/8),us-.25*Math.cos(i*Math.PI/8)])
const course=[[8.9,58.23],[4.2,58.23],[4.2,61.705],...turn,[3.05,63.1],[2.42,64.92],[0,64.92]]
for(const route of [course,[...course].reverse()])for(const speed of [1,3,6]){
 const pos={x:route[0][0],y:-route[0][1],level:'T'}
 for(const [x,t] of route.slice(1)){
   const dx=x-pos.x,ds=t+pos.y,d=Math.hypot(dx,ds),n=Math.ceil(d/(.022*speed))
   for(let j=0;j<n;j++)walk(pos,1,0,Math.atan2(dx,-ds),d/(1.4*speed*n),speed)
   assert(Math.hypot(pos.x-x,pos.y+t)<.01&&pos.level==='T',JSON.stringify({pos,x,t,speed}))
 }
}
useDoorCollision()
let minimum={distance:100},checked=0
for(let i=2;i<=course.length-3;i++){
 const [x,t]=course[i],[u,v]=course[i+1],n=Math.ceil(Math.hypot(x-u,t-v)/.02)
 for(let j=0;j<=n;j++){
   const X=x+(u-x)*j/n,S=t+(v-t)*j/n
   assert(clear(X,-S,'T'),JSON.stringify({X,S}))
   for(const height of [.139,.951,1.68])for(let k=0;k<64;k++){
     const a=k*Math.PI/32
     const hit=cast(X,floor(X,-S,'T')+height,S,Math.cos(a),0,Math.sin(a),.42)
     if(hit&&hit.distance<minimum.distance)minimum={distance:hit.distance,X,S,height,name:hit.object.userData.name}
     checked++
   }
 }
}
console.log('Six gallery walks,',checked,'radial rays, minimum',minimum.distance.toFixed(3),'m')
assert(minimum.distance>.21&&minimum.distance<.26,JSON.stringify(minimum))
