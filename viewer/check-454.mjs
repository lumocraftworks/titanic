// The inner return contains the WC itself. Audit both parts of the room.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,floor,views,shortcuts,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles),group=new Group(),meshes=new Map()
for(const pack of ['shell','bow','fine-bow']){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const name=o.userData.name??''
   if(!o.isMesh||!/(\.LowerLeaf\.|\.CrewWC454\.|\.WCSeat454\.|^shell\.(deck|chalk)$)/.test(name))return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   if(sys.bind(group,name,g,o.material))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   meshes.set(name,o)
 })
}
let rays=0,trips=0,margin=Infinity
const near=(a,b)=>assert(Math.abs(a-b)<.0015,[a,b])
function probe(name,x,s,h,dx,ds,dy,target){
 const m=meshes.get(name)
 assert(m,name)
 const ray=new Raycaster(new Vector3(x,h,s),new Vector3(dx,dy,ds),0,target+.02)
 ray.firstHitOnly=true
 const result=ray.intersectObject(m,false)[0]
 assert(result,[name,x,s,h,target])
 near(result.distance,target)
 rays++
}
assert.equal(nav.wash454.length,2)
useDoorCollision(sys.blocks)
try{
 for(const [i,[k,x,s,w,d,kind]] of nav.wash454.entries()){
   const j=i?1:-1,X=j*3.42,S=-11.14,H=floor(x,-s,k),z=floor(X,-S,k)
   const label='F Deck · '+(i?'Starboard':'Port')+' firemen’s WC'
   const room=atlas.spaces.find(r=>r.id==='F0'+(87+i)),link=atlas.links.find(r=>r.id==='X'+(1792+i))
   const door=sys.leaves.find(l=>l.label===label)
   assert.deepEqual(nav.lowerRooms[334+i],[k,...room.box,label])
   assert.deepEqual(room.returnBox,[-10.49,-9.12,i?2.20:-3.42,i?3.42:-2.20])
   const [a,b,l,r]=room.returnBox
   assert(s-d/2>a+.037&&s+d/2<b-.037&&x-w/2>l+.037&&x+w/2<r-.037)
   assert.deepEqual(link.spaces,[room.id,'F085'])
   near(link.width,.80);near(door.w,.765)
   near(door.x,X);near(door.s,S)
   assert.deepEqual([k,w,d,kind],['f',.48,.78,'Closet'])
   near(x,2.8*j);near(s,-10.06)
   assert(!clear(x,-s,k))
   // Check both wall clips and the cistern from behind, then hit the
   // corresponding lining from the room. The bowl foot seats into the deck.
   for(const h of [.49,1.24,1.56]){
     probe(h<1.5?'bow.CrewWC454.iron':'bow.CrewWC454.chalk',x,s-.45,H+h,0,1,0,.057)
     probe('shell.chalk',x,s-.28,H+h,0,-1,0,.113)
   }
   probe('bow.CrewWC454.chalk',x,s+.05,floor(x,-s-.05,k)-.08,0,0,1,.07)
   for(const u of [-.455,0,.455]){
     probe('bow.WCSeat454.iron',X+.075,S+u,z-.10,0,0,1,.074)
     assert(z-.026<floor(X+.075,-S-u,k))
   }
   for(const [u,t] of [[3.95,-11.14],[3.95,-10.20],[3.95,-9.40],[2.80,-9.40]]){
     const h=floor(u*j,-t,k)
     probe('shell.deck',u*j,t,h+.15,0,0,-1,.15)
     probe('shell.chalk',u*j,t,h+.15,0,0,1,2.07)
   }
   // Project every moving vertex against the wall ahead and the front edge
   // of the return at half-degree intervals. Both planes bound the swing.
   const points=[]
   for(const {ranges,original} of group.userData.doors)for(const range of ranges)
     if(range.leaf===door)for(let p=range.start;p<range.end;p+=3)
       points.push([original[p]-door.hx,original[p+2]-door.hs])
   assert(points.length)
   for(let n=0;n<=180;n++){
     const angle=door.turn*n*Math.PI/360,c=Math.cos(angle),q=Math.sin(angle)
     for(const [u,v] of points){
       const station=door.hs+c*v-q*u
       margin=Math.min(margin,station+11.693,-10.527-station,4.633-j*(door.hx+c*u+q*v))
     }
   }
   const view=views[shortcuts.indexOf(i?'FWC454S':'FWC454')]
   assert(view&&view[5]===k&&clear(view[1],view[2],k))
   const path=nav.lowerPaths.find(p=>p[0][2]===k&&p.at(-1)[0]===3.95*j&&p.at(-1)[1]===-9.40)
   assert.deepEqual(path[0],[0,-11.29,k])
   for(const open of [false,true]){
     if(open){assert(sys.set(door,true));sys.advance(1)}
     assert.equal(clear(X,-S,k),open)
     for(const [u,t] of [[3.70,-10.85],i?[3.35,-10.05]:[2.80,-9.39]])assert(clear(u*j,-t,k))
   }
   for(const hz of [20,30,60])for(const speed of [1,3,6])for(const reverse of [false,true]){
     const route=[...path,[x,-9.40,k]]
     if(reverse)route.reverse()
     const [x0,s0,level]=route.shift(),p={x:x0,y:-s0,level}
     assert(clear(x0,-s0,level))
     for(let n=0;route.length;n++){
       const result=stepRoute(p,route,1/hz,speed,sys)
       assert(n<1500&&!result.blocked&&!result.to,[label,hz,speed,reverse])
     }
     trips++
   }
   assert(sys.set(door,false));sys.advance(1)
 }
}finally{useDoorCollision(null)}
assert(margin>.01&&trips===36)
console.log('454 · F firemen’s WCs',{trips,rays,margin})
