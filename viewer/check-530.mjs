// Plate V baggage return. Inspect both longitudinal seams and the real leaf.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,Vector3,Group,DoubleSide,Raycaster} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,walk,useDoorCollision,travelSpeed,zone,floor,clear,views,shortcuts} from './walk.js'
import {stepRoute} from './promenade.js'
import {doorSystem} from './doors.js'
const Z=-16.30,S=17.32,sys=doorSystem(nav.leaves,[],nav.obstacles)
const door=sys.leaves.find(d=>d.gate530==='X1085')
assert(door&&door.across==='Mail'&&door.level==='Baggage'&&door.turn===1)
assert(Math.abs(door.hs-(S-.474))<.001&&door.hx===.025&&door.w===.94)
assert.deepEqual(views[shortcuts.indexOf('MAIL530')].slice(1,3),[-1.68,-S])
assert.equal(zone(1,-S,'Mail'),'Orlop · Mail bags and parcels · shared space')
assert.equal(floor(.2,-S,'Mail'),floor(-.2,-S,'Baggage'))
assert.deepEqual(nav.mail530,[[-4.02,S,'Baggage'],[2.4,S,'Mail'],[2.4,14.92,'Mail'],[4.88,14.92,'Mail']])
const moving=new Group(),still=[]
const bounds=new Box3(new Vector3(-5,-17,13),new Vector3(6,-13,22))
function index(o){
 const name=o.userData.name||o.parent?.userData.name
 if(name?.includes('.MailLeaf530.')){
    assert(sys.bind(moving,name,o.geometry,o.material))
    return
 }
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
 o.raycast=acceleratedRaycast
 still.push(o)
}
for(const region of ['shell','well','fine-well','bridge','fine-bridge']){
 const bytes=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(o.isMesh&&bounds.intersectsBox(new Box3().setFromObject(o)))index(o)
 })
}
assert.deepEqual(moving.children.map(o=>o.name.split('.').at(-1)).sort(),['buff','iron','port'])
const fixed=(x,s,h,dx,ds,dz,len)=>new Raycaster(new Vector3(x,Z+h,s),new Vector3(dx,dz,ds),0,len).intersectObjects(still,false)[0]
const near=(result,t)=>assert(result&&Math.abs(result.distance-t)<.004,JSON.stringify([result?.distance,t,result?.object.userData.name]))
let sections=0,sweeps=0,trips=0,guided=0
// A room above cargo, bounded independently on each side of the opening.
for(let j=0;j<=40;j++){
 const s=13.55+j*.20
 for(const x of [-3.40,-3.32,-.17,.17,4,4.09]){
   if(x>4.02&&s>=15.90&&s<=18.34)continue
   near(fixed(x,s,.8,0,0,-1,1),.8)
   near(fixed(x,s,.8,0,0,1,2),(x< -3.34||x>4.02?2.2:2.05)-.8)
   sections++
 }
}
for(const [x,sign] of [[-3.34,-1],[4.02,1]]){
 for(const s of [13.57,14.92,19.94,21.7]){
   for(const h of [.09,.95,1.88]){
     assert(!fixed(x-sign*.20,s,h,sign,0,0,.40))
     sections++
   }
   near(fixed(x+sign*.18,s,2.115,-sign,0,0,.22),.14)
 }
}
for(const s of [16.1,17.32,18.1])for(const h of [.2,1.25,1.9]){
 near(fixed(3.82,s,h,1,0,0,.42),.20)
 assert(!clear(3.95,-s,'Mail'))
}
for(const x of [-2.9,-.3,.3,3.7])for(const h of [.18,1.8]){
 near(fixed(x,13.78,h,0,-1,0,.35),.30)
 near(fixed(x,21.52,h,0,1,0,.35),.30)
}
for(const sign of [-1,1]){
 near(fixed(-.04,S,1.2,0,sign,0,.6),.46)
 near(fixed(.04,S,1.2,0,sign,0,.6),.50)
 for(const s of [14,16.6,18,21.6])near(fixed(.42*sign,s,1,-sign,0,0,.5),.385)
}
near(fixed(-.04,S,1,0,0,1,1),.945)
function inspect(){
 sys.sync(moving)
 const box=new Box3().setFromObject(moving,true)
 assert(box.min.y>Z&&box.max.y<Z+1.975&&box.min.z>S-.57&&box.max.z<S+.5,
   JSON.stringify(box))
 // Check moving surfaces against the jamb, rebates and lintel.
 for(const m of moving.children){
   const p=m.geometry.attributes.position
   for(let i=0;i<p.count;i++){
     const x=p.getX(i),a=Math.abs(p.getZ(i)-S),h=p.getY(i)-Z
     assert(Math.abs(x)>.055||a<.50,JSON.stringify({x,a,h}))
     assert(!(x< -.025&&x> -.054&&(a>.46||h>1.945)),JSON.stringify({x,a,h}))
   }
 }
 sweeps++
}
const eye=(p,h=1.65)=>({x:p.x,y:Z+h,z:-p.y})
const aim=(p,h)=>assert.equal(sys.target(eye(p,h),{x:-Math.sign(p.x),z:0},p.level),door)
const go=(p,x,s,level,speed,hz)=>{
 const dx=x-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time*hz)
 for(let i=0;i<n;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),time/n,speed))
 assert(p.level===level&&Math.hypot(x-p.x,s+p.y)<.001&&clear(p.x,p.y,level),JSON.stringify({p,x,s,level}))
}
useDoorCollision(sys.blocks)
try{
 inspect()
 for(const sign of [-1,1]){
   const p={x:sign*1.68,y:-S,level:sign<0?'Baggage':'Mail'}
   for(const h of [1.15,1.65])aim(p,h)
   const closed={...p}
   walk(closed,1,0,-sign*Math.PI/2,2.6/travelSpeed(6),6)
   assert(sign*closed.x>.18&&closed.level===p.level)
   assert(!sys.prepare(p,-sign*3.2,0))
   for(let i=0;i<42;i++){sys.advance(1/100);inspect()}
   assert(door.progress===1&&sys.prepare(p,-sign*3.2,0))
   assert(door.dx>.999&&Math.abs(door.ds)<.001)
   go(p,-p.x,S,sign<0?'Mail':'Baggage',6,30)
   aim(p)
   assert(sys.set(door,false,eye(p)))
   for(let i=0;i<42;i++){sys.advance(1/100);inspect()}
   assert(!clear(0,-S,'Mail')&&!clear(0,-S,'Baggage'))
   guided++
 }
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const sign of [-1,1])for(const off of [-.12,0,.12]){
   const p={x:sign*1.68,y:-S-off,level:sign<0?'Baggage':'Mail'}
   aim(p)
   assert(sys.set(door,true,eye(p)))
   sys.advance(1)
   go(p,-p.x,S+off,sign<0?'Mail':'Baggage',speed,hz)
   assert(sys.set(door,false,eye(p)))
   sys.advance(1)
   trips++
 }
 assert(sys.set(door,true))
 sys.advance(1)
 const link=[[-7.06,9.64,'g'],[-4.02,9.64,'Baggage'],...nav.mail530,[4.88,18.65,'g']]
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const route of [link,[...link].reverse()]){
   const [x,s,level]=route[0],p={x,y:-s,level}
   for(const [u,v,k] of route.slice(1))go(p,u,v,k,speed,hz)
   trips++
   sys.set(door,false)
   sys.advance(1)
   const plan=route.slice(1),guidedPos={x,y:-s,level}
   let ticks=0,wait=0
   while(plan.length){
     const r=stepRoute(guidedPos,plan,1/hz,speed,sys)
     assert(++ticks<3000&&!r.blocked&&!r.to,JSON.stringify({guidedPos,plan,r}))
     if(r.waiting)wait++
     sys.advance(1/hz)
   }
   assert((speed===1||wait>0)&&door.progress===1)
   guided++
 }
}finally{useDoorCollision(null)}
console.log('X1085 port baggage through mail',{trips,sweeps,guided,sections})
if(!process.argv.includes('--geometry530')){
 const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
 const gate=atlas.links.find(g=>g.id===door.gate530)
 assert.deepEqual(gate.spaces,['Orlop004','Orlop005'])
 assert.equal(gate.kind,'door')
 assert.equal(gate.width,door.w)
 assert.equal(gate.points.length,1)
 const [[deck,s,x,k]]=gate.points
 assert(deck==='Orlop'&&k==='Baggage'&&Math.abs(s-S)<.001&&Math.abs(x)<.001)
 // The second boundary is an open return around the postal flight.
 const edge=atlas.links.find(g=>g.id==='X1861')
 assert.equal(edge.kind,'open edge')
 assert.deepEqual(edge.spaces,['Orlop005','Orlop007'])
 assert.deepEqual(edge.points,[['Orlop',14.92,4.02,'Mail'],['Orlop',19.94,4.02,'Mail']])
 assert(!sys.leaves.some(d=>d.gate530===edge.id))
 const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
 const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
 assert(root>=0)
 const joined=new Set([root])
 for(const i of joined)for(const n of graph[i].slice(4))joined.add(n)
 const crossings=[]
 for(const i of joined){
   const [x,s,k]=graph[i]
   if(k!=='Baggage')continue
   for(const n of graph[i].slice(4)){
     const [u,t,h]=graph[n]
     if(h!=='Mail')continue
     const pos=x===u?(s+t)/2:s+(t-s)*(-x)/(u-x)
     assert(x<=0&&u>=0&&Math.abs(pos/10-S)<.46)
     assert(graph[n].slice(4).includes(i))
     crossings.push([i,n])
   }
 }
 assert(crossings.length,'missing direct X1085 route')
 console.log('Reciprocal X1085 survey edges',crossings.length)
 const rooms=JSON.parse(readFileSync('docs/spaces/lower-access.json'))
 for(const id of ['Orlop004','Orlop005','Orlop007'])assert.equal(rooms.find(r=>r.id===id).survey,'Main route group')
}
