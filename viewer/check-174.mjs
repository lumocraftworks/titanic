import {inspectBank} from './bank116.mjs'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {readFileSync} from 'node:fs'

await inspectBank('g',[316],['well','bridge'])
const bytes=readFileSync('dist/form/well.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(o.isMesh&&/\.(Case|Table)174\./.test(o.userData.name)){
   parts.set(o.userData.name,o)
   o.material.side=DoubleSide
 }
})
assert.equal(nav.post174.length,3)
for(const [k,x,s,w,h,name] of nav.post174){
 const table=name==='Mail table'
 assert(!clear(x,-s,k))
 const wood=parts.get(table?'well.Table174.deck':'well.Case174.deck')
 for(const u of table?[-.18,.18]:[-w/2+.05,w/2-.05]){
   for(const v of table?[-.63,.63]:[-.16,.16]){
     const X=x+u,S=s+v,H=floor(X,-S,k)
     const hit=new Raycaster(new Vector3(X,H-.03,S),new Vector3(0,1,0),0,.04).intersectObject(wood,false)[0]
     assert(hit&&Math.abs(hit.point.y-H)<.005,[name,X,S,H,hit?.point.y])
   }
 }
 if(!table)for(let i=0;i<7;i++)for(let j=0;j<5;j++){
    const X=x+(w-.022)*(i-3)/7,H=floor(x,-s,k)+.905+.186*j
    const back=new Raycaster(new Vector3(X,H,s+.34),new Vector3(0,0,-1)).intersectObject(wood,false)[0]
    assert(back&&Math.abs(back.point.z-s+.1825)<.002,[X,H,back?.point.z])
 }
}
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const gate=sys.leaves.find(d=>d.registered174)
const outer=sys.leaves.find(d=>d.label==='G Deck · Sea post office')
assert(gate&&outer)
const [k,a,b,l,r]=nav.lowerRooms[315]
const station=u=>11.58+(501-u)*(11.58-5.205)/(582-501)
assert(Math.abs(station(490)-a)<.12&&Math.abs(station(455)-b)<.12)
const path=nav.lowerPaths.find(p=>{
 const [X,S,K]=p.at(-1)
 return k===K&&X>l&&X<r&&S>a&&S<b
})
assert(path)
useDoorCollision(sys.blocks)
try{
 for(const speed of [1,3,6]){
  const p={level:k,x:path[0][0],y:-path[0][1]}
  for(const [x,s] of [...path.slice(1),...path.slice(0,-1).reverse()]){
   const dx=x-p.x,dy=-s-p.y
   const panel=dx&&Math.abs(p.y+20)<.001&&(x-outer.x)*(p.x-outer.x)<0?outer:
        dy&&Math.abs(x-gate.x)<.001&&(s-gate.s)*(-p.y-gate.s)<0?gate:null
   if(panel){
     const eye={x:p.x,y:floor(p.x,p.y,k)+1.55,z:-p.y}
     assert(!clear(panel.x,-panel.s,k))
     assert(sys.set(panel,true,eye))
     sys.advance(1)
   }
   const dt=Math.hypot(dx,dy)/travelSpeed(speed)
   const n=Math.ceil(dt*60)
   for(let j=0;j<n;j++)walk(p,1,0,Math.atan2(dx,dy),dt/n,speed)
   assert(k===p.level&&Math.hypot(p.x-x,p.y+s)<.001,[x,s,p.x,-p.y])
   if(panel){
     sys.set(panel,false)
     sys.advance(1)
     assert(!clear(panel.x,-panel.s,k))
   }
  }
 }
}finally{useDoorCollision(null)}
console.log('70 extra sorting cells, 12 feet and three independent two-door returns passed')
