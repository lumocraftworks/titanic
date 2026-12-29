// The baggage flight is real geometry. The hatch sweeps below are only trials.
import assert from 'node:assert/strict'
import {walk,travelSpeed,clear,nav,q} from './walk.js'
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
const near=(a,b)=>Math.abs(a-b)<.00001
const z=-16.3,w=3.048,scale=15.5448/595,station=p=>6.6316+(625-p)*scale
const link=n=>atlas.links.find(l=>l.id==='X'+n)
for(const n of [123,129])assert.equal(link(n).kind,'hatch')
assert.equal(link(333).kind,'proposed')
assert.equal(link(292).kind,'proposed door')
assert.deepEqual(link(292).points,[['Orlop',9.40,1.78]])
assert(!clear(1.78,-9.40,'Mail')&&!clear(1.78,-9.40,'Baggage'))
for(const [name,l,r,a,b] of [
 ['specie',.01,w-.001,6.71,9.4],['hatch',-w+.001,w-.001,9.401,13.0576],
 ['aft',-w+.001,w-.001,13.058,13.419]
]){
 const lower=name==='hatch'?q.cover594[0]+.001:-.07
 const box=new Box3(new Vector3(l,z+lower,a),new Vector3(r,z+2.235,b))
 const hits=tests.filter(o=>o.geometry.boundsTree.intersectsBox(box,o.matrixWorld.clone().invert())).map(o=>o.userData.name)
 assert.deepEqual(hits.sort(),name==='specie'?[
   'shell.Specie612.chalk','shell.Specie612.deck','well.Specie612.iron','well.SpecieRack612.deck','well.SpecieRack612.iron'
 ]:[],name)
}
for(const h of [.50,1.16,1.84]){
 assert(near(ray(-4.02,z+h,11.16,1,0,0,1)[0].point.x,-3.108))
 assert(near(ray(4.88,z+h,12.64,-1,0,0,2)[0].point.x,3.108))
}
const below=(x,s)=>ray(x,z-.01,s,0,-1,0,1.85)
assert(near(below(1.78,9.30)[0].point.y,-16.37))
assert(below(1.78,9.30).some(r=>near(r.point.y,-16.39)))
assert(!below(1.78,9.30).some(r=>near(r.point.y,-16.432)))
const top=z+q.cover594[0]
const closure=ray(.3,top+.01,11.18,0,-1,0,.65)
assert(near(closure[0].point.y,top))
assert(near(closure[1].point.y,top-q.cover594[1]))
assert(!closure.some(r=>near(r.point.y,-16.39)||near(r.point.y,-16.432)))
for(let j=0;j<303;j++){
 const s=6.72+j*.0503
 assert(below(.217,s).some(r=>r.object.userData.name==='shell.iron'&&near(r.point.y,-18.0796)))
}
// Check the potentially conflicting starboard pair and single leaf.
// Rectangles are [centre, length axis, perpendicular, half length, half width].
function sweep(x,s,len,single){
 return Array.from({length:91},(_,i)=>{
   const a=i*Math.PI/180,c=Math.cos(a),t=Math.sin(a)
   const dir=single?[-c,t]:[-t,c]
   const rect=(u,l,h)=>[[x+u*dir[0],s+u*dir[1]],dir,[-dir[1],dir[0]],l/2,h/2]
   return [rect(len/2,len,.046),rect(len-.105,.075,.176)]
 })
}
const dot=(u,v)=>u[0]*v[0]+u[1]*v[1]
const project=(r,k)=>Math.abs(dot(r[1],k))*r[3]+Math.abs(dot(r[2],k))*r[4]
function gap(a,b){
 const d=[a[0][0]-b[0][0],a[0][1]-b[0][1]]
 return Math.max(...[a[1],a[2],b[1],b[2]].map(k=>Math.abs(dot(d,k))-project(a,k)-project(b,k)))
}
function trial(s,length){
 let contacts=0,minimum=Infinity
 const single=sweep(2.21,station(519),.86,true)
 const pair=sweep(w,s,length,false)
 for(const A of single)for(const B of pair){
   let space=Infinity
   for(const a of A)for(const b of B)space=Math.min(space,gap(a,b))
   if(space<=0)contacts++
   minimum=Math.min(minimum,space)
 }
 return {contacts,minimum}
}
const printed=trial(station(491),(station(423)-station(491)-.008)/2)
const fitted=trial(10.31,.846)
console.log('568 · independent opening angles for two adjacent leaves',{printed,fitted})
assert(printed.contacts>0&&fitted.contacts===0&&fitted.minimum>.025)
assert(near(12.01-10.31-.176,5*.3048))
let walks=0
for(const [k,x,approach] of [['Baggage',-4.40,-4.02],['g',-7.01,-7.06]]){
 for(const s of [9.52,9.76])for(const rev of [false,true])for(const hz of [20,30,60])for(const speed of [1,3,6]){
   const path=[[approach,9.64],[x,9.64],[x,s]]
   if(rev)path.reverse()
   const [X,S]=path.shift(),p={x:X,y:-S,level:k}
   for(const [u,v] of path){
     for(let i=0;i<30;i++){
       const d=Math.hypot(p.x-u,p.y+v)
       if(d<.00001)break
       walk(p,1,0,Math.atan2(u-p.x,-p.y-v),Math.min(1/hz,d/travelSpeed(speed)),speed)
     }
     assert(Math.hypot(p.x-u,p.y+v)<.00001&&p.level===k,[u,v,p.x,p.y,p.level])
   }
   walks++
 }
}
assert.equal(walks,72)
const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
assert(root>=0)
const main=new Set([root])
for(const i of main)for(const j of graph[i].slice(4))main.add(j)
const stairs=nav.stairs.findIndex(([name])=>name==='Baggage handling')
assert(stairs>=0)
const counts={}
for(const k of ['Baggage','Mail','Cargo',stairs]){
 const rows=graph.flatMap(([x,s,l],i)=>l===k&&(k!=='Cargo'||(s>66&&s<220))?[i]:[])
 counts[k]=[rows.length,rows.filter(i=>main.has(i)).length]
}
console.log('568 · landing walks and connected samples',{walks,counts})
for(const [k,[total,connected]] of Object.entries(counts))assert(total>0&&total===connected,[k,total,connected])
assert(counts.Baggage[0]>=46&&counts[stairs][0]>=27)
assert(counts.Mail[0]>=52&&counts.Cargo[0]>=102)
for(const [k,x] of [['Baggage',-44],['g',-70]])for(const s of [95,98]){
 const i=graph.findIndex(([u,v,l])=>u===x&&v===s&&l===k)
 assert(main.has(i),[k,x,s])
}
