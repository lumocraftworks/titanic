import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,q,move,clear} from './walk.js'

const bytes=readFileSync('dist/form/after.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const shells=[]
scene.traverse(o=>{
 if(o.isMesh&&o.userData.name==='after.ControlTank.iron'){
   shells.push(o)
   o.material.side=DoubleSide
 }
})
assert.equal(shells.length,1)
const [K,L]=q.plant.limits
let probes=0
for(const j of [-1,1]){
 const tanks=nav.aux49.filter(([n,x])=>n==='ControlTank'&&Math.sign(x)===j)
 assert.equal(tanks.length,1)
 const [,x,s,w,l,,rise]=tanks[0]
 const [k,b,c]=j<0?[970,447,772]:[961,442,764]
 assert(Math.abs(s-K-(k-c)*(L-K)/(k-b))<.15)
 assert(Math.abs(w-30*(L-K)/(k-b))<.08&&Math.abs(l-30*(L-K)/(k-b))<.08)
 const pumps=nav.aux49.filter(([n,u])=>n==='Hotwell'&&Math.sign(u)===j)
 assert.equal(pumps.length,2)
 assert(Math.abs((pumps[0][2]+pumps[1][2])/2-s)<.001)
 const gap=Math.abs(x-pumps[0][1])-w/2-pumps[0][3]/2
 assert(gap>.70&&gap<.72)
 for(const side of [-1,1])for(let i=-4;i<=4;i++)for(let h=0;h<5;h++){
   const point=new Vector3(x+side*.9,q.levels.ER+rise+.19+h*.336,s+.12*i)
   const hit=new Raycaster(point,new Vector3(-side,0,0),0,.4).intersectObjects(shells,false)[0]
   assert(Math.abs(hit?.distance-.3)<.001)
   probes++
 }
 assert(!clear(x,-s,'ER'))
 // Both ways round each trial seat, including turns at the close side.
 for(const factor of [1,3,6]){
   const p={x:j*11.32,y:-126.98,level:'ER'}
   const inner=j<0?9.425:9.18 // Bisect the 630 mm gap beside the relocated port bilge pump (595).
   const loop=[[11.32,126.98],[11.32,129.17],[inner,129.17],[inner,126.98],[11.32,126.98]]
   for(const [u,v] of [...loop.slice(1),...loop.reverse().slice(1)]){
     const n=Math.ceil(Math.hypot(j*u-p.x,v+p.y)/(.021*factor)),dx=(j*u-p.x)/n,dy=(-v-p.y)/n
     for(let i=0;i<n;i++)move(p,dx,dy)
     assert(p.level==='ER'&&Math.hypot(p.x-j*u,p.y+v)<.001,[j,u,v,p.x,p.y])
   }
 }
}
console.log(probes,'control tank side probes and 12 circuits beside the four hotwell pumps')
