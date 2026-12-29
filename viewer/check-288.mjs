// Full depth includes the room furnishings. Check the quarter and diagonal
// directions near the aperture rim as well as the original centre ray.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {glaze219} from './glass219.js'
import {clear,floor,nav,p,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const rows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const near=(a,b,t=.001)=>Math.abs(a-b)<t
const divider=151.60
const project=x=>154.69+(1853-x)/24.25
assert(near(divider,project(1928),.01))
for(const [num,gate,start,end] of [[81,'X1494',146.25,divider],[43,'X819',divider,154.69]]){
 const room=atlas.spaces.find(r=>r.id==='D0'+num)
 assert.deepEqual(room.box,num===81?[start,150.14,8.16,12.91]:[start,end,9.70,12.91])
 if(num===81)assert.deepEqual(room.returnBox,[150.14,end,10.92,12.91])
 assert.deepEqual(room.access,[gate])
 const [,,a,b]=nav.service48.find(([n])=>n===num)
 assert(a===start&&b===end)
 const bed=nav.obstacles.find(([k,u,v,l,r])=>k==='d'&&near(l,10.72)&&near(r,12.76)&&near(u+v,a+b))
 assert(bed)
}
const margin=(id,s)=>Math.abs(+rows[id-1][2]-s)-.045-1.14*.383*rows[id-1][7]
assert(margin(1613,150.55)<0&&margin(1613,divider)>.81&&margin(1628,divider)>.51)
// Do not infer another subdivision without the passage in the drawing.
// The unadjusted forward line would cut the neighbouring retaining lip.
assert(margin(1594,project(1994))<-.05&&margin(1594,149)>.06)
// 613. Compare the previous projections to the refitted entrance. The D
// projection crosses the C-93 berth. The C one meets the surgery doorway.
const court=x=>156.30+(4204-x)*138.18/5566
const surgery=atlas.links.find(l=>l.id==='X573')
assert(surgery.spaces.includes('C379')&&surgery.points[0][1]>court(4290))
const c93=atlas.spaces.find(s=>s.id==='C258')
assert.equal(c93.name,'C-93')
assert(project(1992)>c93.box[0]&&project(1921)<c93.box[1])
assert(nav.obstacles.some(([k,a,b,l,r])=>k==='C'&&a>project(1992)&&b<project(1921)&&l<9.2&&r>9.2))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
for(const d of sys.leaves)if(['PantryLeaf','ServiceLeaf'].includes(d.family))sys.set(d,true)
sys.advance(1)
const trips=[
 [[-9.51,123.55],[-11.68,123.55],[-11.68,123.1]],
 [[9.51,123.05],[11.68,123.05],[11.68,123.1]],
 [[-5.90,126.11],[-10.85,126.11],[-10.85,126.75]],
 [[-9.17,140.40],[-11.68,140.40],[-11.68,142.30]],
 [[7.34,148.24],[9.50,148.24],[9.50,149.72],[11.70,149.72],[11.70,150.55]],
 [[7.34,150.84],[10.31,150.84],[10.31,153.145]]
]
for(const pts of trips)for(const rev of [false,true])for(const speed of [1,3,6]){
 const path=pts.map(([x,s])=>[x,s,'d'])
 if(rev)path.reverse()
 const [x,s,level]=path.shift(),pos={x,y:-s,level}
 for(let i=0;path.length&&i<2000;i++)assert(!stepRoute(pos,path,i%2?.016:.08,speed).blocked,[pts,speed,rev,pos.x,pos.y])
 assert(!path.length)
}
// Release the shared collision hook before loading meshes asynchronously.
useDoorCollision(null)
console.log('Two retained ward links, neighbouring divider trial and 36 directed service walks')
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
   if(min.y>-5||max.y< -7||max.z<107||min.z>154.68||max.x<8&&min.x> -8)return
   glaze219(m)
   m.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g)
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const name=t=>t.object.userData.name||t.object.parent.userData.name
const glass='shell.Lights.glass'
const cast=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(meshes,false)
const through=hits=>hits.length&&hits.every(t=>name(t)===glass&&t.object.material.transparent)
const points=[]
for(const u of [-.6,0,.6])for(const v of [-.6,0,.6])points.push([u,v])
for(let j=0;j<32;j++)points.push([.88*Math.cos(j*Math.PI/16),.88*Math.sin(j*Math.PI/16)])
let ports=0,held=0
for(const [i,r] of rows.entries()){
 const [deck,,S,X,Z,,,D,mesh]=r
 if(deck!=='D'||mesh!==glass||+S<107||+S>154.68)continue
 const id=i+1,s=+S,x=+X,z=+Z,hand=Math.sign(x)
 // Study 245 reduces one sleeve next to the bakehouse return.
 const radius=id===1543?.174:.383*D
 for(const [u,v] of points){
   const point=a=>new Vector3(a,z+v*radius,s+u*radius)
   const a=point(hand*11.70),b=point(x+hand*.15)
   for(const hits of [cast(a,b),cast(b,a)]){
     if(s===107.55)assert(hits.some(t=>name(t)==='Hull | station loft'),[id,u,v])
     else assert(through(hits),[id,u,v,hits.map(name)])
   }
 }
 if(s===107.55)held++
 else ports++
}
assert(held===4&&ports===81)
console.log(2*points.length*(held+ports),'two-way sightlines across',ports,'clear apertures and',held,'steel-backed holds')
// Aim through the middle of the actual sleeve, including the upper tier.
let views=0
useDoorCollision(sys.blocks)
for(const id of [1349,1354,1355,1356,1397,1510,1512,1526,1528,1613]){
 const [,,S,X,Z,,,D]=rows[id-1],s=+S,x=+X,z=+Z,hand=Math.sign(x)
 const inside=id===1613?12.865:s===123.1?13.290:13.255
 const u=id===1613?11.70:id===1397?-10.85:hand*11.68
 assert(clear(u,-s,'d'),id)
 for(const height of (+D===.52||id===1613?[p.seated,p.standing]:[p.standing])){
   const eye=new Vector3(u,floor(u,-s,'d')+height,s)
   const mid=new Vector3((x+hand*inside)/2,z,s)
   const target=eye.clone().lerp(mid,(x+.17*hand-u)/(mid.x-u))
   const hits=cast(eye,target)
   assert(through(hits),[id,height,hits.map(name)])
   views++
 }
}
useDoorCollision(null)
console.log(views,'seated lower and standing upper and lower views')
// 613 retains the outboard run of the divider, beyond the ward return.
for(const x of [11.15,11.70,12.35]){
 const ray=s=>new Vector3(x,floor(x,-divider,'d')+1.50,s)
 for(const j of [-1,1]){
   const hit=cast(ray(divider+j*.2),ray(divider-j*.2))[0]
   assert(hit&&name(hit)==='shell.chalk'&&near(hit.point.z,divider+j*.045))
 }
}
// The six oven panels face aft. Both standoffs meet every handle.
const oven=-11.62,base=floor(oven,-138.79,'d')
for(const i of [-1,0,1])for(const h of [1.24,1.78]){
 const panel=s=>new Vector3(oven+i,base+h,s)
 const hit=cast(panel(139.4),panel(139.2))[0]
 assert(hit&&name(hit)==='after.Galley.ShopBench.port'&&near(hit.point.z,139.233))
 for(const u of [-.20,.20]){
   const point=y=>new Vector3(oven+i+u,base+y,139.241)
   const hits=cast(point(h+.15),point(h+.05))
   assert(hits.some(t=>name(t)==='after.Galley.ShopBench.buff'))
 }
}
console.log('Both divider faces, six bakery panels and twelve handle supports')
// Count the bowls and stems by probing the actual profiles above each tier.
// The base of each counter follows the deck at its own midpoint.
let dishes=0
for(const [hand,start,end,n,pitch] of [[-1,123.42,124.33,2,.32],[1,121.81,122.78,4,.18],[1,123.42,124.33,3,.18]]){
 const mid=hand<0?123.59:123.07
 const z=floor(hand*12.86,-mid,'d')
 for(const h of [.904,1.495])for(let i=0;i<n;i++){
   const s=(start+end)/2+(i-(n-1)/2)*pitch
   const point=x=>new Vector3(hand*x,z+h+.06,s)
   assert(cast(point(12.68),point(13.04)).some(t=>name(t)==='amidships.Galley.PantryDresser.chalk'),[hand,s,h])
   dishes++
 }
}
console.log(dishes,'bowl and stem profiles on the retained worktops and upper racks')
