import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q,views,shortcuts,nav,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const d=sys.leaves.find(t=>t.gate504==='X170')
const {links,spaces,bulkheads:{M}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const gate=links.find(t=>t.id==='X170')
const wall=158.43,x=-3.6957
const near=(a,b,e=.0001)=>Math.abs(a-b)<e
assert.deepEqual(gate.spaces,['F106','F059'])
assert.deepEqual(gate.points,[['F',M,x,'l']])
assert.equal(links.filter(o=>o.kind==='bulkhead'&&o.points.some(([k,s])=>k==='F'&&near(s,M))).length,1)
assert.equal(links.find(t=>t.id==='X169').points[0][3],'ER')
const crossing=spaces.find(o=>o.id==='F106')
assert.deepEqual(crossing.box,[156.46,157.82,-6,6])
assert.equal(crossing.returnBox[1],M)
for(const [i,bank] of ['F056','F058'].entries()){
 const edge=links.find(l=>l.id==='X'+(1851+i))
 assert.deepEqual(edge.spaces,['F106',bank])
 assert.deepEqual(edge.points,[['F',157.39,i?6:-6,'l']])
}
assert(near(d.x,x)&&near(d.s,wall+.115)&&near(gate.width,.9144))
assert(d.level==='l'&&d.ux===1&&near(d.w,gate.width)&&near(d.h,1.9812)&&near(d.slide,1.0464))
const records=readFileSync('docs/spaces/doors32.csv','utf8').trim().split('\n').map(row=>row.split(','))
assert.deepEqual(records.filter(r=>r[6]==='X170').map(r=>r.slice(0,3)),[['1617','SaloonSlide','M bulkhead']])
const start=views[shortcuts.indexOf('FM504')]
assert(start&&near(start[1],x)&&start[5]==='l')
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(-8,-16,155),new Vector3(8,-9,160))
function add(m){
 if(!m.isMesh)return
 const name=m.userData.name||m.parent?.userData.name||''
 if(name.includes('.SaloonSlide.')){
    assert(sys.bind(moving,name,m.geometry,m.material))
    return
 }
 if(!bounds.intersectsBox(new Box3().setFromObject(m)))return
 m.geometry.boundsTree=new MeshBVH(m.geometry)
 m.raycast=acceleratedRaycast
 m.material.side=DoubleSide
 fixed.push(m)
}
for(const f of ['shell','after','fine-after']){
 const raw=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(add)
}
function ray(mesh,u,h,s,y,z,length){
 return new Raycaster(new Vector3(u,h,s),new Vector3(0,y,z),0,length).intersectObjects(mesh,false)[0]
}
function plate(u,present){
 for(const dir of [-1,1])for(const dx of [-.38,0,.38])for(const h of [.15,.88,1.59]){
    const hit=ray(moving.children,u+dx,d.z+h,wall-dir*.4,0,dir,.8)
    assert.equal(!!hit,present,[u,dx,h,dir])
 }
}
// Isolate this assembly in the shared sliding-door buffers. Check 54
// rigid poses including both stops. Rack teeth mesh with the fixed pinions.
function stroke(){
 const plate=[]
 for(const batch of moving.userData.doors)for(const {leaf,start,end} of batch.ranges){
   if(leaf===d)plate.push(...batch.original.subarray(start,end))
 }
 const part=new BufferGeometry()
 part.setAttribute('position',new Float32BufferAttribute(plate,3))
 part.computeBoundingBox()
 const {min,max}=part.boundingBox
 assert(near(min.x,x-.4932)&&near(max.x,x+.4932)&&near(min.y,d.z+.019))
 const parked=min.x-d.slide,clearance=x-d.w/2-(max.x-d.slide)
 assert(near(parked,-5.2353)&&near(clearance,.096))
 const bodies=fixed.filter(m=>!(m.userData.name||m.parent?.userData.name||'').includes('.SaloonGuide.buff'))
 const collisions=matrix=>bodies.filter(m=>m.geometry.boundsTree.intersectsGeometry(part,
    m.matrixWorld.clone().invert().multiply(matrix)))
 for(let i=0;i<=53;i++){
   const blocked=collisions(new Matrix4().makeTranslation(-d.slide*i/53,0,0))
   assert(!blocked.length,[i,...blocked.map(m=>m.userData.name)])
 }
 const inboard=collisions(new Matrix4().makeTranslation(d.slide,0,0))
 assert(inboard.length,'Revisit parking against the stair lining')
 return {parked,clearance}
}
let head=Infinity,count=0,walks=0
const step=(s,u=x)=>({x:u,y:-s,level:'l'})
const route=(path,guided=false)=>{
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const reverse of [true,false]){
   const points=(reverse?path.slice().reverse():path).map(([u,s])=>[u,s,'l'])
   const pos=step(points[0][1],points[0][0])
   assert(clear(pos.x,pos.y,'l'))
   if(guided){assert(sys.set(d,false));sys.advance(1)}
   let iterations=0,waiting=0
   while(points.length){
     const tick=stepRoute(pos,points,1/hz,speed,guided?sys:null)
     assert(!tick.blocked&&!tick.to&&++iterations<5000,JSON.stringify([pos,points]))
     if(tick.waiting)waiting++
     if(guided)sys.advance(1/hz)
   }
   if(guided)assert(waiting&&d.progress===1)
   walks++
 }
}

useDoorCollision(sys.blocks)
try{
 assert(clear(x,start[2],'l'))
 assert(sys.target({x,y:d.z+1.55,z:-start[2]},{x:0,z:-1},'l')===d)
 for(const dir of [-1,1])for(const eye of [1.15,1.65]){
   assert(sys.target({x,y:d.z+eye,z:d.s-dir*.42},{x:0,z:dir},'l')===d)
 }
 for(let j=291;j<750;j++){
   assert(!clear(-j/100,-wall,'l'))
   assert(!clear(j/100,-wall,'l'))
 }
 // Check the fixed stop at each former bypass.
 for(const u of [-6.78,3.6957,6.78])for(const h of [.1,1.15,1.65,1.86]){
   const hit=ray(fixed,u,floor(u,-wall,'l')+h,wall-.3,0,1,.6)
   assert(near(hit?.point.z,wall-.037,.001),'solid stop')
 }
 sys.sync(moving)
 plate(x,true)
 console.log('Parked stop',stroke())
 plate(x-d.slide,false)
 sys.set(d,true)
 sys.advance(.08)
 assert(d.shift>0&&d.shift<d.slide&&!clear(x,-wall,'l'))
 sys.advance(1)
 sys.sync(moving)
 assert(!d.angle&&near(d.shift,d.slide)&&near(x-d.ux*d.shift,-4.7421))
 plate(x,false)
 plate(x-d.slide,true)
 assert(!clear(x-d.slide,-d.s,'l'))
 assert(!sys.set(d,false,{x,y:d.z+1.41,z:wall}))
 const cover=ray(fixed,x,d.z+.08,d.s,-1,0,.16)
 const lintel=ray(fixed,x,d.z+.1,wall,1,0,2.2)
 assert(near(cover?.point.y,d.z+.018,.001)&&near(lintel?.point.y-cover.point.y,d.h,.001))
 for(const h of [.45,1.65,2.04]){
   const shaft=ray(fixed,x-d.w/2-.048,d.z+h,wall+.4,0,-1,.20)
   assert(near(shaft?.point.z,wall+.244+.017,.002))
 }
 for(const dx of [-.18,-.12,-.06,0,.06,.12,.18])for(let i=-32;i<=32;i++){
   const s=wall+i*.02,u=x+dx,h=floor(u,-s,'l')
   const foot=ray(fixed,u,h+.08,s,-1,0,.15)
   assert(near(foot?.point.y,h,.04),[u,s,h,foot?.point.y])
   const eye=1.65
   for(let j=0;j<9;j++){
      const a=j*Math.PI/4,r=j===8?0:.21
      const above=ray(fixed,u+r*Math.cos(a),foot.point.y+.08,s+r*Math.sin(a),1,0,3)
      const gap=above?.point.y-foot.point.y
      assert(gap>=eye+.17,[u,s,j,gap,above?.object.userData.name])
      head=Math.min(head,gap)
      count++
   }
 }
 // The roof was recessed, retaining the low lid over the turbine room.
 for(const u of [-5,-3,-1,1,3,5]){
    const low=ray(fixed,u,q.keel+10.40,157.3,1,0,1.6)
    const high=ray(fixed,u,q.keel+12.30,156.18,1,0,1.6)
    assert(near(low?.point.y,q.keel+11.21)&&near(high?.point.y,q.keel+13.55),[u,low?.point.y,high?.point.y])
    const beam=ray(fixed,u,q.keel+10.40,q.plant.limits[1]+54*.3048,1,0,1.6)
    assert(near(beam?.point.y,q.keel+10.93),[u,beam?.point.y])
 }
 for(let j=-135;j<=135;j++)for(const offset of [-.21,0,.21]){
    const u=j*.05,s=157.39+offset,z=floor(u,-s,'l')
    const deck=ray(fixed,u,z+.08,s,-1,0,.15)
    const ceiling=ray(fixed,u,z+.08,s,1,0,3)
    assert(near(deck?.point.y,z,.04)&&near(ceiling?.point.y,z+2.32,.04),[u,s,z,deck?.point.y,ceiling?.point.y])
 }
 for(const off of [-.21,-.15,-.07,0,.07,.15,.21])for(const bank of [-6.78,6.78]){
   route([[-1.85,162.60],[-1.85,163.32],[-3.58,163.32],[-3.58,159.21],
          [x+off,159.21],[x+off,157.39],[bank,157.39],[bank,144.105]],true)
 }
 assert(!clear(-x,-wall,'l'))
 assert(sys.set(d,false))
 sys.advance(1)
 sys.sync(moving)
 plate(x,true)
 assert(!clear(x,-wall,'l'))
}finally{useDoorCollision()}
console.log('M bulkhead',walks,'directed walks',count,'head probes',head,'minimum clearance')
