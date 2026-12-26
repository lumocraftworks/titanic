import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {views,shortcuts,nav,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const d=sys.leaves.find(t=>t.gate500==='X175')
const {links,spaces,bulkheads:{N}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const gate=links.find(t=>t.id==='X175')
const x=-3.7338
const near=(a,b,e=.0001)=>Math.abs(a-b)<e
assert.deepEqual(gate.spaces,['F059','F064'])
assert.deepEqual(gate.points,[['F',N,x,'l']])
assert.equal(links.filter(o=>o.kind==='bulkhead'&&o.points.some(([k,s])=>k==='F'&&near(s,N))).length,1)
assert.equal(links.find(t=>t.id==='X174').points[0][0],'Orlop')
for(const id of gate.spaces)assert(spaces.find(v=>v.id===id).box.includes(N))
assert(near(d.x,x)&&near(d.s,N-.115)&&near(gate.width,.9144))
assert(d.level==='l'&&d.ux===-1&&near(d.w,gate.width)&&near(d.h,1.9812)&&near(d.slide,1.0464))
const records=readFileSync('docs/spaces/doors32.csv','utf8').trim().split('\n').map(row=>row.split(','))
assert.deepEqual(records.filter(r=>r[6]==='X175').map(r=>r.slice(0,3)),[['1616','SaloonSlide','N bulkhead']])
const start=views[shortcuts.indexOf('NPORT500')]
assert(start&&near(start[1],x)&&start[5]==='l')
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(-6,-14,176),new Vector3(5,-9,179))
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
    const hit=ray(moving.children,u+dx,d.z+h,N-dir*.4,0,dir,.8)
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
 const parked=max.x+d.slide,clearance=min.x+d.slide-(x+d.w/2)
 assert(near(parked,-2.1942)&&near(clearance,.096))
 const bodies=fixed.filter(m=>!(m.userData.name||m.parent?.userData.name||'').includes('.SaloonGuide.buff'))
 const collisions=matrix=>bodies.filter(m=>m.geometry.boundsTree.intersectsGeometry(part,
    m.matrixWorld.clone().invert().multiply(matrix)))
 for(let i=0;i<=53;i++){
   const blocked=collisions(new Matrix4().makeTranslation(d.slide*i/53,0,0))
   assert(!blocked.length,[i,...blocked.map(m=>m.userData.name)])
 }
 const outboard=collisions(new Matrix4().makeTranslation(-d.slide,0,0))
 assert(outboard.length,'Revisit parking against the outboard lining')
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
 assert(sys.target({x,y:d.z+1.55,z:-start[2]},{x:0,z:1},'l')===d)
 for(const dir of [-1,1])for(const eye of [1.15,1.65]){
   assert(sys.target({x,y:d.z+eye,z:d.s-dir*.42},{x:0,z:dir},'l')===d)
 }
 for(let j=291;j<433;j++){
   assert(!clear(-j/100,-N,'l'))
   assert(!clear(j/100,-N,'l'))
 }
 // These two end stops are deliberately retained on starboard.
 for(const [s,dir] of [[177.56,1],[177.70,-1]])for(const u of [3.18,3.73,4.04])for(const h of [.1,1.15,1.65,1.86]){
   const hit=ray(fixed,u,floor(u,-s,'l')+h,s-dir*.3,0,dir,.6)
   assert(near(hit?.point.z,s-dir*.037,.001),'solid starboard face')
 }
 sys.sync(moving)
 plate(x,true)
 console.log('Parked stop',stroke())
 plate(x+d.slide,false)
 sys.set(d,true)
 sys.advance(.08)
 assert(d.shift>0&&d.shift<d.slide&&!clear(x,-N,'l'))
 sys.advance(1)
 sys.sync(moving)
 assert(!d.angle&&near(d.shift,d.slide)&&near(x-d.ux*d.shift,-2.6874))
 plate(x,false)
 plate(x+d.slide,true)
 assert(!clear(x+d.slide,-d.s,'l'))
 assert(!sys.set(d,false,{x,y:d.z+1.41,z:N}))
 const cover=ray(fixed,x,d.z+.08,d.s,-1,0,.16)
 const lintel=ray(fixed,x,d.z+.1,N,1,0,2.2)
 assert(near(cover?.point.y,d.z+.018,.001)&&near(lintel?.point.y-cover.point.y,d.h,.001))
 for(const h of [.45,1.65,2.04]){
   const shaft=ray(fixed,x+d.w/2+.048,d.z+h,N-.4,0,1,.20)
   assert(near(shaft?.point.z,N-.244-.017,.002))
 }
 for(const dx of [-.18,-.12,-.06,0,.06,.12,.18])for(let i=-32;i<=32;i++){
   const s=N+i*.02,u=x+dx,h=floor(u,-s,'l')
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
 for(const off of [-.21,-.15,-.07,0,.07,.15,.21]){
   route([[-1.85,162.60],[-1.85,163.32],[-3.58,163.32],[-3.58,176.61],
          [x+off,176.61],[x+off,178.63],[-3.58,178.63],[-3.58,181.42],
          [-1.85,181.42],[-1.85,181.72]],true)
 }
 assert(!clear(-x,-N,'l'))
 assert(sys.set(d,false))
 sys.advance(1)
 sys.sync(moving)
 plate(x,true)
 assert(!clear(x,-N,'l'))
}finally{useDoorCollision()}
console.log('N bulkhead',walks,'directed walks',count,'head probes',head,'minimum clearance')
