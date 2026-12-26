// Exercise both returns, including the asymmetric pair against E.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {nav,clear,walk,floor,travelSpeed,useDoorCollision,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const near=(a,b,e=.001)=>assert(Math.abs(a-b)<e,[a,b])
const room=id=>atlas.spaces.find(v=>v.id===id)
const [,X,Y,,,k]=views[shortcuts.indexOf('FINNER492')]
near(X,-4.03);near(-Y,28.12);assert.equal(k,'f')
assert.deepEqual(room('F019').box,[24.0052,38.6356,-2.82,2.82])
for(const id of ['F104','F105']){
 assert.equal(room(id).kind,'V')
 assert.deepEqual(room(id).access,[])
}
const [,A,T]=views[shortcuts.indexOf('FALLEY492')]
near(A,-5.35);near(-T,28.12)
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const parts={},structure=[]
for(const group of ['bridge','fine-bridge','shell']){
 const bytes=readFileSync('dist/form/'+group+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   if(/^bridge\.Casing(Berth492|Edge492)\./.test(name))parts[name.split('.').slice(1).join('.')]=o
   else if(/^shell\.(deck|chalk|iron)$/.test(name))structure.push(o)
   else return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
 })
}
// Install only after all asynchronous imports so parallel tests cannot
// replace the active leaf set during loading.
useDoorCollision(doors.blocks)
try{
const cab=[],path=[],B=n=>22.1764+n*.9144
const lane=5.35
let tiers=0,probes=0
for(const j of [-1,1]){
 for(const s of [23.548,28.12,32.692,38.1784])path.push([[j*4.43,23.10],[j*lane,23.10],[j*lane,s],[j*10.04,s]])
 // The closed room has all four walls, including its alley face.
 const center=new Vector3(3.885*j,floor(3.885*j,-B(3),'f')+1.25,B(3))
 for(const d of [-1,1])for(const x of [false,true]){
   const ray=new Raycaster(center,new Vector3(x?d:0,0,x?0:d),0,1.2)
   near(ray.intersectObjects(structure,false)[0]?.distance,(x?1.065:.9144)-.037)
 }
}
for(const [i,[level,a,b,l,r,label]] of nav.lowerRooms.slice(355,365).entries()){
 const key='F'+String(i+94).padStart(3,'0')
 const j=i<5?-1:1,side=j<0?'F011':'F012'
 assert.equal(label,'F Deck · Third-class cabin beside casing')
 assert.deepEqual(room(key).box,[a,b,l,r])
 const link=atlas.links[1840+i]
 assert.deepEqual(link.spaces,[key,side])
 const [[deck,s,x,level2]]=link.points
 assert.equal(deck,'F');assert.equal(level2,level)
 const sideEntry=i===4
 const sign=i%5%2?1:-1
 const n=[6,7,11,12,16][i%5]
 near(s,sideEntry?B(14)+.56:B(n))
 near(x,j*(sideEntry?4.95:4.03))
 const door=doors.leaves.find(o=>o.level==='f'&&Math.hypot(o.x-x,o.s-s)<.001)
 assert.equal(door.study,492)
 assert(!clear(x,-s,level))
 cab.push({j,x,s,door,ax:sideEntry?j*lane:x,as:sideEntry?s:s-sign*.4572,
           tx:sideEntry?x+.91:x,ts:sideEntry?s:s+sign*.92})
 const frames=nav.fit492.filter(([,u,t])=>u>l&&u<r&&t>a&&t<b)
 assert.equal(frames.length,sideEntry?2:1)
 for(const [,u,t,w,h] of frames){
   assert(u-w/2>l+.037&&u+w/2<r-.037&&t-h/2>a+.037&&t+h/2<b-.037)
   const head=w>h?[-j,0]:[0,1]
   const guard=w>h?[0,t<(a+b)/2?1:-1]:[-1,0]
   const z=floor(u,-t,level)
   const hit=(name,v,d,top,depth)=>{
     const ray=new Raycaster(new Vector3(u+v[0]*d,z+top+.35,t+v[1]*d),new Vector3(0,-1,0),0,.36)
     ray.firstHitOnly=true
     near(ray.intersectObject(parts[name],false)[0]?.distance,depth)
   }
   for(const top of [.33,1.23]){
     hit('CasingBerth492.chalk',head,.715,top,.075)
     hit('CasingBerth492.chalk',head,-.715,top,.172)
     hit('CasingEdge492.deck',guard,.271,top,.112)
     hit('CasingBerth492.buff',guard.map((v,q)=>v*.285+head[q]*.55),1,top,.070)
     tiers++
   }
 }
}
assert.equal(tiers,22)
for(const j of [-1,1])for(const off of [-.21,0,.21]){
 for(let i=0;i<=147;i++){
   const x=j*lane+off,s=23.1+i*.1
   const z=floor(x,-s,'f')
   const ray=new Raycaster(new Vector3(x,z+1.92,s),new Vector3(0,-1,0),0,2)
   near(ray.intersectObjects(structure,false)[0]?.distance,1.92,.01)
   probes++
 }
}
let count=0
for(const speed of [1,3,6])for(const hz of [20,30,60])for(const h of [1.15,1.65]){
  const p={x:0,y:0,level:'f'}
  function go(tx,ts){
   const dx=tx-p.x,dy=-ts-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
   for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
   assert(p.level==='f'&&Math.hypot(p.x-tx,p.y+ts)<.001&&clear(p.x,p.y,'f'),[tx,ts,p.x,-p.y])
  }
  for(const route of path){
   p.x=route[0][0];p.y=-route[0][1]
   for(const [x,s]of [...route,...route.slice().reverse()])go(x,s)
   count++
  }
  for(const {x,s,j,ax,as,tx,ts,door} of cab){
   function swing(open){
    let e={x:p.x,y:floor(p.x,p.y,'f')+h,z:-p.y}
    const dx=x-e.x,dz=s-e.z,L=Math.hypot(dx,dz)
    assert(doors.target(e,{x:dx/L,z:dz/L},'f')===door,[x,s,e.x,e.z])
    assert(doors.set(door,open,e))
    for(let i=0;i<40;i++){doors.advance(1/90,e);assert(clear(p.x,p.y,'f'),[x,s,p.x,-p.y,i,open])}
    assert.equal(door.progress,+open)
   }
   p.x=j*4.43;p.y=-23.1
   go(j*lane,23.10);go(j*lane,as);go(ax,as);swing(true);go(tx,ts);swing(false);swing(true);go(ax,as);swing(false);go(j*lane,as);go(j*lane,23.10)
   count++
  }
}
assert.equal(count,324)
console.log("492 ·",count,"returns,",probes,"alley clearances,",tiers,"tiers and two enclosed cells")
}finally{useDoorCollision(null)}
