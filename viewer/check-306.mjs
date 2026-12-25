// Physical checks on the fitted aft alley returns. Study 301 covers the plate fit.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {clear,floor,nav,zone,walk,travelSpeed,views,shortcuts} from './walk.js'
import {routes306} from './routes306.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const link=id=>atlas.links.find(e=>e.id===id)
const room=id=>atlas.spaces.find(e=>e.id===id)
for(const [id,space] of [['X126','D054'],['X127','D086']]){
 const e=link(id)
 assert(e.spaces.includes(space)&&room(space).access.includes(id))
 const [a,b,l,r]=room(space).box
 const [,s,x]=e.points.find(p=>p[0]==='D')
 assert(s-e.length/2>=a-.0001&&s+e.length/2<=b+.0001&&x-e.width/2>l&&x+e.width/2<r)
 assert(!clear(x,-s,'j'))
}
for(const id of ['X822','X823']){
 const e=link(id)
 assert.equal(e.kind,'door')
 assert(e.spaces.includes('D085')&&!e.spaces.includes('D054'))
 assert(clear(e.points[0][2],-e.points[0][1],'j'))
}
for(const key of ['AFTER306','CROSS306']){
 const [,x,y,,,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k))
}
assert.match(zone(0,-193.43,'j'),/cross passage/)
for(const hand of [-1,1]){
 assert(zone(3.65*hand,-193,'j').includes(hand<0?'port':'starboard'))
 assert(!clear(3.65*hand,-199,'j')&&!clear(3.65*hand,-175.998,'j'))
 assert(!clear(2.90*hand,-180.515,'j'))
 assert(!clear(4.25*hand,-187.495,'j'))
}
const paths=routes306()
for(const path of paths)for(const line of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const [[x,s,k],...marks]=line,p={x,y:-s,level:k}
 for(const [u,v,level] of marks){
   const dx=u-p.x,ds=v+p.y,d=Math.hypot(dx,ds),n=Math.ceil(d/(travelSpeed(speed)*.05))
   for(let i=0;i<n;i++)assert(!walk(p,1,0,Math.atan2(dx,-ds),d/n/travelSpeed(speed),speed))
   assert(Math.hypot(p.x-u,p.y+v)<.001&&p.level===level,JSON.stringify({u,v,p,level}))
 }
}
const layers=[]
const buf=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
scene.updateMatrixWorld(true)
scene.traverse(o=>{
   if(!o.isMesh||!['shell.deck','shell.chalk'].includes(o.userData.name))return
   const bb=o.geometry
   o.material.side=DoubleSide
   bb.boundsTree=new MeshBVH(bb)
   o.raycast=acceleratedRaycast
   layers.push(o)
})
function cast(x,s,h,dx,ds,dy,length){
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'j')+h,s),new Vector3(dx,dy,ds),0,length)
 return ray.intersectObjects(layers,false)
}
const near=(v,x)=>Math.abs(v-x)<.003
const name=t=>t.object.userData.name
let sections=0
function probe(x,s){
 const surfaces=cast(x,s,.2,0,0,-1,.45).filter(t=>name(t)==='shell.deck')
 assert(surfaces.length===2&&near(surfaces[0].distance,.20)&&near(surfaces[1].distance,.32),
   [x,s,'shared D/E slab',surfaces.map(t=>t.distance)])
 const lid=cast(x,s,2.15,0,0,1,.7)[0]
 assert(lid&&name(lid)==='shell.chalk'&&near(lid.distance,.53),[x,s,lid?.distance])
 sections++
}
for(const hand of [-1,1])for(const x of [3.39,3.65,3.91]){
 for(let i=0;i<108;i++)probe(x*hand,176.39+i*.2073)
 for(const s of [180.74,180.78,182.06,182.10])probe(x*hand,s)
}
for(let i=0;i<36;i++)probe(-2.72+.155*i,193.43)
for(const id of ['X1132','X1133','X1597','X1598']){
 const e=link(id),[,s,x]=e.points[0]
 assert(e.kind==='open edge'&&e.spaces.every(k=>room(k).access.includes(id)))
 assert(clear(x,-s,'j'))
 for(const hand of [-1,1])for(const direction of [-1,1]){
   for(const shift of [0,e.width/2-.01,e.width/2+.01]){
     const hits=cast(x-direction*.28,s+shift*hand,1.62,direction,0,0,.56)
     if(shift<e.width/2)assert.equal(hits.length,0,[id,hand,shift])
     else assert(hits.length,[id,hand,shift])
   }
 }
}
console.log(paths.length*6,'walks,',sections,'two-face floor and deckhead sections. Four clear openings. Hatch projections reserved.')
