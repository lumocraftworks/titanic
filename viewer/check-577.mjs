// Follow the existing post office stair to the closed starboard hatch side.
import assert from 'node:assert/strict'
import {doorSystem} from './doors.js'
import {walk,travelSpeed,clear,nav,useDoorCollision,zone} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {readFileSync}from 'node:fs'
import {GLTFLoader}from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const tests=[]
for(const stem of ['shell','bow','well','fine-bow','fine-well','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 const box=new Box3(new Vector3(-12,-22,5),new Vector3(12,-10,23))
 scene.traverse(o=>{
 if(!o.isMesh||!box.intersectsBox(new Box3().setFromObject(o)))return
 o.raycast=acceleratedRaycast;o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true});o.material.side=DoubleSide;tests.push(o)
 })
}
function ray(x,y,s,dx,dy,dz,len){return new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,dz),0,len).intersectObjects(tests,false)}
function trips(paths){
 let count=0
 for(const path of paths)for(const speed of [1,3,6])for(const hz of [20,30,60])for(const route of [path,[...path].reverse()]){
   const [x,s,level]=route[0],pos={x,y:-s,level}
   assert(clear(x,-s,level))
   for(const [u,v,k] of route.slice(1)){
     const a=u-pos.x,b=-v-pos.y,time=Math.hypot(a,b)/travelSpeed(speed),n=Math.ceil(time*hz)
     for(let i=0;i<n;i++)assert(!walk(pos,1,0,Math.atan2(a,b),time/n,speed))
     assert(Math.hypot(pos.x-u,pos.y+v)<.001&&pos.level===k&&clear(pos.x,pos.y,k),JSON.stringify({pos,u,v,k,speed,hz}))
   }
   count++
 }
 return count
}

// The starboard mail route descends its existing stair, turns inboard
// across the former lining, and returns outboard. No entry to No. 3.
const path=nav.mail577
assert.deepEqual(path,[[4.88,14.92,'Mail'],[4.88,12.64,'Mail'],[3.61,12.64,'Mail'],
                    [3.61,7.46,'Mail'],[7.5,7.46,'Mail'],[7.5,14.92,'Mail']])
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
const route=[[6,13.21,'f'],[6,18.65,'g'],[4.88,18.65,'g'],...path]
try{assert.equal(trips([route]),18)}finally{useDoorCollision(null)}
assert(zone(3.61,-7.46,'Mail').includes('No. 3'))
const near=(x,y)=>Math.abs(x-y)<.001
let plates=0,lim=Infinity
for(const [l,r,a,b] of [[3.35,8.09,7.03,11.63],[3.35,7.98,11.63,13.14]]){
 for(let i=0;i<=48;i++)for(let j=0;j<=48;j++){
   const x=l+(r-l)*i/48,s=a+(b-a)*j/48
   assert(clear(x,-s,'Mail'),[x,s])
   const low=ray(x,-16.24,s,0,-1,0,.11)[0],high=ray(x,-16.24,s,0,1,0,2.30)[0]
   assert(near(low?.point.y,-16.30)&&near(high?.point.y,-14.10),[x,s,low?.point.y,high?.point.y])
   plates++
 }
}
for(let j=0;j<=110;j++){
 const s=7.06+j*.055
 for(const h of [.2,1.2,1.9]){
   assert(near(ray(3.61,-16.3+h,s,-1,0,0,.68)[0]?.point.x,3.108),[s,h])
   assert(!clear(3.10,-s,'Mail'))
 }
}
for(let j=0;j<=92;j++){
 const s=6.72+j*.05
 const hit=ray(8.40,-16.37,s,1,0,0,2)[0]
 assert(hit&&hit.point.x>8.5,[s,hit?.object.userData.name,hit?.point.x])
 lim=Math.min(lim,hit.distance)
}
assert(!clear(4.88,-6.78,'Mail')&&!clear(1.78,-9.30,'Mail'))
console.log('577 · stair transits, supported positions, closed wall probes, outboard margin',18,plates,333,lim)
if(!process.argv.includes('--geometry577')){
 const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
 assert(root>=0)
 const main=new Set([root])
 for(const i of main)for(const j of graph[i].slice(4))main.add(j)
 for(const [x,s,k] of path)assert(graph.some(([u,v,r],i)=>r===k&&Math.hypot(x-u/10,s-v/10)<.085&&main.has(i)),[x,s])
 const mail=graph.flatMap((row,i)=>row[2]==='Mail'?[i]:[])
 assert(mail.length>=100&&mail.every(i=>main.has(i)))
 console.log('577 · connected mail samples',mail.length)
 const door=atlas.links.find(l=>l.id==='X292')
 assert(door.kind==='proposed door')
}
