import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,zone,clear,useDoorCollision,floor,views,shortcuts,walk,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
import {routes331,routes360,routes361} from './routes331.js'
import {stepRoute} from './promenade.js'
import {evidence} from './evidence.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const csv=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const print=csv('d291'),windows=csv('windows28')
const near=(a,b,epsilon=.0001)=>assert(Math.abs(a-b)<epsilon,[a,b,epsilon])
const rooms=[...nav.tandem331,...nav.rooms360,...nav.rooms361]
const doors=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doors.leaves.filter(d=>d.study===331||d.study===360||d.study===361)
const paths=[...routes331(nav),...routes360(nav),...routes361(nav)]
assert(rooms.length===36&&paths.length===36&&leaves.length===36)
const seen=new Set(),gates=new Set(),tags=new Set()
let walks=0,residual=0
useDoorCollision(doors.blocks)
for(const [i,[name,key,a,b,l,r,s,x,width,outer,hinge]] of rooms.entries()){
 const d=leaves[i],path=paths[i],k=Math.sign(x)
 assert(d.label===name&&d.level==='d'&&d.ux===hinge&&d.us===0)
 near(d.s,s);near(d.x,x);near(d.w,width);near(d.z,floor(x,-s,'d'),.004)
 const mark=print.find(row=>row[0]===name),branch=print.find(row=>row[0]==='branch-'+key)
 const fore=key==='fore'
 assert.equal(mark[1],fore?'fore-bank':outer?'tandem-outer':'tandem-inner')
 assert.equal(mark[2],fore?(k<0?'P':'S'):key[0])
 assert.equal(mark[9],fore&&!outer?'1+3':'1+2+3')
 const forward=s>b
 if(!fore)assert(Math.abs(+mark[7]- +branch[forward?4:3])<=6)
 const error=Math.abs((+mark[8]-2015)/(k<0?60.4:60.66)-x)
 assert(error<(fore?.101:.38),[name,error])
 residual=Math.max(residual,error)
 const room=atlas.spaces.find(o=>o.name===name&&o.deck==='D')
 const gate=atlas.links.find(o=>o.name===name&&o.spaces.includes(room.id))
 assert(gate.kind==='door'&&gate.face===(forward?'a':'f')&&gate.spaces.length===2)
 assert.equal(gate.spaces[0],atlas.spaces.find(o=>o.name===(fore?'Forward crossway '+(Math.abs(x)<5?'between alleys':k<0?'P4':'S4'):key.endsWith('4')?'Forward crossway '+key:'First-class side passage '+key[1]+' · '+(k<0?'port':'starboard'))).id)
 near(gate.points[0][1],s);near(gate.points[0][2],x);near(gate.width,width)
 assert(room.box[0]<a&&room.box[1]>b&&room.box[2]<=l+1e-9&&room.box[3]>=r-1e-9)
 for(const o of atlas.spaces)if(o.deck==='D'&&o.id!==room.id){
   for(const [u,v,L,R] of [o.box,o.returnBox].filter(Boolean))
     assert(u>=b||v<=a||L>=r||R<=l,[name,o.id])
 }
 seen.add(name);gates.add(gate.id);tags.add(room.id)
 const code=name.replace('-',fore?'0':'')
 assert.equal(shortcuts.filter(t=>t===code).length,1,code)
 const [title,X,Y,,,level]=views[shortcuts.indexOf(code)]
 near(X,x);near(Y,-path.at(-1)[1])
 assert(clear(X,Y,level)&&zone(X,Y,level)===title,title)
 assert(evidence(title,d).links.length)
 assert(!clear(x,-s,'d'))
 for(const sign of [-1,1]){
   const eye={x,y:d.z+1.5,z:s+sign*.36}
   assert.equal(doors.target(eye,{x:0,z:-sign},'d')?.label,name)
 }
 doors.set(d,true)
 doors.advance(1)
 assert.equal(d.ds,forward?-1:1)
 assert(clear(x,-s,'d'))
 assert(!doors.set(d,false,{x,z:s}))
 for(const speed of [1,3,6])for(const route of [path,[...path].reverse()]){
   const [[u,t,level],...steps]=route.map(row=>[...row])
   const pos={x:u,y:-t,level}
   for(let j=0;steps.length&&j<900;j++)assert(!stepRoute(pos,steps,.044,speed).blocked,JSON.stringify([name,pos,steps]))
   assert(!steps.length)
   const p={x:u,y:-t,level}
   for(const [X,S] of route.slice(1)){
     const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
     for(let m=0,n=Math.ceil(time*20);m<n;m++)walk(p,1,0,Math.atan2(dx,dy),time/n,speed)
     assert(p.level==='d'&&Math.hypot(p.x-X,p.y+S)<.001,JSON.stringify([name,p,X,S]))
   }
   walks++
 }
 doors.set(d,false)
 doors.advance(1)
}
useDoorCollision(null)
assert(seen.size===36&&tags.size===36&&gates.size===36)
for(let i=1;i<=12;i++)assert(seen.has('D-'+i))
for(let i=1674;i<=1685;i++)assert(gates.has('X'+i))
for(let i=14;i<=37;i++)assert(seen.has('D-'+i))
for(let i=1620;i<=1643;i++)assert(gates.has('X'+i))
console.log(walks,'directed walks on foot and guided ·',gates.size,'printed thresholds · largest fitted offset',residual.toFixed(3),'m')

// Independently inspect the emitted geometry. A navigable rectangle alone
// supplies neither a deck slab nor a usable view through a shell collar.
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {glaze219} from './glass219.js'
const meshes=[]
function index(o){
 glaze219(o)
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.material.side=DoubleSide
 o.raycast=acceleratedRaycast
 meshes.push(o)
}
for(const file of ['shell','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(box.max.z<16.5||box.min.z>48.2||box.min.y>-2||box.max.y< -10)return
   index(o)
 })
}
const tag=t=>t.object.userData.name||t.object.parent.userData.name
const cast=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(meshes,false)
let checks=0,minimum=Infinity,lights=0,rays=0
for(const [name,key,a,b,l,r,t,x,w,outer] of rooms){
 let valid=0
 for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){
   const u=l+.31+(r-l-.62)*i/8,s=a+.31+(b-a-.62)*j/8
   if(!clear(u,-s,'d'))continue
   const p=new Vector3(u,floor(u,-s,'d')+.12,s)
   const down=cast(p,p.clone().add(new Vector3(0,-.28,0)))[0]
   const up=cast(p,p.clone().add(new Vector3(0,4,0)))[0]
   assert(down&&Math.abs(down.distance-.12)<.007&&up&&up.distance+.12>2.0,
     JSON.stringify([name,u,s,down?.distance,up?.distance,up&&tag(up)]))
   minimum=Math.min(minimum,up.distance+.12)
   checks++
   valid++
 }
 assert(valid>=4,[name,valid])
 if(!outer)continue
 const k=Math.sign(x)
 const ports=windows.filter(([d,h,s])=>d==='D'&&h===(k<0?'port':'starboard')&&+s>a&&+s<b)
 assert.equal(ports.length,key==="fore"?1:2)
 for(const [,,S,X,Z] of ports){
   lights++
   const s=+S
   for(const height of [1.15,1.65]){
     const eye=(k<0?l:r)-k*1.25
     const p=new Vector3(eye,floor(eye,-s,'d')+height,s)
     const end=p.clone().lerp(new Vector3(+X,+Z,s),1.08)
     for(const line of [cast(p,end),cast(end,p)]){
       assert(line.some(t=>tag(t)==='shell.Lights.glass')&&line.every(t=>t.object.material.transparent),
         JSON.stringify([name,s,height,line.map(tag)]))
       rays++
     }
   }
 }
}
assert.equal(lights,30)
console.log(checks,'clear floor and overhead pairs · minimum',minimum,'m ·',rays,'two-way light probes')
