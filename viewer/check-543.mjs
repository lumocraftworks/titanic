// Port working passage on E, gangway to N and O return.
// Run after export and atlas refresh. No extra link down to the dynamo room.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,floor,clear,guidance,views,shortcuts,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {port543,workingPassage} from './escape52.js'
import {stepRoute} from './promenade.js'

const {links,bulkheads:{N,O}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
assert.match(guidance({level:'E',x:-3.70,y:-175.20}),/Continue aft/)
assert.match(guidance({level:'E',x:-3.70,y:-181.42}),/Turn inboard here/)
assert.match(guidance({level:'E',x:-3.36,y:-197.5}),/turn to port/)
assert.match(guidance({level:'E',x:-5.78,y:-200.2}),/turn inboard/)
const point=id=>links[id-1].points.at(-1)
assert.deepEqual(point(176),['E',N,-3.70,'E'])
assert.equal(links[1198].kind,'review')
assert.deepEqual(links[1198].spaces,links[1203].spaces)
assert.deepEqual(point(1204),['E',165.10,-3.70,'E'])
assert.deepEqual(point(1533),['E',170,-2.90,'E'])
assert.deepEqual(links[1532].spaces,['E070','E076'])
assert.equal(links[314].kind,'escape')
assert.deepEqual(point(315).slice(0,3),['E',166,-3.70])
assert.deepEqual(views[shortcuts.indexOf('LANE393')].slice(1,3),[-3.70,-172.75])
assert.deepEqual(views[shortcuts.indexOf('EN543')].slice(1,4),[-3.70,-175.2,Math.PI])
assert(!clear(-5.78,-N,'E'))
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let trials=0
function traverse(path){
 for(const speed of [1,3,6])for(const reverse of [false,true]){
   const [[x,s,level],...steps]=reverse?[...path].reverse():path
   const gate=sys.leaves.find(o=>o.gate544==='X176')
   assert(gate&&sys.set(gate,false))
   sys.advance(1)
   const p={x,y:-s,level}
   assert(clear(x,-s,level))
   for(let i=0;i<5000&&steps.length;i++){
     const t=stepRoute(p,steps,1/60,speed,sys)
     sys.advance(1/60)
     assert(!t.blocked,JSON.stringify({p,steps,speed,reverse}))
   }
   assert.equal(steps.length,0)
   assert(clear(p.x,p.y,p.level))
   assert.equal(gate.progress,(s-gate.s)*(-p.y-gate.s)<0?1:0)
   trials++
 }
}
useDoorCollision(sys.blocks)
try{
 traverse([[-5.78,148.1,'E'],...port543,[-5.78,203.04,'E']])
 traverse([[-12.41,163.32,'E'],[-1.85,163.32,'k']])
 const paths=nav.lowerPaths.filter(p=>p[0][0]===-3.70&&p[0][1]===181.42&&p[0][2]==='E'&&p.at(-1)[1]<176)
 assert.equal(paths.length,5)
 for(const path of paths){
   const s=path.at(-1)[1]
   const d=sys.leaves.find(o=>o.level==='E'&&o.x<0&&Math.abs(o.s-s)<.001)
   assert(d&&!clear(d.x,-s,'E')&&sys.set(d,true))
   sys.advance(1)
   traverse(path)
   assert(sys.set(d,false))
   sys.advance(1)
 }
 const guide=workingPassage({x:-3.70,y:-186.5,level:'E'})
 assert.deepEqual(guide.slice(1,3),port543.slice(0,2).reverse())
}finally{useDoorCollision(null)}

const meshes=[]
const bounds=new Box3(new Vector3(-7,-11,163),new Vector3(-2,-5,204))
for(const f of ['shell','after','fine-after','stern','fine-stern']){
 const raw=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   if((m.userData.name||m.parent?.userData.name||'').includes('.SaloonSlide.'))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const hit=(x,s,y,dy,length)=>new Raycaster(new Vector3(x,y,s),new Vector3(0,dy,0),0,length).intersectObjects(meshes,false)[0]
let probes=0
for(const [x,s,X,S] of [...port543,[-5.78,203.04]].slice(1).map(([X,S],i)=>[...port543[i].slice(0,2),X,S])){
 const n=Math.ceil(Math.hypot(X-x,S-s)/.04)
 for(let j=0;j<=n;j++)for(const d of [-.21,0,.21]){
   const u=x+(X-x)*j/n+(x===X?d:0),v=s+(S-s)*j/n+(s===S?d:0)
   const h=floor(u,-v,'E')
   const under=hit(u,v,h+.06,-1,.12),over=hit(u,v,h+.08,1,1.74)
   assert(under&&Math.abs(under.point.y-h)<(Math.min(Math.abs(v-N-.115),Math.abs(v-O-.115))<.061?.03:.015),[u,v,h,under?.point.y])
   assert(!over,[u,v,over?.object.name,over?.point.y])
   probes++
 }
}
// The transverse berth in study 367 covers part of the old D floor.
// Require shell.deck itself as structural support under that furniture.
const structure=meshes.filter(m=>m.userData.name==='shell.deck')
assert(structure.length)
// The old structural strip and the existing D floor inboard of it
// must remain one slab. The 74 mm E ceiling must not bisect it.
// Test the underside too, so no E ceiling hole can hide behind D trim.
let topCount=0,baseCount=0
for(let i=0;i<76;i++)for(let j=0;j<58;j++){
 const x=-6.673+.05*i,s=176.054+.05*j
 const h=floor(x,-s,'j'),z=floor(x,-s,'E')
 const layers=new Raycaster(new Vector3(x,h+.03,s),new Vector3(0,-1,0),0,.18).intersectObjects(structure,false)
 const faces=layers.filter(t=>t.face.normal.y>0&&t.point.y<h+.004)
 const underside=layers.filter(t=>t.face.normal.y<0&&t.point.y<h-.01)
 assert(faces.length===1&&Math.abs(faces[0].point.y-h)<.002,[x,s,faces.map(t=>t.point.y-h)])
 assert(underside.length===1&&Math.abs(underside[0].point.y-z-2.6232)<.002,[x,s,underside.map(t=>t.point.y-z)])
 topCount++
 if(x< -4.50&&s<178.01)continue
 const base=new Raycaster(new Vector3(x,z+.02,s),new Vector3(0,-1,0),0,.04).intersectObjects(structure,false)
 assert(base.some(t=>t.face.normal.y>0&&Math.abs(t.point.y-z)<.003),[x,s,z])
 baseCount++
}
console.log(trials,'walks,',probes,'E body positions,',topCount,'shared ceiling and D floor checks,',baseCount,'E floor checks')
