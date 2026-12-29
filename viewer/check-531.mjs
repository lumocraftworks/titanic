// The atlas cuts a horizontal section through each boiler room. Neither
// the crossing of that section nor a cutaway is a physical landing.
import {nav,floor,ladderTrip,ladder,walk,clear,shortcuts,views} from './walk.js'
import {sections,sectionAt} from './escape52.js'
import {assets} from './sections.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

const meshes=[]
const bounds=new Box3(new Vector3(-8,-22,31),new Vector3(8,-13,115))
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
function cast(x,s,z,ds,dz,length){
 const r=new Raycaster(new Vector3(x,z,s),new Vector3(0,dz,ds),0,length)
 r.firstHitOnly=true
 return r.intersectObjects(meshes,false)[0]
}
const read=n=>JSON.parse(readFileSync('docs/spaces/'+n+'.json'))
const {spaces,links}=read('manifest'),graph=read('paths37')
const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
assert(root>=0)
const joined=new Set([root])
for(const i of joined)for(const n of graph[i].slice(4))joined.add(n)
const offsets=[-.21,0,.21],covered=new Set(),cuts=sections(nav)
let landings=0,transits=0,poses=0,rungs=0,descents=0
const near=(a,b)=>assert(Math.abs(a-b)<.002,[a,b])
assert.equal(nav.ladders51.length,12)
for(const [n,x,s,t] of nav.ladders51){
 const d=Math.sign(t-s),end=s+d*1.94,start={x,y:-s,level:'ER'},top={x,y:-t,level:'Bunker'}
 const link=links.find(l=>l.id==='X'+(1515+(6-n)*2+Number(x>0)))
 const row=spaces.find(r=>r.deck==='Orlop'&&r.box[0]<s&&s<r.box[1]&&r.box[2]<x&&x<r.box[3])
 assert.equal(row.id,'Orlop'+String(21-2*n).padStart(3,'0'))
 assert.equal(link.kind,'ladder')
 assert.deepEqual(link.points,[['Hold',s,x,'ER'],['G',t,x,'Bunker']])
 assert(!link.spaces.includes(row.id))
 // Each endpoint must remain on its own side of the coal division,
 // including the shifted No. 6 ladder and the No. 5 pool return.
 for(const [j,[deck,station,u]] of link.points.entries()){
   const room=spaces.find(o=>o.id===link.spaces[j])
   const [a,b,l,r]=room.box
   assert(room.deck===deck&&a<station&&station<b&&l<u&&u<r,[link.id,room.id])
 }
 if(n===6){near(s,34.8656);near(t,33.7956)}
 assert(row.access.every(id=>links.find(l=>l.id===id).kind==='proposed'))
 covered.add(link.id)
 assert.deepEqual(views[shortcuts.indexOf('LADDER'+n+(x<0?'P':'S'))].slice(1,3),[x,-s])
 const up=ladderTrip(start,top),down=ladderTrip(top,start),z=row.strip[0][3]
 assert.deepEqual(ladder(start),top)
 assert.deepEqual(ladder(top),start)
 near(floor(x,-s,'ER'),-21.35)
 near(floor(x,-t,'Bunker'),-15.62)
 near(z,-16)
 near(Math.abs(t-s),1.07)
 const crossing=up.at((z-floor(x,-s,'ER'))/up.length)
 crossing.forEach((v,i)=>near(v,[x,z,s][i]))
 const nodes=[start,top].map(p=>{
   assert(clear(p.x,p.y,p.level))
   const j=graph.findIndex(([X,S,K],i)=>joined.has(i)&&K===p.level&&X===Math.round(p.x*10)&&S===Math.round(-p.y*10))
   assert(j>=0,link.id)
   return j
 })
 assert(graph[nodes[0]].slice(4).includes(nodes[1]))
 const cut=(x<0?'FIDLEY':'WORK')+n
 assert.equal(sectionAt(cuts,{x,y:-end,level:'Bunker'}).row.id,cut)
 for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
   assert(!cast(x+i*.05,s+j*.05,z-.25,0,1,.5),[link.id,i,j])
   transits++
 }
 for(let i=1;i<=19;i++){
   const h=cast(x,s-.28*d,-21.35+i*5.73/19,-d,0,.2)
   assert(h?.object.userData.name.includes('FiringLadder'),[link.id,i])
   rungs++
 }
 for(let i=0;i<=160;i++){
   const [a,b,c]=up.at(i/160),v=down.at(1-i/160)
   assert(Math.hypot(v[0]-a,v[1]-b,v[2]-c)<1e-6)
   for(const dx of offsets)for(const ds of offsets){
     assert(!cast(a+dx,c+ds,b+.04,0,1,1.78),[link.id,i,dx,ds])
     poses++
   }
 }
 for(let i=0;i<=50;i++){
   const S=t+(end-t)*i/50
   assert(clear(x,-S,'Bunker'))
   for(const dx of offsets)for(const ds of offsets){
     const a=x+dx,b=S+ds,z=floor(a,-b,'Bunker')
     assert(!cast(a,b,z+.04,0,1,1.78),[link.id,i,dx,ds])
     near(cast(a,b,z+.04,0,-1,.08)?.point.y,z)
     landings++
   }
 }
 for(const hz of [20,30,60])for(const speed of [1,3,6]){
   const p={...ladder(start)}
   for(let i=0;i<hz&&!sectionAt(cuts,p);i++)assert(!walk(p,1,0,d===1?Math.PI:0,1/hz,speed))
   assert.equal(sectionAt(cuts,p)?.row.id,cut)
   let back
   for(let i=0;i<hz&&!back;i++)back=walk(p,1,0,d===1?0:Math.PI,1/hz,speed)
   assert.deepEqual(back,start)
   descents++
 }
}
assert.equal(covered.size,12)
// A possible second flight aft of No. 2 on Plate VI cannot be followed
// through the current ceiling. The hand and station remain uncertain.
for(const x of [-7.04,7.04]){
 assert(clear(x,-105.89,'ER'))
 near(cast(x,105.89,-21.34,0,1,6)?.point.y,-15.72)
}
console.log({landings,transits,poses,rungs,descents})
const reviews=read('lower-access').filter(r=>r.study===531)
assert.equal(reviews.length,6)
for(let n=1;n<=6;n++){
 const row=reviews.find(r=>r.id==='Orlop'+String(21-2*n).padStart(3,'0'))
 assert(row.pending&&row.survey==='No walking area'&&row.kind==='Ladder transit'&&row.visit==='LADDER'+n+'P')
}
