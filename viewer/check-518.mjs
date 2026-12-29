// Mail handling. Test both existing F–G flight and fitted G–Orlop return.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {clear,floor,nav,walk,travelSpeed,useDoorCollision,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'

const X=4.88,A=15.90,B=18.34,LO=-16.30,HI=floor(X,-B,'g'),rise=HI-LO
const stair=nav.stairs.findIndex(r=>r[0]==='Mail handling')
assert.deepEqual(nav.stairs[stair],['Mail handling','Mail','g',X,A,B,.84])
assert.deepEqual(views[shortcuts.indexOf('MAIL518')].slice(1,3),[X,-18.97])
assert(Math.abs(HI+13.83816)<.0001)
assert.equal(floor(X,-A,'Mail'),LO)
assert(!clear(X,-17,'g')&&!clear(X,-17,'Mail'))
assert(!clear(X+.16,-17,stair)&&clear(X+.14,-17,stair))
const flight=[[6,13.21,'f'],[6,18.65,'g'],[X,18.65,'g'],[X,14.92,'Mail'],[7.5,14.92,'Mail'],[7.5,20.75,'Mail']]
const visits=[flight,...[-.12,0,.12].map(d=>[[X+d,15.58,'Mail'],[X+d,18.66,'g']])]
const existing=nav.lowerPaths.filter(p=>!p.some(r=>r[2]==='Mail')&&p.some(([x,s,k])=>k==='g'&&x>3&&x<7&&s>11&&s<22))
const doors=doorSystem(nav.leaves,[],nav.obstacles)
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
useDoorCollision(doors.blocks)
try{
 assert.equal(trips(visits),72)
 for(const d of doors.leaves.filter(d=>d.family==='LowerLeaf'))doors.set(d,true)
 doors.advance(1)
 assert.equal(trips(existing),90)
}finally{useDoorCollision(null)}

const bounds=new Box3(new Vector3(3.8,-17,11),new Vector3(9,-11,22))
const objects=[]
for(const stem of ['shell','well','fine-well','bridge','fine-bridge']){
 const buf=readFileSync('dist/form/'+stem+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.raycast=acceleratedRaycast
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.material.side=DoubleSide
   objects.push(o)
 })
}
function ray(x,s){
 const caster=new Raycaster(new Vector3(x,-11,s),new Vector3(0,-1,0),0,6)
 return caster.intersectObjects(objects,false).map(r=>[r.object.userData.name,r.point.y])
}
function plane(x,s,asset,h,tolerance=.003){
 const hits=ray(x,s)
 assert(hits.some(([n,y])=>n===asset&&Math.abs(y-h)<tolerance),JSON.stringify({x,s,asset,h,hits}))
}
plane(X,B+.05,'shell.deck',floor(X,-B-.05,'g'))
// 530 removes part of the inboard wall. The lining behind the flight
// stays closed, with open communication forward and aft of the casing.
for(const [s,blocked] of [[12.9,false],[14.92,false],[17.32,true],[19.1,false]]){
 const at=new Vector3(3.84,LO+1.25,s)
 const hits=new Raycaster(at,new Vector3(1,0,0),0,.50).intersectObjects(objects,false)
 assert.equal(hits.length>0,blocked,'mail casing at '+s)
 assert.equal(clear(4.03,-s,'Mail'),!blocked)
 if(!blocked)plane(3.94,s,s<13.42?'shell.MailHold518.deck':'shell.MailReturn530.deck',LO)
}
for(const [x,s] of [[X,14.92],[7.5,14.92],[7.5,20.75]]){
 plane(x,s,'shell.MailHold518.deck',LO)
 plane(x,s,'shell.MailHold518.chalk',LO+2.2)
}
for(const sign of [-1,1]){
 plane(X+sign*.389,(A+B)/2,'shell.MailFlight518.iron',LO+rise/2+.96,.04)
 plane(4.412,17.49+sign*.2,'shell.MailGuard518.iron',floor(4.412,-17.49-sign*.2,'g')+.96,.03)
}
let minimum=Infinity,count=0
for(let j=-6;j<=6;j++)for(let t=0;t<=150;t++){
 const x=X+j*.055,s=15.58+t*(18.66-15.58)/150
 const z=floor(x,-s,s<A?'Mail':s>B?'g':stair)
 for(const [name,h] of ray(x,s)){
   if(h-z<.215)continue // 205 mm maximum rise plus nosing
   assert(h-z>=1.85,JSON.stringify({name,x,s,h,z}))
   minimum=Math.min(minimum,h-z)
 }
 count++
}
assert(Number.isFinite(minimum))
for(let j=0;j<12;j++){
 const s=A+(j+.5)*(B-A)/12
 for(const x of [X-.12,X,X+.12]){
   const z=floor(x,-s,stair)
   assert(Math.abs(z-LO-rise*(j+.5)/12)<.0001)
   plane(x,s,'shell.MailFlight518.deck',z+rise/24)
 }
}
console.log('Mail hold geometry and movement',{walks:72,prior:90,count,minimum,HI,rise})
if(!process.argv.includes('--geometry518')){
 const room=JSON.parse(readFileSync('docs/spaces/lower-access.json')).find(r=>r.id==='Orlop007')
 assert.equal(room.survey,'Main route group')
 assert.equal(room.pending,false)
 assert.equal(room.visit,'MAIL518')
 const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
 const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
 assert(root>=0)
 const connected=new Set([root])
 for(const id of connected)for(const j of graph[id].slice(4))connected.add(j)
 assert([...connected].some(j=>{
   const [x,s,k]=graph[j]
   return k==='Mail'&&x>60&&s>190&&s<218
 }))
 const rows=readFileSync('docs/spaces/access.csv','utf8').trim().split('\n').filter(s=>s.startsWith('X182,'))
 assert.equal(rows.length,2)
 assert(rows.every(s=>s.includes('G014 Orlop007')&&s.includes(',flight,')))
 console.log('X182 links the post office to the mail hold in the main route group.')
}
