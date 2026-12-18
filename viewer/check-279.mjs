// A chair position is useful only if the viewer can reach it from the
// saloon. Keep the 420 mm body and require extra room when finding paths.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Matrix4,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,q,move,clear,floor} from './walk.js'

const [front,aft]=q.passenger.dining
const tables=nav.dining25.map(([key,x,s,,w,l,chairs])=>{
 const bounds=[s+Math.min(...chairs.map(p=>p[1]))-.275,s+Math.max(...chairs.map(p=>p[1]))+.275,
               x+Math.min(...chairs.map(p=>p[0]))-.275,x+Math.max(...chairs.map(p=>p[0]))+.275]
 const row=nav.obstacles.find(([k,...box])=>k==='d'&&box.every((y,i)=>Math.abs(y-bounds[i])<.001))
 assert(row,key)
 return {key,x,s,w,l,chairs,row}
})
assert.equal(new Set(tables.map(t=>t.row)).size,113)
const register=readFileSync('docs/spaces/seating25.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
for(const {key,x,s,chairs} of tables){
 const entry=register.find(r=>r[0]===key)
 assert(entry&&Math.hypot(+entry[3]-x,+entry[4]-s)<.0001&&+entry[8]===chairs.length,key)
}
const D=nav.obstacles.filter(([k,a,b])=>k==='d'&&b>=front&&a<=aft)
const res=.025,pad=.25,cols=Math.ceil(27/res),rows=Math.ceil(35/res)
const previous=new Int32Array(cols*rows).fill(-1)
const col=x=>Math.floor((x+13.5)/res),row=s=>Math.floor((s-73)/res)
const id=(x,s)=>row(s)*cols+col(x)
const point=i=>[(i%cols+.5)*res-13.5,(Math.floor(i/cols)+.5)*res+73]
function frame([,a,b,l,r],margin,visit){
 const low=Math.max(0,row(a-margin)),hi=Math.min(rows-1,row(b+margin))
 const left=Math.max(0,col(l-margin)),right=Math.min(cols-1,col(r+margin))
 for(let i=low;i<=hi;i++)for(let j=left;j<=right;j++){
   const x=(j+.5)*res-13.5,s=(i+.5)*res+73
   if(x>l-margin&&x<r+margin&&s>a-margin&&s<b+margin)visit(i*cols+j,x,s)
 }
}
// Only the inside of the saloon, without a detour through the pantry.
// Account for upright mouldings, pilaster flutes, window frame relief,
// and the 80 mm cap overhang beyond each half-height screen.
for(const o of D){
 const [,a,b,l,r]=o
 let relief=0
 if(l<0&&r>0)relief=.0785
 else if(Math.min(Math.abs(l),Math.abs(r))>13)relief=.12
 else if(Math.abs(b-a-5.24)<.001)relief=.08
 else if(Math.abs(b-a-.26)<.001)relief=.05
 frame(o,pad+relief,i=>previous[i]=-2)
}
for(let i=0;i<previous.length;i++){
 const [x,s]=point(i)
 if(s<=front+.3||s>=aft-.3||Math.abs(x)>13.3)previous[i]=-2
}
const start=id(5,75),queue=[start]
assert.equal(previous[start],-1)
previous[start]=start
for(const i of queue)for(const n of [i-1,i+1,i-cols,i+cols])if(previous[n]===-1){
 previous[n]=i
 queue.push(n)
}
const targets=[id(-5,75),id(-4.48,106.6),id(4.48,106.6)]
for(const {key,x,s,chairs,row} of tables){
 let nearest=Infinity,target
 frame(row,pad+.125,(i,u,v)=>{
   if(previous[i]<0)return
   for(const [dx,ds] of chairs){
     const gap=Math.hypot(u-x-dx,v-s-ds)
     if(gap<nearest){nearest=gap;target=i}
   }
 })
 assert(nearest<.63,[key,nearest])
 targets.push(target)
}
const steps=new Set([start])
for(const target of targets){
 assert(previous[target]>=0,target)
 for(let i=target;!steps.has(i);i=previous[i]){
   steps.add(i)
   const [x,s]=point(i),[u,v]=point(previous[i])
   const p={x,y:-s,level:'d'}
   assert(clear(x,-s,'d'))
   move(p,u-x,s-v)
   assert(p.level==='d'&&Math.hypot(p.x-u,p.y+v)<.0001,[x,s,u,v])
   move(p,x-u,v-s)
   assert(p.level==='d'&&Math.hypot(p.x-x,p.y+s)<.0001,[x,s,u,v])
 }
}
console.log(tables.length,'groups reached on a 25 mm grid,',steps.size-1,'two-way viewer steps')

const chairs=[],fittings=[]
for(const zone of ['shell','amidships','fine-amidships']){
 const b=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const name=m.userData.name||m.parent.userData.name||m.name
   const box=new Box3().setFromObject(m,true)
   const {min,max}=box
   if(max.y<-7.95||min.y> -5.5||max.z<73||min.z>107.5)return
   if(!m.geometry.boundsTree)m.geometry.boundsTree=new MeshBVH(m.geometry)
   m.material.side=DoubleSide
   m.raycast=acceleratedRaycast
   const rec={name,box,mesh:m,geom:m.geometry,matrix:m.matrixWorld,inverse:m.matrixWorld.clone().invert()}
   if(name.startsWith('DiningSeat.'))chairs.push(rec)
   else fittings.push(rec)
 })
}
assert.equal(chairs.length,532)
assert.equal(new Set(chairs.map(c=>c.geom)).size,1)
const shape=chairs[0].geom
assert(shape.index.count/3<=310)
const ray=new Raycaster()
ray.firstHitOnly=true
ray.near=0
ray.far=1
for(const [u,h] of [[0,.83],[-.096,.73],[.096,.73]]){
 ray.set(new Vector3(-.4,h,u),new Vector3(1,0,0))
 const hit=shape.boundsTree.raycastFirst(ray.ray,DoubleSide)
 assert(hit&&hit.point.x>.16&&hit.point.x<.22)
}
let pairs=0
for(const [i,c] of chairs.entries()){
 const [,key]=c.name.split('.')
 const {row:[,a,b,l,r]}=tables.find(t=>t.key===key)
 const {min,max}=c.box
 assert(min.x>l&&max.x<r&&min.z>a&&max.z<b,c.name)
 for(const o of [...chairs.slice(0,i),...fittings]){
   // Feet intentionally enter shell.deck. The panel and fluting checks
   // include the actual cushion and crest, beyond the old seat-pan test.
   if(o.name==='shell.deck'||!c.box.intersectsBox(o.box))continue
   const xf=new Matrix4().multiplyMatrices(c.inverse,o.matrix)
   assert(!c.geom.boundsTree.intersectsGeometry(o.geom,xf),[c.name,o.name])
   pairs++
 }
}
console.log(chairs.length,'shared armchairs,',shape.index.count/3,'triangles each,',pairs,'candidate intersections excluded')
// The wall and fluted pier relief can project beyond collision boxes.
// Probe the traveller perimeter near each outboard turn and central aisle.
// Each chair was checked inside its own fully excluded group above.
const checks=fittings.filter(o=>!o.name.includes('.Dining25.')&&o.name!=='shell.deck').map(o=>o.mesh)
let samples=0
for(const i of steps){
 const [x,s]=point(i)
 if(i%cols%4&&Math.floor(i/cols)%4)continue
 const z=floor(x,-s,'d')
 for(let j=0;j<8;j++){
   const a=Math.PI*j/4
   ray.set(new Vector3(x+.21*Math.cos(a),z+1.78,s+.21*Math.sin(a)),new Vector3(0,-1,0))
   ray.far=1.43
   const hits=ray.intersectObjects(checks,false)
   assert(!hits.length,[x,s,j,hits.map(t=>t.object.userData.name)])
   samples++
 }
}
console.log(samples,'body samples along the linked table approaches')
