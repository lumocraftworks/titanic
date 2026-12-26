// Compare all 28 outer fittings to the delivered bed ends, thresholds,
// operating leaves and four different arrangements printed on White Star 004.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {BufferGeometry,Float32BufferAttribute,DoubleSide,Group,Vector3,Ray} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,clear,floor,useDoorCollision,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {hinge,beyond,measure} from './fixture-audit.mjs'
import {stepRoute} from './promenade.js'

function walkBothWays(sys,points,name){
 let walks=0
 for(const speed of [1,3,6])for(const reverse of [false,true]){
   const path=points.slice()
   if(reverse)path.reverse()
   const [x,s,level]=path.shift(),pos={x,y:-s,level}
   assert(level==='E'&&clear(x,-s,level),name)
   for(let i=0;i<500&&path.length;i++){
     sys.advance(1/35)
     const r=stepRoute(pos,path,1/35,speed,sys)
     assert(!r.blocked&&!r.to,name)
   }
   assert(!path.length&&clear(pos.x,pos.y,level),[name,speed,reverse,pos.x,pos.y])
   walks++
 }
 return walks
}

const near=(a,b,eps=.0001)=>assert(Math.abs(a-b)<eps,[a,b])
const numbers=[4,6,8,10,17,19,21]
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group()
const doors=numbers.map(n=>sys.leaves.find(d=>d.label==='E Deck · E-'+n))
const fits=nav.fit441
assert.equal(fits.length,28)
const mirrors=nav.mirrors220.filter(r=>r.owner==='bridge.E441Washstand.iron')
assert.equal(mirrors.length,5)
const fixtures=[],frames=[],jambs=[]
for(const key of ['shell','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh||!(/\.LowerLeaf\.|\.Berth(416|436)\.|\.E441/.test(name)))return
   const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,geo,o.material))return
   const v=(geo.index?geo.toNonIndexed():geo).attributes.position.array
   for(let i=0;i<v.length;i+=9){
     if(name.includes('.E441'))fixtures.push(...v.subarray(i,i+9))
     else if(name.includes('.Berth'))frames.push(...v.subarray(i,i+9))
     else if(name.includes('.FixedJamb.')&&doors.some(d=>Math.abs(v[i]-d.x)<.46&&Math.abs(v[i+2]-d.s)<.22&&Math.abs(v[i+1]-d.z-1)<1.25))
       jambs.push(...v.subarray(i,i+9))
   }
 })
}
function mesh(v){
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(v,3))
 geo.boundsTree=new MeshBVH(geo)
 return geo
}
assert.equal(jambs.length,7*48*9)
const furniture=mesh(fixtures),beds=mesh(frames),fixed=mesh(jambs)
assert(measure(furniture,beds)>.029)
assert(measure(furniture,fixed)>.085)
const counts=new Set(),feet=new Set()
for(let i=0;i<fixtures.length;i+=3){
 const [x,y,s]=fixtures.slice(i,i+3)
 const row=fits.find(([,,X,S,W,D])=>Math.abs(X-x)<W/2+.0001&&Math.abs(S-s)<D/2+.0001)
 assert(row,[x,y,s])
 counts.add(row)
 const z=y-floor(x,-s,'E')
 if(z<.03){
   near(z,-.002,.0025)
   feet.add(row)
 }
 assert(z<1.925,[row[0],row[1],z])
}
assert.equal(counts.size,28)
assert.equal(feet.size,28)
let walks=0,sweeps=0,faces=0,catches=0
useDoorCollision(sys.blocks)
try{
 for(const key of ['EBED416D','EBED428H','EBASIN441']){
   const [,x,y,,,k]=views[shortcuts.indexOf(key)]
   assert(k==='E'&&clear(x,y,k))
 }
 for(const [i,n] of numbers.entries()){
   const d=doors[i],name='E-'+n,j=[6,10,19].includes(n)?-1:1
   const at=t=>d.s+t*j
   const rows=fits.filter(row=>row[0]===name)
   const table=n===10||n===19
   assert.deepEqual(rows.map(r=>r[1]),['Wardrobe','Wardrobe','Wardrobe',table?'Dressing table':'Washstand'])
   const entryWard=[6,10,21].includes(n)
   const bed=[...nav.fit416,...nav.fit436].find(r=>r[0]===name&&r[1]===3)
   near(j*(bed[3]-d.s)-bed[5]/2,entryWard?.88:.22)
   near(bed[2]-bed[4]/2,n===4?11.252:11.523)
   near(d.x,n===4?10.813:n===8||n===17?11.035:11.10)
   for(const [r,row] of rows.entries()){
     const [,kind,x,s,w,h,facing]=row
     assert(!clear(x,-s,'E'))
     near(j*(s-d.s)-h/2,[2.055,2.315,entryWard?.11:2.31,table?2.47:2.425][r])
     assert.equal(facing,['out','out','in','door'][r])
     for(const [,,X,S,W,D] of rows.slice(r+1))assert(Math.abs(X-x)>(W+w)/2-.00001||Math.abs(S-s)>(D+h)/2-.00001)
     const [fx,fs]=[[1,0],[1,0],[-1,0],[0,-j]][r]
     const front=new Vector3(fx,0,fs),depth=fx?w:h
     const y=floor(x,-s,'E')+(r<3?.80:table?.655:1.45)
     if(r<3){
       // A probe beginning beside the panel sees the fixed face. Test each
       // grip separately from the free aisle, including the narrow returns.
       const close=new Vector3(x,y,s).addScaledVector(front,depth/2+.015)
       near(furniture.boundsTree.raycastFirst(new Ray(close,front.negate()),DoubleSide)?.distance,.050,.001)
       const X=n===4?10.85:10.995
       const S=at(r===2&&entryWard?.47:2.177)
       const gripS=at([2.264,2.366,entryWard?.39-.229*j:2.361][r])
       assert(clear(X,-S,'E'),[name,r,X,S])
       const start=new Vector3(X,floor(X,-S,'E')+.96,S)
       const target=new Vector3(x+fx*(depth/2-.002),floor(x,-s,'E')+.96,gripS)
       const dir=target.clone().sub(start).normalize()
       const ray=new Ray(start,dir)
       near(furniture.boundsTree.raycastFirst(ray,DoubleSide)?.distance,target.distanceTo(start),.001)
       assert((beds.boundsTree.raycastFirst(ray,DoubleSide)?.distance??Infinity)>target.distanceTo(start))
       catches++
     }else{
       const start=new Vector3(x,y,s).addScaledVector(front,depth/2+.10)
       const hit=furniture.boundsTree.raycastFirst(new Ray(start,front.negate()),DoubleSide)
       near(hit?.distance,table?.130:.10+depth-.058,.001)
     }
     if(kind==='Washstand')assert(mirrors.some(m=>m.normal[2]===fs&&Math.abs(m.center[2]-s)<.2&&Math.abs(m.center[0]-x)<.001))
     faces++
   }
   const v=[]
   for(const {ranges,original} of group.userData.doors)for(const r of ranges)if(r.leaf===d)
     v.push(...original.subarray(r.start,r.end))
   assert.equal(v.length,668*9)
   const panel=mesh(v)
   for(let k=0;k<=180;k++){
     assert(beyond(furniture,panel,hinge(d,k),.049),[name,k])
     sweeps++
   }
   const guide=nav.lowerPaths.find(path=>path[0][0]===6.85&&Math.abs(path[1][0]-d.x)<.001&&Math.abs(path[0][1]-d.s)<.401&&j*(path.at(-1)[1]-d.s)>1)
   assert(guide,name)
   const X=n===4?10.85:10.995
   sys.set(d,true)
   sys.advance(1)
   walks+=walkBothWays(sys,guide,name)
   walks+=walkBothWays(sys,[...guide,[X,at(1.55),'E'],[X,at(2.177),'E']],name)
   sys.set(d,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log({faces,catches,sweeps,walks,triangles:fixtures.length/9})
