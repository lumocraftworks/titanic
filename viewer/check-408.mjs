// Inspect the delivered side-wall wardrobes with the original settees in place.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BufferGeometry,Float32BufferAttribute,Group,Matrix4,Scene,PerspectiveCamera,Raycaster,Vector3} from 'three'
import {MeshBVH} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,p,nav,useDoorCollision,clear} from './walk.js'
import {doorSystem} from './doors.js'
import {mirrorPool} from './mirror220.js'
import {stepRoute} from './promenade.js'

const sys=doorSystem(nav.leaves,[],nav.obstacles)
const group=new Group(),plates=group.userData.plates220=new Set()
const cabinets=sys.leaves.filter(d=>d.study===408)
assert.deepEqual(cabinets.map(d=>d.label).sort(),['B-36 wardrobe','B-37 wardrobe'])
const fixtures=[]
for(const key of ['bridge','fine-bridge','room-bridge-392-8']){
 const b=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   if(!/\.ForwardLeaf\.|\.GlassPress392\.|\.Wardrobe392\.|\.Settee386\.|\.Accommodation.Sofa.B\./.test(name))return
   const geo=o.geometry.clone().applyMatrix4(o.matrixWorld)
   plates.add(name)
   if(sys.bind(group,name,geo,o.material))return
   fixtures.push([name.includes('.Wardrobe392.')?'Wardrobe':'Sofa',(geo.index?geo.toNonIndexed():geo).attributes.position.array])
 })
}
function geometry(v,count){
 if(count)assert.equal(v.length,9*count)
 else assert(v.length>=9*304)
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(v,3))
 geo.boundsTree=new MeshBVH(geo)
 return geo
}
function measure(a,b,transform=new Matrix4()){
 return a.boundsTree.closestPointToGeometry(b,transform).distance
}
function hinge(d,i){
 return new Matrix4().makeTranslation(d.hx,0,d.hs)
   .multiply(new Matrix4().makeRotationY(d.turn*i*Math.PI/360))
   .multiply(new Matrix4().makeTranslation(-d.hx,0,-d.hs))
}
function moving(d,count){
 const vertices=[]
 for(const {ranges,original} of group.userData.doors)for(const r of ranges)
   if(r.leaf===d)vertices.push(...original.subarray(r.start,r.end))
 return geometry(vertices,count)
}
function fixed([,kind,x,s,w,h],count){
 const vertices=[]
 for(const [type,v] of fixtures)if(type===kind)for(let i=0;i<v.length;i+=9){
   const u=(v[i]+v[i+3]+v[i+6])/3,t=(v[i+2]+v[i+5]+v[i+8])/3
   if(Math.abs(u-x)<w/2+.045&&Math.abs(t-s)<h/2+.045)vertices.push(...v.subarray(i,i+9))
 }
 return geometry(vertices,count)
}
useDoorCollision(sys.blocks)
const camera=new PerspectiveCamera(68,1,.035,60),ray=new Raycaster()
const renderer={shadowMap:{needsUpdate:false},getRenderTarget(){},setRenderTarget(){},render(){}}
let walks=0,reflections=0
for(const d of cabinets){
 const name=d.label.split(' ')[0],hand=Math.sign(d.x)
 const entrance=sys.leaves.find(o=>o.label===name&&o.family==='ForwardLeaf')
 const fit=kind=>[...nav.fit392,...nav.forwardFit].find(r=>r[0]===name&&r[1]===kind)
 const cupboard=fit('Wardrobe'),[,,x,s,w,h]=cupboard
 assert.equal(h,.0254*26)
 assert.deepEqual([x,s,w,Math.abs(d.ux),d.us,d.turn],[hand*6.543,45.04,.51,0,1,-hand])
 const [, ,sx,ss,sw,sh]=fit('Sofa')
 assert(Math.abs(sx-hand*6.44)<1e-5&&Math.abs(ss-43.67)<1e-5&&sw===.59&&sh===1.95)
 const [,,,l,r]=nav.forwardCabins.find(r=>r[0]===name)
 assert(Math.abs((hand>0?r:-l)-.042-Math.abs(x)-w/2-.01)<1e-5)
 assert(!clear(x,-s,'B'))
 const body=fixed(cupboard,496),sofa=fixed(fit('Sofa'),896),glass=moving(d,124),entry=moving(entrance)
 assert(measure(body,sofa)>.078)
 for(let i=0;i<=180;i++){
   const panel=hinge(d,i),door=hinge(entrance,i)
   assert(measure(sofa,glass,panel)>.109,name)
   assert(measure(body,glass,panel)>.002,name)
   assert(measure(body,entry,door)>1.97,name)
 }
 const [,,,ds]=fit('Dresser'),[,,,bs]=fit('Basin')
 const plate=nav.mirrors220.find(m=>m.hinge===d.label)
 const dresser=nav.mirrors220.find(m=>m.family==='Single dresser'&&Math.sign(m.center[0])===hand&&Math.abs(m.center[2]-ds)<1e-5)
 assert(dresser.center[2]-dresser.width/2-plate.center[2]-plate.width/2>.015)
 assert.equal(plate.normal[0],-hand)
 const room=new Scene(),manager={live:new Map([['test',group]])}
 const pool=mirrorPool(room,[plate],manager,renderer)
 sys.set(entrance,true)
 sys.advance(1)
 const X=hand*5.45
 for(const open of [false,true]){
   if(open){
     sys.set(d,true)
     for(let i=0;i<=90;i++){
       if(i)sys.advance(1/270)
       sys.sync(group)
       assert(clear(X,-s,'B'))
       const rot=new Matrix4().makeRotationY(d.angle),pivot=new Vector3(d.hx,0,d.hs)
       const n=new Vector3(...plate.normal).applyMatrix4(rot)
       const center=new Vector3(...plate.center).sub(pivot).applyMatrix4(rot).add(pivot)
       camera.position.copy(center).addScaledVector(n,.56)
       camera.lookAt(center)
       pool.update(camera,true,false)
       const face=room.children[0]
       assert(face?.visible&&face.position.distanceTo(center)<.00061)
       ray.set(face.position,n.negate())
       const hit=ray.intersectObjects(group.children,false).find(v=>v.object.name===plate.owner)
       assert(hit&&Math.abs(hit.distance-.0006)<.00001,name)
       reflections++
     }
     assert(Math.abs(d.angle)>1.57&&sys.blocks(d.hx+d.dx*.5,d.hs+d.ds*.5,'B'))
   }
   for(const height of [p.seated,p.standing]){
     const eye=new Vector3(X,floor(X,-s,'B')+height,s)
     assert.equal(sys.target(eye,new Vector3(hand,0,0),'B'),d)
   }
   for(const speed of [1,3,6])for(const back of [true,false])for(const basin of [true,false]){
     const path=[[entrance.x,entrance.s-.42,'B']]
     if(basin)path.push([entrance.x,ds,'B'],[hand*5.30,ds,'B'],[hand*5.30,bs,'B'])
     else path.push([entrance.x,s,'B'],[X,s,'B'])
     if(back)path.reverse()
     const [u,t]=path.shift(),pos={x:u,y:-t,level:'B'}
     for(let i=0;path.length&&i<500;i++){
       const r=stepRoute(pos,path,i%2?.016:.08,speed,sys)
       assert(!r.blocked,JSON.stringify({name,pos,speed,back,open,basin}))
     }
     assert(!path.length)
     walks++
   }
 }
 manager.live.clear()
 pool.update(camera,true,false)
 assert(!room.children.length)
 sys.set(d,false)
 sys.set(entrance,false)
 sys.advance(1)
}
useDoorCollision(null)
console.log('408 · B-36 and B-37 side-wall wardrobes,',walks,'walks,',reflections,'moving mirror checks')
