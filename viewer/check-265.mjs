// Court 14b, facing pairs around the port branch opposite the lifts.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,zone,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const branch=atlas.spaces.find(o=>o.id==='C116')
assert.deepEqual(branch.box,[53.16,54.2,-13.24,-9.38])
function link(id,room,s,x){
 const gate=atlas.links.find(o=>o.id===id)
 assert.deepEqual(gate.spaces.slice().sort(),[room,branch.id].sort())
 assert.deepEqual(gate.points,[['C',s,x]])
 assert.equal(gate.width,.86)
}
link('X434','C017',53.68,-9.38)
let legs=0,sweeps=0,probes=0
function trial(path){
 for(const points of [path,path.slice().reverse()])for(const speed of [1,3,6]){
   const p={x:points[0][0],y:-points[0][1],level:'C'}
   for(const [x,s] of points.slice(1)){
     const dx=x-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*60)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level==='C'&&clear(p.x,p.y,'C')&&Math.hypot(x-p.x,s+p.y)<.001,[x,s,p.x,-p.y])
     legs++
   }
 }
}
useDoorCollision(sys.blocks)
try{
 for(const [label,room,gate,x,s,inside] of [
   ['C-38','C115','X467',-12.02,53.16,[[-12.02,51.34]]],
   ['Port bath and WC 38','C113','X468',-10.18,53.16,[[-10.18,52.52],[-9.80,52.52],[-9.80,51.68]]],
   ['C-40','C167','X491',-10.02,54.2,[[-10.02,55],[-10.16,55],[-10.16,55.26],[-10.21,55.26],[-10.21,56.1]]],
   ['C-42','C168','X490',-11.95,54.2,[[-11.95,55],[-12.09,55],[-12.09,55.26],[-12.14,55.26],[-12.14,56.1]]]
 ]){
   link(gate,room,s,x)
   const leaf=sys.leaves.find(o=>o.kind==='room'&&o.label===label)
   assert(!clear(x,-s,'C')&&zone(x,-53.68,'C').includes(branch.name))
   const fit=nav.fit28.filter(r=>r[0]===label)
   assert.deepEqual(fit.map(r=>r[1]),room==='C113'?['Bath','WC']:room==='C115'?['Bed','Bed','Basin']:['Bed','Basin','Seat'])
   sys.set(leaf,true)
   for(let j=0;j<30;j++){
     sys.advance(1/60)
     for(let k=0;k<=32;k++){
       const u=leaf.hx+leaf.dx*leaf.w*k/32,v=leaf.hs+leaf.ds*leaf.w*k/32
       for(const [,kind,X,S,w,h] of fit)
         assert(Math.abs(u-X)>w/2+.04||Math.abs(v-S)>h/2+.04,[label,kind,j,k])
     }
   }
   assert.equal(leaf.progress,1)
   assert(leaf.ds*Math.sign(s-53.68)>.99)
   sweeps++
   const [X,S]=inside.at(-1)
   assert(zone(X,-S,'C').includes(label))
   trial([[-5.8,53.2],[-5.8,53.68],[x,53.68],...inside])
   sys.set(leaf,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}

const file=readFileSync('dist/form/room-bridge-3.glb')
const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
scene.updateMatrixWorld(true)
const meshes=new Map()
scene.traverse(o=>{
 if(o.isMesh){
   o.material.side=DoubleSide
   meshes.set(o.userData.name.slice('room-bridge-3.'.length),o)
 }
})
for(const [room,s,hand] of [['C-38',51.85,-1],[branch.name,53.70,-1],['C-42',55.55,-1],['C-39',50.05,1],['C-39',51.90,1]]){
 const light=nav.cabinLights.find(o=>o.hand===hand&&o.s===s)
 assert.equal(light.room,room)
 if(hand<0)assert(!light.trimEnds)
 // Study 261's forward folded upper in C-39 intercepted 39/289 rays.
 const offsets=hand>0?Array.from({length:17},(_,i)=>(i-8)/18):[-.42,0,.42]
 for(const u of offsets)for(const v of offsets){
   const ray=new Raycaster(new Vector3(hand*13.19,light.z+v*light.height,s+u*light.width),new Vector3(-hand,0,0),0,1.5)
   const hit=ray.intersectObjects([...meshes.values()],false)[0]
   assert(!hit,[room,s,u,v,hit?.object.userData.name])
   probes++
 }
}
for(const n of [38,39,40,42]){
 const name='C-'+n,rows=nav.fit28.filter(r=>r[0]===name)
 assert.equal(nav.upper29.includes(name),n<40)
 assert(nav.washstands67.some(([id,,,back])=>id===name&&back===(n===38||n===40)))
 for(const row of rows){
   const [,kind,x,s,w,h,d,axis]=row
   const D=(axis?h:w)/2
   const origin=new Vector3(x,floor(x,-s,'C'),s)
   const local=(u,v,z)=>new Vector3(d*(axis?u:v),z,d*(axis?-v:u))
   function sample(key,u,v,z,dist){
     const obj=meshes.get(key)
     assert(obj,key)
     const ray=new Raycaster(origin.clone().add(local(u,v,z)),local(0,-1,0),0,.14)
     const hit=ray.intersectObject(obj,false)[0]
     assert(hit&&Math.abs(hit.distance-dist)<.003,[name,key,u,v,z,hit?.distance])
     probes++
   }
   if(kind==='Bed'){
     assert.equal(Math.max(w,h),n<40?1.97:1.90)
     sample('Joinery252.chalk',0,D,.1,.034)
     if(n<40&&row===rows[0]){
       assert(n===39?s>52:x>-12)
       sample('Cabin.6.'+(x>0?'S':'P')+'.buff',.805,-D+.2,1.119,.076)
     }
   }else if(kind==='Basin'&&(n===38||n===40))sample('Guard252.buff',(axis?w:h)/2-.073,.105,1.486,.022)
 }
}
const bath='Port bath and WC 38'
const [,,x,s]=nav.fit28.find(r=>r[0]===bath&&r[1]==='WC')
const z=floor(x,-s,'C')
const china=[...meshes.values()].filter(o=>o.userData.name.includes('.Closet221.'))
function top(u,v,start,expected){
 const ray=new Raycaster(new Vector3(x-u,z+start,s+v),new Vector3(0,-1,0),0,1)
 const hit=ray.intersectObjects(china,false)[0]
 assert(hit&&Math.abs(hit.point.y-z-expected)<.001,[u,v,expected,hit?.point.y-z])
 probes++
}
top(0,.075,.57,.198)
for(const j of [-1,1]){
 top(j*.143,-.425,.56,.485)
 top(j*.143,-.352,.56,.434)
 top(j*.18,-.26,.90,.847)
}
for(let i=0;i<20;i++)top(.16*Math.cos(i*Math.PI/10),.075+.19*Math.sin(i*Math.PI/10),.51,.456)
console.log(sweeps,'door sweeps,',legs,'branch route legs and',probes,'window and fitting probes')
