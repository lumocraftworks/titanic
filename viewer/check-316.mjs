import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,zone,views,shortcuts,useDoorCollision} from './walk.js'
import {routes316} from './routes316.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const csv=readFileSync('docs/spaces/d291.csv','utf8').split('\n').map(r=>r.split(','))
const wanted=['bath-F1','bath-F2','bath-F3','bath-F4','gents']
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=sys.leaves.filter(d=>d.study===316)
assert.equal(doors.length,5)
const paths=routes316()
let walks=0
assert.equal(shortcuts.filter(k=>k==='DBATH316').length,1)
const [,u,v,,,level]=views[shortcuts.indexOf('DBATH316')]
assert(clear(u,v,level))
useDoorCollision(sys.blocks)
try{
 for(const [i,d] of doors.entries()){
   const [x,s]=paths[i*2].at(-1)
   const mark=csv.find(r=>r[0]===wanted[i])
   assert(Math.abs(d.x-(mark[8]-2015)/60.53)<.22)
   assert(Math.abs(d.s-(74.887365-.01658919*mark[7]))<.014)
   const id='D'+String(i+99).padStart(3,'0')
   const room=atlas.spaces.find(r=>r.id===id)
   const gate=atlas.links.find(g=>g.spaces.includes(id)&&g.spaces.includes('D084'))
   assert(gate.kind==='door'&&Math.abs(gate.points[0][1]-d.s)<.00001&&gate.points[0][2]===x)
   assert.equal(room.name,d.label)
   assert(zone(x,-s,'d').includes(d.label))
   assert(!clear(x,-d.s,'d'))
   for(const k of [-1,1])assert.equal(sys.target({x,z:d.s+k*.36,y:d.z+1.53},{x:0,z:-k},'d'),d)
   sys.set(d,true)
   sys.advance(1)
   assert(clear(x,-d.s,'d'))
   assert(!sys.set(d,false,{x,z:d.s,y:d.z+1.2}))
   for(const path of paths.slice(i*2,i*2+2))for(const line of [path,[...path].reverse()])for(const speed of [1,3,6]){
     const [[x,s,level],...steps]=line.map(p=>[...p])
     const p={x,y:-s,level}
     for(let n=0;steps.length&&n<2000;n++)assert(!stepRoute(p,steps,.03,speed).blocked,JSON.stringify({p,steps}))
     assert(!steps.length)
     walks++
   }
   sys.set(d,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
const meshes=[]
for(const file of ['shell','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||o.userData.name?.includes('BathLeaf316')||o.userData.name?.includes('.D324'))return
   o.geometry.computeBoundingBox()
   const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(box.max.z<23||box.min.z>31||box.min.x>4||box.max.x< -6||box.min.y>-2||box.max.y< -10)return
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.material.side=DoubleSide
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
let samples=0,minimum=Infinity
for(const d of doors){
 const [a,b,l,r]=atlas.spaces.find(t=>t.name===d.label&&t.deck==='D').box
 for(let i=0;i<=12;i++)for(let j=0;j<=12;j++){
   const x=l+.32+(r-l-.64)*i/12,s=a+.32+(b-a-.64)*j/12
   const y=floor(x,-s,'d')
   const hit=k=>new Raycaster(new Vector3(x,y+.12,s),new Vector3(0,k,0),0,4).intersectObjects(meshes,false)[0]
   const down=hit(-1),up=hit(1)
   assert(down&&Math.abs(down.distance-.12)<.006&&up&&up.distance+.12>2.1,JSON.stringify([x,s,down?.distance,up?.distance,up?.object.userData.name]))
   minimum=Math.min(minimum,up.distance+.12)
   samples++
 }
}
console.log(walks,'two-way access trials,',samples,'supports and overheads, minimum',minimum)
