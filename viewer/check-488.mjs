import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {views,shortcuts,nav,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {eye488} from './headroom488.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const d=sys.leaves.find(t=>t.gate488==='X147')
const {links,spaces,bulkheads:{C}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const gate=links.find(t=>t.id==='X147')
const x=-3.7846
const near=(a,b,e=.0001)=>Math.abs(a-b)<e
assert.deepEqual(gate.spaces,['F003','F007'])
assert.deepEqual(gate.points,[['F',C,x,'f']])
assert.equal(links.filter(o=>o.kind==='bulkhead'&&o.points.some(([k,s])=>k==='F'&&near(s,C))).length,1)
assert.deepEqual(links[1161].spaces,['F008','F093'])
assert.deepEqual(spaces.find(o=>o.id==='F093').box,[C,7.41,-3.165,3.52])
assert(near(d.x,x)&&near(d.s,C-.115)&&near(gate.width,.9144))
assert(d.level==='f'&&d.ux===-1&&near(d.w,gate.width)&&near(d.h,1.6764)&&near(d.slide,1.0464))
const records=readFileSync('docs/spaces/doors32.csv','utf8').trim().split('\n').map(row=>row.split(','))
assert.deepEqual(records.filter(r=>r[6]==='X147').map(r=>r.slice(0,3)),[['1605','SaloonSlide','C bulkhead']])
const start=views[shortcuts.indexOf('CPORT488')]
assert(start&&near(start[1],x)&&start[5]==='f')
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(-6,-12,5),new Vector3(5,-8,8))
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
for(const f of ['shell','well','fine-well']){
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
    const hit=ray(moving.children,u+dx,d.z+h,C-dir*.4,0,dir,.8)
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
 assert(near(parked,-2.245)&&near(clearance,.096))
 const bodies=fixed.filter(m=>!(m.userData.name||m.parent?.userData.name||'').includes('.SaloonGuide.buff'))
 const collisions=matrix=>bodies.filter(m=>m.geometry.boundsTree.intersectsGeometry(part,
    m.matrixWorld.clone().invert().multiply(matrix)))
 for(let i=0;i<=53;i++){
   const blocked=collisions(new Matrix4().makeTranslation(d.slide*i/53,0,0))
   assert(!blocked.length,[i,...blocked.map(m=>m.userData.name)])
 }
 const outboard=collisions(new Matrix4().makeTranslation(-d.slide,0,0))
 assert(outboard.length,'Revisit parking against the forward cabin bank')
 return {parked,clearance}
}
let head=Infinity,count=0,walks=0
const step=(s,u=x)=>({x:u,y:-s,level:'f'})
const route=(path,guided=false)=>{
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const reverse of [true,false]){
   const points=(reverse?path.slice().reverse():path).map(([u,s])=>[u,s,'f'])
   const pos=step(points[0][1],points[0][0])
   assert(clear(pos.x,pos.y,'f'))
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
 assert(clear(x,start[2],'f'))
 assert(sys.target({x,y:d.z+1.55,z:-start[2]},{x:0,z:1},'f')===d)
 for(const dir of [-1,1])for(const eye of [1.15,1.65]){
   assert(sys.target({x,y:d.z+eye,z:d.s-dir*.42},{x:0,z:dir},'f')===d)
 }
 // Both direct alleys terminate at C. The route to the mail stair from
 // the port landing remains usable with the door shut.
 for(let j=-493;j<490;j++)assert(!clear(j/100,-C,'f'),j)
 for(const dir of [-1,1])for(const u of [3.85,4.23,4.61])for(const h of [.1,1.15,1.65,1.86]){
   const hit=ray(fixed,u,floor(u,-C,'f')+h,C-dir*.3,0,dir,.6)
   assert(near(hit?.point.z,C-dir*.037,.001),'solid starboard face')
 }
 const mail=[[4.23,13.21],[6,13.21]]
 route([[-4.43,9.55],[-4.43,7.02],[4.23,7.02],...mail])
 sys.sync(moving)
 plate(x,true)
 console.log('Parked stop',stroke())
 plate(x+d.slide,false)
 sys.set(d,true)
 sys.advance(.08)
 assert(d.shift>0&&d.shift<d.slide&&!clear(x,-C,'f'))
 sys.advance(1)
 sys.sync(moving)
 assert(!d.angle&&near(d.shift,d.slide)&&near(x-d.ux*d.shift,-2.7382))
 plate(x,false)
 plate(x+d.slide,true)
 assert(!clear(x+d.slide,-d.s,'f'))
 assert(!sys.set(d,false,{x,y:d.z+1.41,z:C}))
 const cover=ray(fixed,x,d.z+.08,d.s,-1,0,.16)
 const lintel=ray(fixed,x,d.z+.1,C,1,0,2.2)
 assert(near(cover?.point.y,d.z+.018,.001)&&near(lintel?.point.y-cover.point.y,d.h,.001))
 for(const h of [.45,1.65,2.04]){
   const shaft=ray(fixed,x+d.w/2+.048,d.z+h,C-.4,0,1,.20)
   assert(near(shaft?.point.z,C-.244-.017,.002))
 }
 // The passage must connect both sides without entering the No. 3 hatch.
 const no3=readFileSync('docs/spaces/clearances.csv','utf8').split('\n').find(l=>l.startsWith('X123,No. 3,F,')).split(',')
 assert.equal(no3[3],'F090')
 assert(near(+no3[5]-7.447,.0242))
 for(const s of [6.81,7.02,7.23])for(let j=0;j<=90;j++){
   const u=-4.43+8.66*j/90,h=floor(u,-s,'f')
   const foot=ray(fixed,u,h+.08,s,-1,0,.15)
   const high=ray(fixed,u,h+.08,s,1,0,2.4)
   assert(near(foot?.point.y,h,.02)&&high?.point.y-h>1.82,[u,s])
 }
 // Check standing and seated eye rules across the low lintel.
 assert.equal(eye488(step(C),1.65),1.41)
 assert.equal(eye488(step(C+1),1.65),1.65)
 for(const dx of [-.18,-.12,-.06,0,.06,.12,.18])for(let i=-32;i<=32;i++){
   const s=C+i*.02,u=x+dx,h=floor(u,-s,'f')
   const foot=ray(fixed,u,h+.08,s,-1,0,.15)
   assert(near(foot?.point.y,h,.04),[u,s,h,foot?.point.y])
   const pos=step(s,u)
   const eye=eye488(pos,1.65)
   assert.equal(eye488(pos,1.15),1.15)
   assert.equal(eye488({...pos,level:'g'},1.65),1.65)
   assert(eye>=1.41&&eye<=1.65)
   for(let j=0;j<9;j++){
      const a=j*Math.PI/4,r=j===8?0:.21
      const above=ray(fixed,u+r*Math.cos(a),foot.point.y+.08,s+r*Math.sin(a),1,0,3)
      const gap=above?.point.y-foot.point.y
      assert(gap>=eye+.17,[u,s,j,gap,above?.object.userData.name])
      head=Math.min(head,gap)
      count++
   }
 }
 for(const lane of [6.98,7.02,7.06]){
   const cross=[[4.23,-1.41],[4.23,-.30],[-4.43,-.30],[-4.43,5.88],[x,5.88],[x,lane]]
   route([...cross,[4.23,lane],...mail],true)
   route([...cross,[-4.43,lane],[-4.43,9.55]])
 }
 assert(sys.set(d,false))
 sys.advance(1)
 sys.sync(moving)
 plate(x,true)
 assert(!clear(x,-C,'f'))
}finally{useDoorCollision()}
console.log('C bulkhead',walks,'directed walks',count,'head probes',head,'minimum clearance')
