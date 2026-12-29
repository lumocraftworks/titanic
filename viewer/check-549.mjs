// No. 5 brine installation and two clearance trials, no shaft cut.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3,Group} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,clear,walk,nav} from './walk.js'
import {doorSystem} from './doors.js'
import {assets} from './sections.js'
const meshes=[],slide=new Group(),sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const gate=sys.leaves.find(d=>d.gate551==='X179')
assert(gate&&gate.level==='E'&&gate.us===0)
const bounds=new Box3(new Vector3(-5,-22,191),new Vector3(6,-6,195))
for(const part of assets){
 const file=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   const name=m.userData.name||m.parent?.userData.name||''
   if(name.includes('.SaloonSlide.'))assert(sys.bind(slide,name,m.geometry,m.material))
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const ray=(x,s,y,dx,ds,dz,r,group=meshes)=>new Raycaster(new Vector3(x,y,s),new Vector3(dx,dz,ds),0,r).intersectObjects(group,false)
const nam=r=>r.object.userData.name||r.object.name
const up=(x,s)=>ray(x,s,-21.349,0,0,1,floor(x,-s,'E')+21.349+1.82)
const x=-2.23,s=193.62,half=.35,wall=.1904,z=-18.45
const cold=meshes.filter(m=>m.userData.name?.includes('.Cold208.'))
const bank=meshes.filter(m=>m.userData.name?.includes('.Brine165.'))
const panel=new Box3()
for(const m of bank)panel.expandByObject(m,true)
assert(Math.abs(panel.min.x+1.48543)<.0001&&Math.abs(panel.max.x-4.56543)<.0001)
assert(panel.min.z>193.762&&panel.max.z<194)
const edge=x+half+wall
const gaps=[]
for(const t of [193.669,193.78,193.91])for(const h of [.01,.39,1.62,2.2]){
 const r=ray(0,t,z+h,1,0,0,10,cold)[0]
 gaps.push(r.point.x-panel.max.x)
}
assert(Math.min(...gaps)>.24&&panel.min.x-edge>.20)
const stops=nav.obstacles.find(([k,a])=>k==='AftStore'&&a===193.762)
assert(Math.abs(stops[3]-panel.min.x+.02)<.0001&&Math.abs(stops[4]-panel.max.x-.02)<.0001)
console.log('Panel edges to trial lining and cold wall',panel.min.x-edge,Math.min(...gaps))
// Full steel square must still meet both watertight roof and cargo
// deck. It misses the last channel. A nominal 800 mm trial hits it.
for(const [cx,cs,w] of [[x,s,.7],[-2.25,193.59,.8]]){
 let beam=0,trim=0
 for(let i=-20;i<=20;i++)for(let j=-20;j<=20;j++){
   const u=cx+i*w/40,t=cs+j*w/40
   const names=new Set(up(u,t).map(nam))
   assert(names.has('shell.MachineryRoom.chalk')&&names.has('shell.Hold5.deck')&&names.has('shell.Hold5.chalk'))
   assert(![...names].some(n=>n.includes('Brine165')))
   if(names.has('stern.HoldFrame204.iron'))beam++
   if(names.has('shell.iron'))trim++
 }
 assert.equal(beam,w===.8?123:0)
 assert(trim>0)
 console.log('Trial steel square',w,{beam,trim})
}
for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
 const u=x+.021*i,t=s-.04+.021*j
 assert(clear(u,-t,'ER')&&!clear(u,-t,'E'))
 // 557. The two formerly empty deck returns now cross every trial.
 const above=up(u,t).filter(o=>o.point.y> -15.81&&o.point.y<floor(u,-t,'E')+1.8)
 assert.equal(above.length,8)
 for(const material of ['deck','chalk'])assert.equal(above.filter(o=>nam(o)==='shell.Returns557.'+material).length,4)
 assert(ray(u,t,-21.14,0,0,-1,.31).length)
}

// Fasteners are part of the clearance test. Use the most forward point
// of every X179 guide irrespective of x. This is a station comparison,
// not an assertion that the casing and guide touch on the same line.
let front=Infinity,moving=Infinity
const bounds551=new Box3(new Vector3(-4.5,-10,193),new Vector3(-.6,-6.4,195))
const point=new Vector3()
for(const m of meshes){
 if(!m.userData.name?.includes('.SaloonGuide.'))continue
 const p=m.geometry.attributes.position
 for(let i=0;i<p.count;i++){
   point.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
   if(bounds551.containsPoint(point))front=Math.min(front,point.z)
 }
}
sys.sync(slide)
for(const item of slide.userData.doors)for(const {leaf,start,end} of item.ranges){
 if(leaf!==gate)continue
 for(let i=start+2;i<end;i+=3)moving=Math.min(moving,item.original[i])
}
assert(front>s+half&&front<s+half+.001)
assert(moving>s+half+.206&&moving<s+half+.207)
console.log('O station differences, guide and leaf',front-s-half,moving-s-half)
const path=[[-1.8,190],[-1.8,192.25],[-1.32,192.25],[-1.32,193.46],[1.8,193.46],[1.8,190]]
const projection=[s-half-wall,194,x-half-wall,edge]
const body=.21
function nearest(x,s,box){
 const [a,b,l,r]=box
 return Math.hypot(Math.max(0,s-b,a-s),Math.max(0,x-r,l-x))-body
}
const block=stops.slice(1)
let walks=0
for(const speed of [1,3,6])for(const reverse of [false,true]){
 const list=reverse?[...path].reverse():path
 const p={x:list[0][0],y:-list[0][1],level:'AftStore'}
 let closest=Infinity
 for(const [a,b] of list.slice(1)){
   const dx=a-p.x,dy=-b-p.y
   const steps=Math.ceil(Math.hypot(dx,dy)/.01)
   for(let j=0;j<steps;j++){
    walk(p,1,0,Math.atan2(dx,dy),Math.hypot(dx,dy)/steps/(1.4*speed),speed)
    assert(clear(p.x,p.y,p.level))
    closest=Math.min(closest,nearest(p.x,-p.y,projection),nearest(p.x,-p.y,block))
   }
   assert(Math.hypot(p.x-a,p.y+b)<.001)
 }
 assert(closest>.09);walks++
 if(!reverse&&speed===1)console.log('walk margin',closest)
}
console.log({walks})
