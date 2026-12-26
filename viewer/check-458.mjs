// Trial wash places on either side of the G spiral landing.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Group,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,useDoorCollision,floor,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group(),fixed=new Map()
for(const pack of ['shell','bow','fine-bow']){
 const bytes=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   const name=m.userData.name??''
   if(!m.isMesh||!/(\.LowerLeaf\.|\.CrewBasin458\.|\.WashSeat458\.|^shell\.(deck|chalk)$)/.test(name))return
   if(sys.bind(group,name,m.geometry.clone().applyMatrix4(m.matrixWorld),m.material))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry)
   m.raycast=acceleratedRaycast
   fixed.set(name,m)
 })
}
const near=(a,b)=>assert(Math.abs(a-b)<.0015,[a,b])
let probes=0,trips=0,margin=Infinity
function verify(name,x,s,y,dx,ds,dy,length){
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,ds),0,length+.01)
 ray.firstHitOnly=true
 const hit=ray.intersectObject(fixed.get(name),false)[0]
 assert(hit,[name,x,s,y,length])
 near(hit.distance,length)
 probes++
}
assert.equal(nav.wash458.length,2)
useDoorCollision(sys.blocks)
try{
 for(const [i,[k,x,s,w,d,kind]] of nav.wash458.entries()){
   const j=i?1:-1,X=j*2.91,S=-10.49
   const label='G Deck · '+(i?'Starboard':'Port')+' crew wash place'
   const room=atlas.spaces.find(r=>r.id==='G0'+(73+i)),link=atlas.links.find(l=>l.id==='X'+(1796+i))
   assert.deepEqual(nav.lowerRooms[336+i],[k,...room.box,label])
   assert.deepEqual(room.box,[S,-9.12,i?2.2:-4.67,i?4.67:-2.2])
   assert.deepEqual(link.spaces.slice().sort(),['G072',room.id])
   const door=sys.leaves.find(l=>l.label===label)
   near(door.x,X);near(door.s,S);near(door.w,.825);near(link.width,.86)
   assert.deepEqual([k,w,d,kind],['g',.70,.55,'Basin'])
   near(x,j*3.945);near(s,S+.312)
   assert(!clear(x,-s,k))
   const h=floor(x,-s,k),z=floor(X,-S,k)
   for(const u of [-.225,0,.225]){
     const height=h+(u===0?.567:.49)
     verify('bow.CrewBasin458.iron',x+u,s-.30,height,0,1,0,.025)
     verify('shell.chalk',x+u,s-.15,height,0,-1,0,.125)
   }
   verify('bow.CrewBasin458.buff',x,s-.171,h+1.20,0,0,-1,.108)
   for(const u of [-.485,-.23,0,.23,.485]){
     verify('bow.WashSeat458.iron',X+u,S-.075*j,z-.1,0,0,1,.074)
     assert(floor(X+u,-S+.075*j,k)>z-.026)
   }
   for(const u of [2.65,2.91,3.945])for(const t of [-10.85,-10.05,-9.39]){
     const y=floor(j*u,-t,k)
     verify('shell.deck',j*u,t,y+.12,0,0,-1,.12)
     verify('shell.chalk',j*u,t,y+.12,0,0,1,2.09)
   }
   const vertices=[]
   for(const {ranges,original} of group.userData.doors)for(const r of ranges)
     if(r.leaf===door)for(let a=r.start;a<r.end;a+=3)
       vertices.push([original[a]-door.hx,original[a+2]-door.hs])
   assert(vertices.length)
   for(let n=0;n<=180;n++){
     const theta=door.turn*n*Math.PI/360,b=Math.sin(theta),c=Math.cos(theta)
     for(const [u,v] of vertices){
       const across=j*(door.hx+c*u+b*v),along=door.hs+c*v-b*u
       margin=Math.min(margin,Math.abs(x)-w/2-across,across-2.237,-9.157-along)
     }
   }
   const guide=nav.lowerPaths.find(path=>path[0][2]===k&&path.at(-1)[0]===x&&path.at(-1)[1]===-9.62)
   assert.deepEqual(guide[0],[0,-11.29,k])
   const view=views[shortcuts.indexOf(i?'GWASH458S':'GWASH458')]
   assert(view&&view[5]===k&&clear(view[1],view[2],k))
   const watch=sys.leaves.find(l=>l.level===k&&Math.abs(l.x-j*2.93)<.001&&Math.abs(l.s+11.73)<.001)
   assert(watch)
   const eyes=[[j*2.80,-10.85],i?[2.80,-10.05]:[-2.65,-9.39]]
   for(const open of [false,true]){
     if(open){assert(sys.set(door,true));sys.advance(1)}
     assert.equal(clear(X,-S,k),open)
     for(const [u,t] of eyes)assert(clear(u,-t,k),[u,t,open])
   }
   for(const opposite of [false,true]){
     if(opposite){assert(sys.set(watch,true));sys.advance(1)}
     for(const speed of [1,3,6])for(const hz of [20,30,60])for(const reverse of [true,false]){
       const route=guide.slice()
       if(reverse)route.reverse()
       const [x0,s0,level]=route.shift(),p={x:x0,y:-s0,level}
       assert(clear(x0,-s0,level))
       for(let n=0;route.length;n++){
         const result=stepRoute(p,route,1/hz,speed,sys)
         assert(n<1800&&!result.blocked&&!result.to,[label,hz,speed,reverse,opposite])
       }
       trips++
     }
   }
   assert(sys.set(watch,false));assert(sys.set(door,false));sys.advance(1)
 }
}finally{useDoorCollision(null)}
assert(margin>.02&&trips===72)
console.log('458 · trial wash places',{trips,probes,margin})
