// The port return above the tank ends at the specie partition.
import assert from 'node:assert/strict'
import {doorSystem} from './doors.js'
import {walk,travelSpeed,clear,nav,useDoorCollision,zone,guidance,floor} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {readFileSync}from 'node:fs'
import {GLTFLoader}from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const tests=[]
for(const stem of ['shell','bow','well','fine-bow','fine-well','bridge','fine-bridge']){
 const b=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 const box=new Box3(new Vector3(-12,-22,5),new Vector3(12,-10,23))
 scene.traverse(o=>{
 if(!o.isMesh||!box.intersectsBox(new Box3().setFromObject(o)))return
 o.raycast=acceleratedRaycast;o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true});o.material.side=DoubleSide;tests.push(o)
 })
}
function ray(x,y,s,dx,dy,dz,len){return new Raycaster(new Vector3(x,y,s),new Vector3(dx,dy,dz),0,len).intersectObjects(tests,false)}
function trips(paths){
 let count=0
 for(const path of paths)for(const speed of [1,3,6])for(const hz of [20,30,60])for(const route of [path,[...path].reverse()]){
   const [x,s,level]=route[0],pos={x,y:-s,level}
   assert(clear(x,-s,level))
   for(const [u,v,k] of route.slice(1)){
     const a=u-pos.x,b=-v-pos.y,time=Math.hypot(a,b)/travelSpeed(speed),n=Math.ceil(time*hz)
     for(let i=0;i<n;i++)assert(!walk(pos,1,0,Math.atan2(a,b),time/n,speed))
     assert(Math.hypot(pos.x-u,pos.y+v)<.001&&pos.level===k&&clear(pos.x,pos.y,k),JSON.stringify({pos,u,v,k,speed,hz}))
   }
   count++
 }
 return count
}

const path=nav.baggage589
const [,,,,,,u,v,,r]=nav.cargo37[2]
const base=-16.30,near=(x,y)=>assert(Math.abs(x-y)<.00003,[x,y])
const station=p=>6.6316+(705-p)*15.5448/595
assert.deepEqual(path,[[-4.02,9.64],[-4.02,8.52],[-.72,8.52],[-.72,7.12],[-7.55,7.12],
                       [-7.55,17.32],[-7,17.32]].map(([x,s])=>[x,s,'Baggage']))
assert(Math.abs(station(599)-u)<.14&&Math.abs(station(464)-v)<.14)
assert(Math.abs((470-352)*15.5448/595-r)<.14)
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const route=[[-7.06,9.64,'g'],...path,[-4.02,17.32,'Baggage'],[-4.02,9.64,'Baggage']]
useDoorCollision(sys.blocks)
try{assert.equal(trips([route]),18)}finally{useDoorCollision(null)}
assert(zone(-1.68,-8.4,'Baggage').includes('Forward baggage'))
assert(guidance({level:'Baggage',x:-1.68,y:-8.4}).includes('port side'))
let plates=0,walls=0,margin=Infinity,parts=0
for(const [l,h,fore,aft] of [[-8,-.32,7.05,8.90],[-4.40,-.32,8.90,9.10],[-4.40,-3.36,9.1,13.10]]){
 for(let i=0;i<=47;i++)for(let j=0;j<=41;j++){
   const x=l+(h-l)*i/47,s=fore+(aft-fore)*j/41
   assert(clear(x,-s,'Baggage'),[x,s])
   near(floor(x,-s,'Baggage'),base)
   const below=ray(x,base+.05,s,0,-1,0,.155)
   const above=ray(x,base+.05,s,0,1,0,2.23)[0]
   near(below[0].point.y,base)
   near(below[1].point.y,base-.07)
   near(below[2].point.y,base-.09)
   near(above.point.y,base+2.2)
   assert.equal(below[0].object.userData.name,'shell.BaggageHold529.deck')
   assert.equal(below[2].object.userData.name,'shell.Hold3.chalk')
   plates++
 }
}
for(let i=0;i<67;i++){
 const p=(i+.39)/67
 const s=7.04+2.06*p,x=-.3-2.7*p,t=u+.04+(v-u-.08)*p
 for(const h of [.18,.95,1.85]){
   const hit=(x,s,dx,ds)=>ray(x,base+h,s,dx,0,ds,2)[0].point
   near(hit(-.65,s,1,0).x,-.06)
   near(hit(x,8.16,0,1).z,u-.06)
   near(hit(x,8.16,0,-1).z,6.78)
   near(hit(-4.11,t,1,0).x,-r-.06)
   near(hit(3.8,t,-1,0).x,r+.06)
   walls+=5
 }
 assert(!clear(-.20,-s,'Baggage')&&!clear(.20,-s,'Baggage'))
 assert(!clear(-r+.03,-t,'Baggage')&&!clear(r-.03,-t,'Mail'))
 assert(!clear(x,-u,'Baggage')&&!clear(x,-6.74,'Baggage'))
 const a=6.72+p*.48
 const hull=ray(-8.40,base-.07,a,-1,0,0,2)[0]
 assert(hull&&hull.point.x< -8.5)
 margin=Math.min(margin,hull.distance)
}
// Physical clearance through both ends of the loop, including its
// former inboard wall and the old limit at station 7.20.
for(let i=1;i<route.length-1;i++){
 const [x,s]=route[i],[X,S]=route[i+1],length=Math.hypot(X-x,S-s)
 for(const shift of [-.205,0,.205])for(const h of [.22,1.15,1.90]){
   const dx=(X-x)/length,ds=(S-s)/length
   const hits=ray(x-shift*ds,base+h,s+shift*dx,dx,0,ds,length)
   assert(!hits.length,[x,s,X,S,h,hits[0]?.object.userData.name])
   parts++
 }
}
console.log('589 · baggage loop, continuous floor, closed walls, route segments and port margin',18,plates,walls,parts,margin)
if(!process.argv.includes('--geometry589')){
 const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
 assert(root>=0)
 const main=new Set([root])
 for(const i of main)for(const j of graph[i].slice(4))main.add(j)
 const rows=graph.flatMap(([x,s,k],i)=>k==='Baggage'?[i]:[])
 assert(rows.length>=90&&rows.every(i=>main.has(i)))
 // A straight through point can be compacted into an edge by paths37.
 for(const [x,s] of path)assert(rows.some(i=>graph[i].slice(4).some(j=>{
   const [a,b]=graph[i],[c,d,k]=graph[j]
   if(k!=='Baggage')return false
   const dx=c-a,ds=d-b,t=Math.max(0,Math.min(1,((10*x-a)*dx+(10*s-b)*ds)/(dx*dx+ds*ds)))
   return Math.hypot(a+t*dx-10*x,b+t*ds-10*s)<.85
 })),[x,s])
 for(const i of rows){
   const [x,s]=graph[i]
   if(s<94)assert(x<0)
   if(s>=94&&s<134)assert(x< -30)
 }
 assert.equal(atlas.links.find(l=>l.id==='X292').kind,'proposed door')
 assert.equal(atlas.links.find(l=>l.id==='X1085').kind,'door')
 console.log('589 · connected baggage samples',rows.length)
}
