// Study 616. Test the stepped return with the doors shut, then fully open.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Group,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,useDoorCollision,views,shortcuts,zone} from './walk.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b,t])
const inch=.0254,face=-33*inch,gate=2*face,ward=-3.14
const well=atlas.spaces.find(r=>r.id==='C011')
assert.deepEqual([well.returnBox,well.aftBox,well.thirdBox],nav.break616)
const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
const doors=sys.leaves.filter(d=>d.family==='CrewLeaf'&&d.s>-4.5)
assert.equal(doors.length,6)
for(const [a,b,l,r] of nav.break616)assert(a<0&&b===0&&l<r)
for(const d of doors){
 const sign=Math.sign(d.x)
 const [n,s]=!d.us?[sign<0?1467:1472,gate]:d.s>-3?[sign<0?1469:1053,-2.39]:sign<0?[1052,-3.97]:[1474,-4.22]
 const link=atlas.links.find(row=>row.id==='X'+n)
 assert.equal(link.name,d.label)
 const [deck,t,x,k]=link.points[0]
 assert(deck==='C'&&k==='L')
 if(!d.us)near(Math.abs(x),2.89)
 near(t,s);near(d.s,s);near(x,d.x);near(link.width,.90)
 assert(!clear(x,-s,'L'))
 for(const sign of [-1,1]){
   const eye={x:x+sign*.39*d.us,z:s-sign*.39*d.ux,y:d.z+1.55}
   assert.equal(sys.target(eye,{x:-sign*d.us,z:sign*d.ux},'L')?.label,d.label)
 }
}
for(const name of ['RECESS616','MEDPORT','MEDSTBD','CREWPORT','CREWSTBD','CREWSURGERY','DSTORE']){
 const [label,x,y,,,k]=views[shortcuts.indexOf(name)]
 assert.equal(zone(x,y,k),label)
 assert(clear(x,y,k))
}
// Other regional checks can load while the GLBs are being read.
useDoorCollision(null)
const shell=process.argv.includes('--shell-only')
const bound=new Box3(new Vector3(-4.5,-3.7,-5),new Vector3(4.5,.4,1))
const meshes=[],parts=new Group()
for(const stem of shell?['shell']:['shell','bow','fine-bow','well','fine-well']){
 const buf=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bound.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   if(o.userData.name?.includes('.CrewLeaf.')&&sys.bind(parts,o.userData.name,o.geometry,o.material))return
   o.raycast=acceleratedRaycast
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   meshes.push(o)
 })
}
const hit=(x,s,z,X,S,Z,l)=>new Raycaster(new Vector3(x,z,s),new Vector3(X,Z,S),0,l).intersectObjects(meshes,false)
const id=t=>t.object.userData.name||t.object.name
const h=(x,s)=>floor(x,-s,'L')
let panes=0,bars=0,profiles=0,trips=0
for(const sign of [-1,1]){
 const x=42*inch*sign,c=h(x,face)+67*inch
 const room=atlas.spaces.find(r=>r.id===(sign<0?'C363':'C364'))
 near(room.box[0],ward);near(room.box[1],face)
 assert(nav.crewFit.some(([type,u,s,w,l])=>type==='Berth'&&Math.abs(u-sign*.57)<.001&&l>=1.97&&s+l/2<face-.1&&s-l/2>ward+.1))
 // One pane, visible from both compartments. Sample through all four spaces between bars.
 for(const side of [-1,1])for(const t of [-.12,-.045,.045,.12])for(const z of [-.052,0,.052]){
   const r=hit(x+t,face+.41*side,c+z,0,-side,0,.82)
   assert(r.length&&r.every(t=>id(t)==='shell.Hospital616.pane'&&t.object.material.transparent&&t.object.material.opacity<.2),[x,t,z,r.map(id)])
   near(r[0].point.z,face)
   panes++
 }
 if(!shell)for(const i of [-1,0,1]){
   const r=hit(x+i*3.5*inch,face+.24,c+.027,0,-1,0,.22)
   assert(r.length&&r.every(t=>id(t)==='bow.Hospital616.iron'),r.map(id))
   bars++
 }
 // The return has moved behind the old station-zero partition. Both
 // sides of the bend terminate in solid steel, including the tangents.
 for(const u of [x,1.95*sign,2.11*sign,2.24*sign,2.31*sign]){
   const r=hit(u,.04,h(u,face)+.56,0,-1,0,1.33)
   assert.equal(id(r[0]),'shell.Hospital616.chalk')
   if(Math.abs(u)<2)near(r[0].point.z,face+.045)
   else assert(r[0].point.z<face+.045)
 }
 assert(!clear(x,-face,'L'))
 near(hit(sign*3.85,-.27,c-.35,0,-1,0,2)[0].point.z,gate+.045)
}
// Project even the foremost fitting by the full No. 2 trial move.
// This bounds the forward clearance only. The opening is NOT translated.
const metal=Math.min(...meshes.filter(o=>id({object:o}).includes('.Hatch2.')).map(o=>new Box3().setFromObject(o,true).min.z))
near(metal,shell ? .1754 : .0694,.001)
assert(metal-.1754>-.40+.21+.08)
const cross=[[-3.59,.8,'W'],[-3.59,-.40,'L'],[3.59,-.40,'L'],[3.59,.8,'W']]
function tripsFor(path){
 for(const speed of [1,3,6])for(const reverse of [false,true]){
   const steps=reverse?[...path].reverse():path.slice()
   const [x,s,level]=steps.shift(),pos={x,y:-s,level}
   for(let j=0;steps.length&&j<1000;j++){
     assert(!stepRoute(pos,steps,j%2?.016:.08,speed).blocked,JSON.stringify({pos,speed,next:steps[0]}))
   }
   assert(!steps.length)
   trips++
 }
}
useDoorCollision(sys.blocks)
tripsFor(cross)
for(const sign of [-1,1])tripsFor([[sign*3.99,.8,'W'],[sign*3.99,-.40,'L']])
for(const d of doors)sys.set(d,true)
sys.advance(1)
sys.sync(parts)
meshes.push(...parts.children)
for(const d of doors){
 if(d.us)near(d.dx,-Math.sign(d.x))
 else near(d.ds,1)
 assert(clear(d.x,-d.s,'L'))
}
function profile(x,s){
 const z=h(x,s)
 assert(clear(x,-s,'L'),[x,s])
 for(let i=0;i<=8;i++){
   const a=x+(i<8?.21*Math.cos(i*Math.PI/4):0),b=s+(i<8?.21*Math.sin(i*Math.PI/4):0)
   const r=hit(a,b,z+1.82,0,0,-1,2.0)
   assert(r.length&&Math.abs(r[0].point.y-z)<.036,[x,s,a,b,r.map(t=>[id(t),t.point.y-z])])
   profiles++
 }
}
tripsFor(cross)
for(let j=-89;j<=89;j++)profile(.04*j,-.40)
for(const sign of [-1,1]){
 // Include the surveyed turn at the two open weather leaves.
 for(let j=0;j<=40;j++)profile(sign*2.89,-.40-j*.05)
 for(let j=0;j<=37;j++)profile(sign*3.36,-2.39-j*.05)
 for(const s of [-2.39,sign<0?-3.97:-4.22]){
   for(let j=0;j<=52;j++)profile(sign*(1.28+j*.04),s)
   tripsFor([[sign*3.59,.8,'W'],[sign*3.59,-.40,'L'],[sign*2.89,-.40,'L'],[sign*2.89,-2.39,'L'],[sign*3.36,-2.39,'L'],[sign*3.36,s,'L'],[sign*1.28,s,'L']])
 }
}
// The walk across the well must remain usable with the crew doors shut.
// Test only graph edges in the 0.4 m return, excluding the way around No. 2.
useDoorCollision(null)
const {default:graph}=await import('../docs/spaces/paths37.json',{with:{type:'json'}})
const index=x=>graph.findIndex(([a,b,k,d])=>a===x&&b===-4&&k==='L'&&d==='C')
const left=index(-36),right=index(36)
assert(left>=0&&right>=0)
const reached=new Set([left])
for(const id of reached)for(const j of graph[id].slice(4)){
 const [,s,k]=graph[j]
 if(k==='L'&&s===-4)reached.add(j)
}
for(const x of [-29,29,36])assert(reached.has(index(x)),x)
console.log('616 · recessed hospital and crew doors',{panes,bars,trips,profiles,shell,metal})
