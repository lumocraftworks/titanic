import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {assets} from './sections.js'
import {evidence} from './evidence.js'
import {nav,q,travelSpeed,clear,walk,floor,ladder,escapeAt,views,shortcuts,guidance,zone} from './walk.js'
const volume=new Box3(new Vector3(-14,-22,120),new Vector3(14,-8,141.25))
const mesh=[]
for(const id of assets){
 const b=readFileSync('dist/form/'+id+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!volume.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   mesh.push(o)
 })
}
const ray=(x,s,h,dx,ds,dz,length,group=mesh)=>new Raycaster(new Vector3(x,h,s),new Vector3(dx,dz,ds),0,length).intersectObjects(group,false)
const name=r=>r.object.userData.name??r.object.parent?.userData.name
const boxes=mesh.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name])
const affected=B=>boxes.filter(([box,tree,inv])=>box.intersectsBox(B)&&tree.intersectsBox(B,inv)).map(r=>r[3])
const bx=(l,r,a,b,lo,hi)=>new Box3(new Vector3(l,lo,a),new Vector3(r,hi,b))
// 1911 Plate VIII, 4300 x 3430 crop from (3320,64) reduced to 1430 wide.
const [K,L]=q.plant.limits,scale=(L-K)/(1348-79)
const station=column=>K+(1348-column)*scale
const z=q.levels.ER
function near(a,b,t=.002){assert(Math.abs(a-b)<=t,JSON.stringify({a,b,t}))}
function first(x,s,h,dx,ds,dz,d,key){
 const r=ray(x,s,h,dx,ds,dz,d)[0]
 assert(r&&name(r)===key,JSON.stringify([x,s,h,key,r&&name(r)]))
 return r
}
const wing='after.Wing201.port'
near((937-426)*scale,8.46,.03)
near(30*scale,.50,.02)
for(const [n,col] of [[18,1010],[33,734],[48,457]]){
 const s=K+n*.3048,x=-8.46
 near(s,station(col),.15)
 assert(!clear(x,-s,'ER'))
 for(const [h,r] of [[-.65,.155],[.03,.25],[.13,.194],[1.38,.155],[8.20,.155]]){
   for(const sign of [-1,1]){
     const hit=first(x+sign*.35,s,z+h,-sign,0,0,.4,wing)
     near(hit.point.x,x+sign*r,.005)
   }
 }
 const tank=q.keel+q.plant.tank,beam=q.keel+13.28
 near(first(x,s,tank+.1,0,0,-1,.20,wing).point.y,tank+.038)
 near(first(x,s,z-.06,0,0,-1,.15,'after.PlantPlatforms.port').point.y,z-.115)
 near(first(x,s,z+.02,0,0,1,.08,wing).point.y,z+.06)
 near(first(x,s,beam-.11,0,0,1,.15,wing).point.y,beam-.024)
}
for(const [i,[x,s]] of nav.hall51.entries()){
 const S=s-1.35
 near(S,station([669,360][i]),.24)
 for(const hand of [-1,1]){
   // Two rims and their independent bearing ends share the forward axis.
   const top=first(x+.105*hand,S,z+2.2,0,0,-1,.40,'after.HallDuplex.iron')
   near(top.point.y,z+1.95)
   near(first(x+.906*hand,S,z+1.54,0,0,-1,.14,'after.HallDuplex.iron').point.y,z+1.449)
   // At the same distance aft, the former wheel envelope must be empty.
   assert(!ray(x+.105*hand,s+1.35,z+2.2,0,0,-1,1.3).length)
 }
}
for(const key of ['DRIVE217','HALL584']){
 const [,x,y,yaw,pitch,k]=views[shortcuts.indexOf(key)]
 assert(k==='ER'&&clear(x,y,k))
 const label=zone(x,y,k)
 assert.equal(label,'Port wing · Refrigerating engines')
 assert(evidence(label).links.some(([url])=>url.includes('/n326/')))
 for(const eye of [1.15,1.65]){
   const hit=ray(x,-y,z+eye,Math.sin(yaw)*Math.cos(pitch),-Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),3)[0]
   assert(hit&&name(hit).startsWith('after.HallDuplex.'),key)
   near(hit.point.z,131.49,.42)
 }
}
const inner=nav.plantWalks.find(t=>t[0][0]===-8.99&&t[0][1]===122.65)
const cross=nav.plantWalks.find(t=>t[0][0]===-8.99&&t[0][1]===129.78)
assert.deepEqual(inner,[[-8.99,122.65,'ER'],[-10.12,122.65,'ER'],[-10.12,126.62,'ER'],
 [-9.44,126.62,'ER'],[-9.44,129.78,'ER'],[-8.99,129.78,'ER'],[-8.99,140.29,'ER'],[-11.89,140.29,'ER'],[-11.89,140.06,'ER']])
assert.deepEqual(cross,[[-8.99,129.78,'ER'],[-11.32,129.78,'ER']])
// .42 m visitor. Check .04 m either side of the centre and the actual
// navigation limit beyond each narrow stretch.
assert(!clear(-8.90,-(K+48*.3048),'ER')&&!clear(-9.07,-(K+48*.3048),'ER'))
assert(!clear(-10.35,-140.22,'ER')&&!clear(-10.35,-140.36,'ER'))
let walks=0,stations=0,feet=0
for(const delta of [-.04,0,.04]){
 const path=[[-1.365,129.3,'EP'],[-1.365,122.65,'ER'],
             ...inner.map(([x,s,k])=>[x===-8.99?x+delta:x,s===140.29?s+delta:s,k]),
             [-11.89,129.78,'ER'],...cross.slice().reverse()]
 for(let j=1;j<path.length;j++){
   const [u,a,k]=path[j-1],[v,b,l]=path[j]
   if(k!==l)continue // check-581 samples the stair envelope separately
   const n=Math.ceil(Math.hypot(u-v,b-a)/.02)
   for(let i=0;i<=n;i++){
     const x=u+(v-u)*i/n,s=a+(b-a)*i/n
     assert(clear(x,-s,k),[x,s,k])
     assert.deepEqual(affected(bx(x-.21,x+.21,s-.21,s+.21,z+.002,z+1.82)),[],[x,s])
     for(const side of [-.21,.21])for(const fore of [-.21,.21]){
       const foot=first(x+side,s+fore,z+.04,0,0,-1,.085,'after.PlantPlatforms.port')
       near(foot.point.y,z)
       feet++
     }
     stations++
   }
 }
 for(const route of [path,[...path].reverse()])for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const [x,s,level]=route[0],pos={x,y:-s,level}
   for(const [u,v,k] of route.slice(1)){
     const dx=u-pos.x,dy=-v-pos.y,duration=Math.hypot(dx,dy)/travelSpeed(speed)
     const frames=Math.ceil(duration*hz)
     for(let i=0;i<frames;i++){
       assert(!walk(pos,1,0,Math.atan2(dx,dy),duration/frames,speed))
       assert(clear(pos.x,pos.y,pos.level)&&!ladder(pos)&&!escapeAt(pos))
     }
     near(pos.x,u)
     near(-pos.y,v)
     assert.equal(pos.level,k)
     near(floor(u,-v,k),q.levels[k])
   }
   walks++
 }
}
assert.equal(walks,54)
console.log('Port supports, forward drives and ER circuit',{walks,stations,feet})
// Move fully against the rail before turning, without aiming for an
// exact station. Include both lanes and the default high walking speed.
let turns=0
for(const x of [-8.99,-11.89])for(const hz of [20,30,60])for(const speed of [1,3,6]){
 const pos={x,y:-139.2,level:'ER'}
 const step=travelSpeed(speed)/hz
 for(let j=0;j<Math.ceil(1.8/step);j++)walk(pos,1,0,Math.PI,1/hz,speed)
 assert(-pos.y>140.23&&-pos.y<140.35)
 assert(guidance(pos).startsWith('Cross behind'))
 const target=x> -10?-11.89:-8.99,dist=Math.abs(target-x),n=Math.ceil(dist/step)
 for(let j=0;j<n;j++)walk(pos,1,0,x> -10?-Math.PI/2:Math.PI/2,dist/travelSpeed(speed)/n,speed)
 near(pos.x,target)
 for(let j=0;j<Math.ceil(1.1/step);j++)walk(pos,1,0,0,1/hz,speed)
 assert(pos.level==='ER'&&-pos.y<139.3)
 turns++
}
console.log('Turns from the aft stop',turns)
// A common EP elevation is no evidence of a path. Test the strip where
// the wing and gallery overlap, with shoulders inside the available length.
let machinery=0
for(let i=0;i<=380;i++){
 const s=130.40+i*.02,h=q.levels.EP
 const rail=ray(-2.05,s,h+.51,-1,0,0,.28)
 assert(rail.some(r=>name(r).startsWith('after.PlantPlatforms.')))
 assert(!ray(-8.15,s,h+.08,0,0,-1,.18).length)
 assert(!clear(-8.15,-s,'EP'))
 near(first(-8.75,s,h+.83,-1,0,0,.33,'after.Wing201.chalk').point.x,-8.94)
 if(affected(bx(-8.93,-2.33,s-.21,s+.21,h+.005,h+1.82)).some(v=>v.startsWith('after.PlantMain.')))machinery++
}
assert.equal(machinery,236)
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const root=graph.findIndex(([x,s,k])=>x===0&&s===-113&&k==='U')
assert(root>=0)
const main=new Set([root])
for(const i of main)for(const j of graph[i].slice(4))main.add(j)
for(const [x,s] of [[-90,1226],[-90,1298],[-90,1403],[-119,1403],[-119,1298],[-113,1298]]){
 const node=graph.findIndex(([X,S,k,d])=>X===x&&S===s&&k==='ER'&&d==='Hold')
 assert(main.has(node),[x,s])
}
assert(![...main].some(i=>{const [x,s,k]=graph[i];return k==='EP'&&x< -89&&s>1301&&s<1406}))
console.log('Gallery remains separate from refrigeration rooms',{overlap:381,machinery})
