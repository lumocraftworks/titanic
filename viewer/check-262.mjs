// Dining end clearances use exported chair backs, not just seat-pan positions.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {q,nav,floor,clear} from './walk.js'

const [front,aft]=q.passenger.dining
const close=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b])
const register=readFileSync('docs/spaces/seating25.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const changed=new Set()
for(const side of ['P','S'])for(const [number,original,fit] of [['01',52,55],['15',661,654]]){
 const key=side+'-outer-'+number
 const row=register.find(r=>r[0]===key)
 assert.equal(+row[2],original,key)
 const s=aft-(fit-34)*(aft-front)/640
 close(+row[4],s)
 close(nav.dining25.find(t=>t[0]===key)[2],s)
 changed.add(key)
}

const bytes=readFileSync('dist/form/amidships.glb')
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
scene.updateMatrixWorld(true)
const panels=[],chairs=[]
scene.traverse(m=>{
 if(!m.isMesh)return
 const name=m.userData.name||''
 if(name.startsWith('DiningSeat.'))chairs.push({name,group:name.split('.')[1],box:new Box3().setFromObject(m,true)})
 if(name==='amidships.PassengerPanels.chalk'){
   m.material.side=DoubleSide
   panels.push(m)
 }
})
assert.equal(chairs.length,532)
let gap=Infinity,moved=0
for(const {name,group,box} of chairs){
 // 50 mm half-wall, then the deepest panel moulding at 17 + 123/2 mm.
 const free=Math.min(box.min.z-front,aft-box.max.z)-.1285
 assert(free>.08,name+' gap '+free)
 gap=Math.min(gap,free)
 if(!changed.has(group))continue
 moved++
 for(const other of chairs)if(other.group!==group){
   const d=Math.max(other.box.min.x-box.max.x,box.min.x-other.box.max.x,other.box.min.z-box.max.z,box.min.z-other.box.max.z)
   assert(d>.15,name+' / '+other.name+' gap '+d)
 }
}
assert.equal(moved,12)
console.log('532 chairs clear both finished ends by at least',Math.floor(gap*1000),'mm. Twelve moved chairs clear adjacent groups.')

// Trace from inside the room to the outer faces of the actual panel rails.
let hits=0
for(const [s,sign] of [[front,1],[aft,-1]])for(const hand of [-1,1]){
 for(const x of (sign===1?[7.4,10.15,11.42,12.78]:[3.33,7.4,10.15,11.42,12.78])){
   for(const [height,depth] of [[.07,.0485],[.76,.0535],[.812,.057],[2.87,.0785]]){
     const ray=new Raycaster(new Vector3(hand*x,floor(hand*x,-s,'d')+height,s+sign*.2),new Vector3(0,0,-sign),0,.2)
     const hit=ray.intersectObjects(panels,false)[0]
     assert(hit,[s,hand,x,height])
     close(hit.distance,.15-depth,.0002)
     hits++
   }
 }
 const door=hand*(sign===1?q.passenger.saloonDoor:q.galley.saloonDoor)
 for(const dx of [-.35,0,.35]){
   assert(clear(door+dx,-s,'d'))
   const ray=new Raycaster(new Vector3(door+dx,floor(door,-s,'d')+.76,s+sign*.2),new Vector3(0,0,-sign),0,.4)
   assert.equal(ray.intersectObjects(panels,false).length,0)
 }
}
console.log(hits,'rail face probes and both pairs of approaches clear')

// Compare the proposed registration against the actual two pantry openings.
const lights=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
 .filter(r=>r[0]==='D'&&r[8]==='shell.Lights.glass'&&+r[2]===107.55)
assert.equal(lights.length,4)
for(const r of lights){
 assert.equal(r[9],'surface')
 assert(+r[2]-r[7]/2<aft+.05)
}
for(const hand of [-1,1]){
 const x=hand*q.galley.width
 const walls=nav.obstacles.filter(([level,a,b,l,r])=>level==='d'&&l<x&&x<r&&Math.abs(r-l-.1)<.001)
 const low=walls.find(([,a])=>Math.abs(a-aft)<.001)[2]
 const high=walls.find(([,a])=>a>109&&a<110)[1]
 close(high-low,1.36)
 close(low,108.32)
}
console.log('Four D lights held. Trial saloon end coincides with both serving openings.')
