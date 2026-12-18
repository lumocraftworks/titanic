// The aft escape is a cutaway. Prove the two meeting points separately.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,escapes,escapeAt,floor,clear,useDoorCollision,ladder} from './walk.js'
import {cutawayTitle,cutaway} from './escape52.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const {N,O,P}=atlas.bulkheads
// Keep the inferred transfer out of physical route totals. Revisit when a
// traced trunk and its watertight boundaries are fitted.
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const after=graph.filter(([,s,k])=>k==='ER'&&s>Math.round(10*O)&&s<10*P)
assert(after.length&&after.every(row=>row.slice(4).every(i=>graph[i][2]==='ER')))

const {base,top}=escapes.find(r=>r.id==='TAILEXIT')
const other=escapes.find(r=>r.id==='SHAFTEXIT')
assert(N < -other.base.y && -other.base.y < O && other.top.level==='E')
assert(O < -base.y && -base.y < P && base.level==='ER')
assert.equal(top.level,'C')
const [a,b,l,r]=atlas.spaces.find(v=>v.id==='C075').box
assert(a < -top.y && -top.y < b && l < top.x && top.x < r)
assert.equal(escapeAt({x:-5.78,y:-199.6,level:'E'}),undefined)
assert.match(cutawayTitle(escapeAt(base)),/steering/)
assert.match(cutawayTitle(escapeAt(top)),/return to After tunnel/)
assert(!ladder(top)&&!ladder(base))
const rise=cutaway(escapeAt(base),floor).rise
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const gate=sys.leaves.find(d=>d.label==='Bulkhead O')
const door=sys.leaves.find(d=>d.label==='Steering engines')
const lower=[[gate.x,O+.58,'ER'],[base.x,O+.58,'ER'],[base.x,-base.y,'ER']]
const upper=[[top.x,-top.y,'C'],[4.8,-top.y,'C'],[4.8,219.74,'C']]
const toDoor=[[top.x,-top.y,'C'],[door.x,-top.y,'C'],[door.x,213.56,'C']]
let walks=0
function bothWays(line){
 for(const reverse of [false,true])for(const speed of [1,3,6]){
   const steps=reverse?[...line].reverse():line.slice()
   const [x,s,level]=steps.shift(),pos={x,y:-s,level}
   for(let i=0;steps.length&&i<1600;i++){
     const res=stepRoute(pos,steps,i%2?.016:.08,speed)
     assert(!res.blocked,JSON.stringify({pos,next:steps[0],speed}))
   }
   assert.equal(steps.length,0)
   walks++
 }
}
useDoorCollision(sys.blocks)
try{
 assert(!clear(gate.x,-gate.s,'ER')&&!clear(door.x,-door.s,'C'))
 bothWays(lower)
 bothWays(upper)
 sys.set(door,true)
 sys.advance(1)
 assert(!clear(gate.x,-gate.s,'ER'))
 bothWays(toDoor)
}finally{useDoorCollision(null)}

const bounds=new Box3(new Vector3(.5,-25,194),new Vector3(5.3,1,220))
const meshes=[]
for(const name of ['shell','after','fine-after','stern','fine-stern']){
 const buf=readFileSync('dist/form/'+name+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   meshes.push(o)
 })
}
function ray(x,s,h,dir,limit){
 const sight=new Raycaster(new Vector3(x,h,s),new Vector3(0,dir,0),0,limit)
 sight.firstHitOnly=true
 return sight.intersectObjects(meshes,false)[0]
}
for(const {x,y,level} of [base,top]){
 const h=floor(x,y,level)
 let min=Infinity
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const u=x+i*.08,v=-y+j*.08
   const foot=ray(u,v,h+.05,-1,.10),head=ray(u,v,h+.05,1,5)
   assert(foot&&Math.abs(foot.point.y-h)<.02,[u,v,h,foot?.point.y])
   assert(head&&head.point.y-h>1.85,[u,v,h,head?.point.y,head?.object.userData.name])
   min=Math.min(min,head.point.y-h)
 }
 console.log(level,'49 samples, min clear height',min)
}
console.log(walks,'walks with O shut, total rise',rise)
