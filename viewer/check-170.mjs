import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {nav,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'

const parts=new Map()
for(const zone of ['bridge','amidships']){
 const bytes=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!o.userData.name?.match(/\.(Steward|Cook|Pressing)170\./))return
   o.material.side=DoubleSide
   parts.set(o.userData.name,o)
 })
}
const station=x=>56.0092+(584-x)*(73.3828-56.0092)/(584-346)
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=sys.leaves.filter(d=>d.level==='f'&&d.x===-7).sort((a,b)=>a.s-b.s)
assert.equal(leaves.length,3)
assert(leaves[1].secondary)
for(const [i,column] of [[0,476],[1,418],[2,379]])assert(Math.abs(leaves[i].s-station(column))<.035)
const [press,crew,cooks]=nav.lowerRooms.slice(254,257)
// Study 255 fits the common wall within the print's two-pixel tolerance.
assert(Math.abs(crew[1]-station(491))<station(489)-station(491))
assert.equal(crew[1],62.695)
assert.equal(press[2],crew[1])
assert.equal(nav.lowerRooms[311][2],crew[1])
assert(Math.abs(cooks[1]-station(392))<.035)
const gate=JSON.parse(readFileSync('docs/spaces/manifest.json')).links[1075]
assert.equal(gate.id,'X1076')
assert.deepEqual(gate.points[0],['F',63.90,-7,'f'])
const count={}
assert.equal(nav.port170.length,17)
for(const [k,x,s,w,h,name,dx] of nav.port170){
 const [,a,b,l,r]=name==='Pressing'?press:name==='Steward'?crew:cooks
 assert(x-w/2>l+.05&&x+w/2<r-.05&&s-h/2>a+.05&&s+h/2<b-.05)
 assert(!clear(x,-s,k))
 const key=(s<65?'bridge.':'amidships.')+name+'170.'
 const z=floor(x,-s,k)
 function ray(mat,X,S,H,top){
   const hit=new Raycaster(new Vector3(X,H,S),new Vector3(0,-1,0),0,.15).intersectObject(parts.get(key+mat),false)[0]
   assert(hit&&Math.abs(hit.point.y-top)<.003,[name,X,S,H,top,hit?.point.y])
 }
 const table=name==='Pressing'
 for(const i of [-1,1])for(const j of [-1,1]){
   const X=x+i*(table?.776:.944),S=s+j*(table?.347:.288)
   const base=floor(X,-S,k)
   ray('iron',X+(table?.038:.026),S,base+.093,base+(table?.053:.024))
 }
 if(table)ray('chalk',x,s,z+1,z+.919)
 else{
   assert.equal(Math.abs(dx),1)
   for(const level of [.33,1.23])ray('deck',x,s-.296*dx,z+level+.3,z+level-.021+(level>1?.237:.18))
 }
 count[name]=(count[name]||0)+1
}
assert.deepEqual(count,{Steward:12,Cook:4,Pressing:1})
useDoorCollision(sys.blocks)
try{
 for(const door of leaves){
   const {x,s,level:k}=door
   for(const speed of [1,3,6]){
     const p={level:k,x:-5.655,y:-56.94}
     function go(X,S){
       const dx=X-p.x,dy=-S-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*60)
       for(let j=0;j<steps;j++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
       assert(p.level===k&&Math.hypot(p.x-X,p.y+S)<.001,[s,p.x,-p.y,X,S])
     }
     function pass(dest){
       assert(!clear(x,-s,k))
       const eye={x:p.x,y:floor(p.x,p.y,k)+1.52,z:s}
       assert.equal(sys.target(eye,{x:Math.sign(dest-p.x),z:0},k)===door,true)
       assert(sys.set(door,true,eye))
       sys.advance(1)
       go(dest,s)
       sys.set(door,false)
       sys.advance(1)
       assert(!clear(x,-s,k))
     }
     if(s>70){go(-5.655,69.7);go(-6.54,69.7)}
     go(s>70?-6.54:-5.655,s)
     pass(-8.14)
     for(const aisle of s>70?[71.63]:[64.05,66.18,68.49]){
       go(-8.14,aisle)
       go(-12.67,aisle)
       go(-8.14,aisle)
     }
     go(-8.14,s)
     pass(s>70?-6.54:-5.655)
     if(s>70){go(-6.54,69.7);go(-5.655,69.7)}
     go(-5.655,56.94)
   }
 }
}finally{useDoorCollision(null)}
console.log('Three sleeping room entries, nine door returns, 68 feet and 32 berth boards passed')

// The five doors around the short passage have separate reservations.
// The full out-and-back service walks run in checks 36 and 97.
const doors=sys.leaves.filter(d=>d.level==='f'&&d.x< -7&&d.s>58&&d.s<60)
assert.equal(doors.length,5)
for(const id of [255,312,313,314,315]){
 const [k,a,b,l,r,name]=nav.lowerRooms[id-1]
 const d=doors.find(d=>d.label===name)
 assert(d&&d.x>l&&d.x<r&&Math.min(Math.abs(d.s-a),Math.abs(d.s-b))<.001)
 assert(clear(d.x,-59.15,k))
}

import {inspectBank} from './bank116.mjs'
await inspectBank('f',[312,313,314,315],['bridge'])
