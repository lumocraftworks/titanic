import {inspectBank} from './bank116.mjs'
import {nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {readFileSync} from 'node:fs'

const ids=[166,167,168,169,170,171]
await inspectBank('m',ids,['amidships'])
await inspectBank('l',[29,30,71,72],['stern'])
const bytes=readFileSync('dist/form/amidships.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const parts=new Map()
scene.traverse(o=>{
 if(o.isMesh&&/\.(Range|Worktop)158\./.test(o.userData.name)){
   parts.set(o.userData.name,o)
   o.material.side=DoubleSide
 }
})
let rays=0
function top(name,x,s,h){
 const part=parts.get('amidships.'+name)
 assert(part,name)
 const hit=new Raycaster(new Vector3(x,h+.04,s),new Vector3(0,-1,0),0,.05).intersectObject(part,false)[0]
 assert(hit&&Math.abs(hit.point.y-h)<.001,[name,x,s,h,hit?.point.y])
 rays++
}
const z=(x,s)=>floor(x,-s,'m')
for(const i of [-1,1]){
 for(const j of [-1,1]){
   const x=9.27+i*.47,s=112.32+j*1.39
   top('Range158.iron',x+.058,s,z(x,s)+.020)
   const u=11.62+i*.392,t=112.32+j*1.452
   top('Worktop158.iron',u+.043,t,z(u,t)+.052)
 }
 for(const j of [-1,0,1]){
   const x=9.27+i*.31,s=112.32+j*.98
   top('Range158.iron',x,s,z(9.27,112.32)+.935)
   top('Range158.port',x+.203,s,z(9.27,112.32)+.924)
 }
}
top('Worktop158.chalk',11.62,112.32,z(11.62,112.32)+.904)
for(const [k,x,s,w,h] of nav.galley158){
 assert(!clear(x,-s,k))
 assert(x-w/2>5.28&&x+w/2<13.28&&s-h/2>109.79&&s+h/2<115)
}
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
let trips=0
try{
 for(const d of doors.leaves.filter(d=>d.gate508))assert(doors.set(d,true))
 doors.advance(1)
 for(const id of ids){
   const [k,a,b,l,r,label]=nav.lowerRooms[id-1],side=Math.sign(l)
   for(const s of id===169?[110.92,114.02]:[(a+b)/2]){
   const leaf=doors.leaves.find(d=>d.level===k&&d.label.startsWith(label)&&Math.hypot(d.x-side*5.24,d.s-s)<.001)
   assert(leaf,id)
   for(const speed of [1,3,6]){
     const p={x:side*6.91,y:-109.12,level:k}
     function go(u,t){
       const dx=side*u-p.x,dy=-t-p.y,length=Math.hypot(dx,dy)
       const n=Math.ceil(length*60/travelSpeed(speed))
       for(let j=0;j<n;j++)walk(p,1,0,Math.atan2(dx,dy),length/n/travelSpeed(speed),speed)
       assert(p.level===k&&Math.hypot(p.x-side*u,p.y+t)<.001,JSON.stringify([id,p,u,t]))
     }
     function pass(dir,u){
       const eye={x:p.x,y:z(p.x,s)+1.55,z:s}
       assert(doors.target(eye,{x:dir*side,z:0},k)===leaf,id)
       assert(!clear(leaf.x,-s,k)&&doors.set(leaf,true,eye))
       doors.advance(1)
       go(u,s)
       doors.set(leaf,false)
       doors.advance(1)
       assert(!clear(leaf.x,-s,k))
     }
     go(6.91,110.11)
     go(4.32,110.11)
     go(4.32,s)
     pass(1,6.39)
     if(id===169){
       go(8,s)
       for(const [u,t] of [[8,110.26],[10.53,110.26],[10.53,114.39],[12.63,114.39],[12.63,110.26],[8,110.26],[8,s]])go(u,t)
     }else go(12.50,s)
     go(6.39,s)
     pass(-1,4.32)
     go(4.32,110.11)
     go(6.91,110.11)
     go(6.91,109.12)
     trips++
   }
   }
 }
}finally{useDoorCollision(null)}
console.log(rays,'range and bench probes and',trips,'saloon round trips passed')

// The former open throat is now closed. Enter at X162, then turn to the galley.
const links=JSON.parse(readFileSync('docs/spaces/manifest.json')).links
assert.equal(links[1076].kind,'review')
assert.equal(links[1077].kind,'review')
assert(!clear(4.32,-109.74,'m')&&!clear(10,-109.74,'m'))
const records=readFileSync('docs/spaces/doors32.csv','utf8').split('\n').filter(r=>r.includes('F Deck · Third-class galley,')||r.includes('F Deck · Third-class galley · aft entrance,'))
// Assembly numbers follow export order. Verify both actual leaves instead.
assert.deepEqual(records.map(row=>row.split(',')[6]),['X1853','X1854'])
assert.equal(new Set(records.map(r=>r.split(',')[0])).size,2)
assert.deepEqual(records.map(r=>r.split(',').slice(1,5)),[
 ['LowerLeaf','F Deck · Third-class galley','5.240','110.920'],
 ['LowerLeaf','F Deck · Third-class galley · aft entrance','5.240','114.020']
])
for(const [index,column] of [2881,2802].entries()){
 const projected=120.0172-(column-2650)*(120.0172-109.74)/(2911-2650)
 assert(Math.abs(+records[index].split(',')[4]-projected)<.05)
}
