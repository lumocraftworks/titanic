// X149. Exercise the replacement in the existing assembly slot. The
// bulkhead plane and the aft face of a sliding door are different stations.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Box3,BufferGeometry,Float32BufferAttribute,Matrix4,DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {views,shortcuts,nav,clear,floor,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const d=sys.leaves.find(t=>t.gate333==='X149')
const {links,spaces,bulkheads:{D}}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const gate=links.find(t=>t.id==='X149')
const rows=readFileSync('docs/spaces/doors32.csv','utf8').split('\n').map(r=>r.split(','))
const x=-3.7846
const near=(a,b,e=.0001)=>Math.abs(a-b)<e
assert.deepEqual(gate.spaces,['F007','F011'])
assert.deepEqual(gate.points,[['F',D,x,'f']])
assert.deepEqual(rows.find(r=>r[0]==='1033').slice(6,9),['X149','F007 F011','Partial'])
assert(!rows.some(r=>r[0]==='1034'))
assert.equal(rows.find(r=>r[0]==='1035')[6],'X153')
assert(near(d.x,x)&&near(d.s,D+.115)&&near(gate.width,.9144))
assert(d.level==='f'&&d.ux===1&&near(d.w,gate.width)&&near(d.h,1.9812)&&near(d.slide,1.0464))
assert(evidence('F Deck · D bulkhead',d).items.some(([,text])=>text.includes('port offset')))
// Projection on E reaches the service reservation just inside the wall.
// Keep the control plate unplaced while this return remains provisional.
const shaftX=x-d.w/2-.048
const e=spaces.find(o=>o.id==='E053')
assert(e.box[0]<D+.244&&e.box[1]>D+.244&&e.box[2]<shaftX&&e.box[3]>shaftX)
const start=views[shortcuts.indexOf('DPORT333')]
assert(start&&near(start[1],x)&&start[5]==='f')
const fixed=[],moving=new Group()
const bounds=new Box3(new Vector3(-6,-13,19),new Vector3(-2.9,-9,23.3))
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
for(const f of ['shell','bridge','bridge-deck-lower','bridge-deck-main','fine-bridge','room-bridge-0','room-bridge-1']){
 const raw=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(add)
}
function ray(mesh,u,h,s,y,z,length){
 return new Raycaster(new Vector3(u,h,s),new Vector3(0,y,z),0,length).intersectObjects(mesh,false)[0]
}
function plate(u,present){
 for(const dir of [-1,1])for(const dx of [-.38,0,.38])for(const h of [.15,.88,1.9]){
    const hit=ray(moving.children,u+dx,d.z+h,D-dir*.4,0,dir,.8)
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
 assert(near(parked,-5.3242)&&near(clearance,.096))
 const bodies=fixed.filter(m=>!(m.userData.name||m.parent?.userData.name||'').includes('.SaloonGuide.buff'))
 const collisions=matrix=>bodies.filter(m=>m.geometry.boundsTree.intersectsGeometry(part,
    m.matrixWorld.clone().invert().multiply(matrix)))
 for(let i=0;i<=53;i++){
   const blocked=collisions(new Matrix4().makeTranslation(-d.slide*i/53,0,0))
   assert(!blocked.length,[i,...blocked.map(m=>m.userData.name)])
 }
 const forward=collisions(new Matrix4().makeScale(1,1,-1).setPosition(-d.slide,0,2*D))
 assert(forward.length,'Revisit the rejected forward slide after any change to the cabin return')
 return {parked,clearance}
}
let head=Infinity,count=0,walks=0
useDoorCollision(sys.blocks)
try{
 assert(clear(x,start[2],'f'))
 assert.equal(sys.target({x,y:d.z+1.56,z:-start[2]},{x:0,z:-1},'f'),d)
 for(const dir of [-1,1]){
   const eye={x,y:d.z+1.56,z:d.s-dir*.55}
   assert.equal(sys.target(eye,{x:0,z:dir},'f'),d)
 }
 sys.sync(moving)
 plate(x,true)
 console.log('Parked stop',stroke())
 plate(x-d.slide,false)
 assert(!clear(x,-D,'f'))
 sys.set(d,true)
 sys.advance(.08)
 assert(d.shift>0&&d.shift<d.slide&&!clear(x,-D,'f'))
 sys.advance(1)
 sys.sync(moving)
 assert(!d.angle&&near(d.shift,d.slide)&&near(x-d.ux*d.shift,-4.831))
 plate(x,false)
 plate(x-d.slide,true)
 assert(!clear(x-d.slide,-d.s,'f'))
 assert(!sys.set(d,false,{x,y:d.z+1.6,z:D}))
 const cover=ray(fixed,x,d.z+.08,d.s,-1,0,.16)
 const lintel=ray(fixed,x,d.z+.1,D,1,0,2.2)
 assert(near(cover?.point.y,d.z+.018,.001)&&near(lintel?.point.y-cover.point.y,d.h,.001))
 for(const h of [.45,1.65,2.04]){
   const shaft=ray(fixed,x-d.w/2-.048,d.z+h,D+.4,0,-1,.20)
   assert(near(shaft?.point.z,D+.244+.017,.002))
 }
 for(const dx of [-.18,-.12,-.06,0,.06,.12,.18]){
   const u=x+dx
   for(let i=-32;i<=32;i++){
      const s=D+i*.02,h=floor(u,-s,'f')
      const foot=ray(fixed,u,h+.08,s,-1,0,.15)
      assert(near(foot?.point.y,h,.04),[u,s,h,foot?.point.y])
      for(let j=0;j<9;j++){
         const a=j*Math.PI/4,r=j===8?0:.21
         const above=ray(fixed,u+r*Math.cos(a),foot.point.y+.08,s+r*Math.sin(a),1,0,3)
         const gap=above?.point.y-foot.point.y
         assert(gap>=1.82,[u,s,j,gap,above?.object.userData.name])
         head=Math.min(head,gap)
         count++
      }
   }
   for(const dir of [-1,1])for(const speed of [1,3,6]){
      const pos={x:u,y:-D+dir*.64,level:'f'}
      const n=Math.ceil(1.28/(.022*speed))
      for(let i=0;i<n;i++)walk(pos,1,0,dir===1?Math.PI:0,1.28/(travelSpeed(speed)*n),speed)
      assert(pos.level==='f'&&near(pos.x,u)&&near(pos.y,-D-dir*.64),[dx,dir,speed,pos.y])
      walks++
   }
 }
 sys.set(d,false)
 sys.advance(1)
 sys.sync(moving)
 plate(x,true)
 assert(!clear(x,-D,'f'))
}finally{useDoorCollision()}
console.log('D bulkhead',walks,'directed crossings',count,'head checks',head,'minimum clearance')
