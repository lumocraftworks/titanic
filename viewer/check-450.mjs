// Landing, door arcs, basin mounts and return walks on both hands of the E spiral.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,walk,floor,travelSpeed,useDoorCollision,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const meshes=new Map(),group=new Group()
for(const region of ['shell','bow','fine-bow']){
 const b=readFileSync('dist/form/'+region+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh||!/(\.LowerLeaf\.|\.CrewBasin450\.|\.WashSeat450\.|^shell\.(chalk|deck)$)/.test(name))return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,g,o.material))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   meshes.set(name,o)
 })
}
let probes=0,walks=0
const near=(a,b,t=.0015)=>assert(Math.abs(a-b)<t,[a,b])
function hit(name,x,s,y,dx,ds,dy,expected){
 const m=meshes.get(name)
 assert(m,name)
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,ds),0,expected+.02)
 ray.firstHitOnly=true
 near(ray.intersectObject(m,false)[0]?.distance,expected)
 probes++
}
function walkRoute(door,route,speed,reverse){
 const points=route.slice()
 if(reverse)points.reverse()
 const [x,s]=points.shift(),p={x,y:-s,level:'E'}
 assert(clear(x,-s,'E'))
 for(const [u,v] of points){
   if((p.x-door.x)*(u-door.x)<0){
     assert(!clear(door.x,-door.s,'E'))
     assert(sys.set(door,true))
     sys.advance(1)
   }
   const dx=u-p.x,dy=-v-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(t*30)
   for(let i=0;i<n;i++)assert(!walk(p,1,0,Math.atan2(dx,dy),t/n,speed))
   near(p.x,u);near(-p.y,v)
   assert(p.level==='E'&&clear(p.x,p.y,'E'))
 }
 assert(sys.set(door,false))
 sys.advance(1)
 walks++
}

const access=readFileSync('docs/spaces/access.csv','utf8').split('\n')
assert.equal(nav.wash450.length,2)
useDoorCollision(sys.blocks)
let closest=Infinity
try{
 for(const [i,[k,X,S,w,d,kind]] of nav.wash450.entries()){
   const hand=i?1:-1,x=hand*3.69,s=-11.14
   const label='E Deck · '+(i?'Starboard':'Port')+' crew wash place'
   const door=sys.leaves.find(l=>l.label===label)
   assert.deepEqual(nav.lowerRooms[331+i],['E',-11.73,-9.12,i?3.69:-5.79,i?5.79:-3.69,label])
   const link=access.find(row=>row.startsWith('X'+(1788+i)+',')).split(',')
   assert.equal(link[1],'door')
   assert.equal(link[5],'E117 E'+(118+i))
   near(+link[4],.86);near(+link[8],s);near(+link[9],x)
   near(door.x,x);near(door.s,s);near(door.w,.825)
   assert.deepEqual([k,w,d,kind],['E',.70,.55,'Basin'])
   near(X,hand*5.205);near(S,-11.418)
   assert(!clear(X,-S,'E'))
   const H=floor(X,-S,'E'),z=floor(x,-s,'E')
   for(const u of [-.225,0,.225]){
     // The waste and both support plates reach the same wall face.
     const y=H+(u===0?.567:.49)
     hit('bow.CrewBasin450.iron',X+u,S-.3,y,0,1,0,.025)
     hit('shell.chalk',X+u,S-.15,y,0,-1,0,.125)
   }
   hit('bow.CrewBasin450.buff',X,S-.171,H+1.20,0,0,-1,.108)
   for(const offset of [-.485,-.23,0,.23,.485]){
     hit('bow.WashSeat450.iron',x+.075,s+offset,z-.10,0,0,1,.074)
     assert(z-.026<floor(x+.075,-s-offset,'E'))
   }
   for(const u of [4.10,4.75,5.40])for(const t of [-11.34,-10.48,-9.38]){
     const a=hand*u,h=floor(a,-t,'E')
     hit('shell.deck',a,t,h+.14,0,0,-1,.14)
     hit('shell.chalk',a,t,h+.14,0,0,1,2.28)
   }
   // A separating plane between the furthest swept vertex and the
   // inboard edge of the basin is sufficient at every sampled angle.
   const points=[]
   for(const {ranges,original} of group.userData.doors)for(const r of ranges)
     if(r.leaf===door)for(let j=r.start;j<r.end;j+=3)points.push([original[j]-door.hx,original[j+2]-door.hs])
   assert(points.length>0)
   for(let j=0;j<=180;j++){
     const a=door.turn*j*Math.PI/360,c=Math.cos(a),b=Math.sin(a)
     for(const [u,v] of points){
       const out=hand*(door.hx+c*u+b*v),station=door.hs+c*v-b*u
       closest=Math.min(closest,Math.abs(X)-w/2-out)
       assert(station> -11.693)
     }
   }
   const route=nav.lowerPaths.find(r=>r[0][2]==='E'&&r.at(-1)[0]===X&&r.at(-1)[1]===-10.63)
   assert(route)
   assert.deepEqual(route[0],[0,-11.29,'E'])
   const view=views[shortcuts.indexOf(i?'EWASH450S':'EWASH450')]
   assert(view&&view[5]==='E'&&clear(view[1],view[2],'E'))
   for(const [u,v] of [[4,i?-10.80:-10.85],[3.95,-9.38]])assert(clear(u*hand,-v,'E'))
   for(const speed of [1,3,6])for(const reverse of [false,true]){
     walkRoute(door,route,speed,reverse)
     walkRoute(door,[...route,[4.45*hand,-10.63],[4.45*hand,-9.50]],speed,reverse)
   }
 }
}finally{useDoorCollision(null)}
assert(closest>.25&&walks===24)
console.log('450 · wash places',{probes,walks,closest})
