// Compare the projected service proposals with actual lower inspections.
// Only the No. 5 pool return overlaps the proposed chutes at grating level.
import {nav,floor,useDoorCollision,travelSpeed,walk,clear} from './walk.js'
import {doorSystem} from './doors.js'
import {assets} from './sections.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const meshes=[]
const bounds=new Box3(new Vector3(-8,-22,21),new Vector3(8,-13,115))
for(const part of assets){
 const bytes=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function vertical(x,s,z,reach){
 const r=new Raycaster(new Vector3(x,z,s),new Vector3(0,Math.sign(reach),0),0,Math.abs(reach))
 return r.intersectObjects(meshes,false)
}
const read=n=>JSON.parse(readFileSync('docs/spaces/'+n+'.json'))
const {spaces,links}=read('manifest'),graph=read('paths37')
const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
assert(root>=0)
const joined=new Set([root])
for(const i of joined)for(const n of graph[i].slice(4))joined.add(n)
const doors=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(doors.blocks)
const coal=doors.leaves.filter(d=>d.family==='BunkerLeaf')
assert.equal(coal.length,12)
for(const d of coal){assert(!clear(d.x,-d.s,d.level));doors.set(d,true)}
doors.advance(1)
const ids=new Set()
let walks=0,pool=0,points=0
for(let i=0;i<6;i++){
 const id='Orlop'+String(8+2*i).padStart(3,'0')
 ids.add(id)
 const {box:[a,b],strip,access}=spaces.find(o=>o.id===id)
 const datum=strip[0][3]
 assert.equal(datum,-16)
 const main=[0,1,2].map(j=>'X'+(264+3*i+j))
 assert.deepEqual(access,i===1?[...main,'X329']:main)
 for(const name of main){
   const l=links.find(l=>l.id===name)
   const [,s,x]=l.points.find(p=>p[0]==='Orlop')
   assert.equal(l.kind,'proposed')
   assert(Math.abs(s-a-1.4)<1e-5&&[2,-7,7].includes(x))
   assert.equal(clear(x,-s,'Bunker'),name==='X269')
   for(const dx of [-.21,0,.21])for(const ds of [-.21,0,.21]){
     assert(!vertical(x+dx,s+ds,datum-.20,.40).length,[name,dx,ds])
     points++
     if(name==='X269'){
       const deck=vertical(x+dx,s+ds,-15.57,-.10)
       assert(deck.some(o=>o.object.userData.name==='shell.PoolFlat.port'&&Math.abs(o.point.y+15.62)<.002))
       assert(!vertical(x+dx,s+ds,-15.58,1.78).length)
       pool++
     }
   }
   // The exported leaves are in their closed positions. The open-door
   // movement trials below use the interactive model instead.
   const hits=vertical(x,s,-21.4,6)
   if(i!==0){
     assert(hits.some(h=>h.object.userData.name==='shell.MachineryRoom.chalk'&&Math.abs(h.point.y+15.72)<.002))
     if(x===2)assert(hits.some(h=>h.object.userData.name.includes('.BunkerLeaf.')))
   }else if(x===2)assert(hits.some(h=>h.object.userData.name.includes('ReserveFrame521')))
 }
 assert(!nav.ladders51.some(([,x,s,t])=>s>a&&s<b||t>a&&t<b))
 assert(!graph.some(([,s,,d])=>s/10>a&&s/10<b&&d==='Orlop'))
 const paths=nav.plantWalks.filter(p=>p.length===2&&p[0][1]===p[1][1]&&p[0][1]>a&&p[0][1]<b)
 assert.equal(paths.length,2)
 for(const line of paths){
   const [[x,s,k],[u]]=line
   assert.equal(k,i===0?'Pipe':'ER')
   assert.equal(floor(u,-s,k),-21.35)
   assert(graph.some(([X,S,K,D],j)=>joined.has(j)&&K===k&&D==='Hold'&&Math.hypot(X/10-u,S/10-s)<.08))
   const leaf=coal.find(d=>Math.abs(d.s-s)<.001&&(d.x-x)*(d.x-u)<0)
   const link=links.find(l=>l.id==='X'+((i===0?1513:1501+2*i)+Number(u>x)))
   assert(leaf&&clear(leaf.x,-leaf.s,k))
   assert.deepEqual(link.spaces,['Hold'+String(5+2*i).padStart(3,'0')])
   assert(Math.abs(link.points[0][2]-leaf.x)<.001&&link.points[0][3]===k)
   for(const speed of [1,3,6])for(const hz of [20,30,60])for(const path of [line,[...line].reverse()]){
     const [[a,b],[c,d]]=path,p={x:a,y:-b,level:k}
     const time=Math.abs(a-c)/travelSpeed(speed),n=Math.ceil(hz*time)
     for(let j=0;j<n;j++)assert(!walk(p,1,0,Math.sign(c-a)*Math.PI/2,time/n,speed))
     assert(Math.hypot(p.x-c,p.y+d)<.001)
     walks++
   }
 }
}
useDoorCollision(null)
console.log({walks,pool,points})
const reviews=read('lower-access').filter(r=>r.study===535)
assert.equal(reviews.length,6)
for(const row of reviews){
 assert(ids.delete(row.id)&&row.pending&&row.survey==='No walking area'&&row.kind==='Coal storage')
}
