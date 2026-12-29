// Study 321. Registration check only. Do not move a hatch independently of its rooms.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import q from '../exterior/controls.json' with {type:'json'}
import nav from '../dist/form/routes.json' with {type:'json'}
const read=file=>readFileSync(new URL('../docs/spaces/'+file,import.meta.url),'utf8')
const atlas=JSON.parse(read('manifest.json'))
const {M,N}=atlas.bulkheads
const ft=.3048
const eq=(x,y)=>assert(Math.abs(x-y)<1e-5,[x,y])
eq(N-M,63*ft)
const readings=read('hatch321.csv').trim().split('\n').slice(1).map(line=>{
 const [deck,,hand,...rest]=line.split(',')
 const [n,ref,span,aft,fore,axis,inner,outer]=rest.map(Number)
 // Columns increase forward. B and C use two longitudinal landmarks
 // shared with the profile, independently of the hatch being measured.
 let transfer=x=>x
 if('BC'.includes(deck)){
   const [u,v]=deck==='B'?[2994,3812]:[3007,3814]
   transfer=x=>3005+(x-u)*(3818-3005)/(v-u)
 }
 const scale=span/(ref-n),offset=x=>(transfer(x)-n)*scale
 const gap=offset(aft),length=offset(fore)-gap
 const x=Math.abs(.5*(inner+outer)-axis)*scale
 const width=Math.abs(outer-inner)*scale
 return {deck,hand,gap,length,width,x,centre:gap+length/2}
})
assert.equal(readings.length,12)
const mm=x=>Math.round(x*1000)
for(const r of readings){
 console.log(r.deck,r.hand,...[r.gap,r.length,r.width,r.x,r.centre].map(mm))
}
const sample=readings.filter(r=>r.deck!=='F')
const median=key=>{
 const a=sample.map(v=>v[key]).sort((x,y)=>x-y)
 return .5*(a[4]+a[5])
}
const med=median('centre'),out=median('x')
console.log('Median centre ahead of N and outboard (mm)',mm(med),mm(out))
const original=atlas.links.filter(r=>['X124','X125'].includes(r.id))
assert.equal(original.length,2)
const [,,,end,excluded,,front,back,x,r]=q.cargo37[3]
for(const hatch of original){
 eq(hatch.length,6.5*ft)
 eq(hatch.width,9*ft)
 eq(Math.abs(hatch.points[0][2]),x)
 const s=hatch.points[0][1]
 eq(s-hatch.length/2,front)
 eq(s+hatch.length/2-N,.2568)
 eq(end-back,.06)
}
const door=atlas.links.find(l=>l.id==='X174')
assert(door.kind==='bulkhead'&&door.points[0][0]==='Orlop')
eq(door.points[0][1],N)
assert(excluded>5.5*ft)
const levels=['E','l','i']
function trial(name,station,offset,length,width){
 const a=station-length/2,b=station+length/2
 const lo=offset-width/2,hi=offset+width/2
 const hits=nav.lowerRooms.filter(([k,u,v,x,y])=>levels.includes(k)&&u<b&&v>a&&
   (Math.max(x,lo)<Math.min(y,hi)||Math.max(x,-hi)<Math.min(y,-lo)))
 const alleys=nav.areas.filter(([k,u,v,x,y])=>k==='E'&&u<a&&v>b&&
   (Math.max(x,lo)<Math.min(y,hi)||Math.max(x,-hi)<Math.min(y,-lo)))
 const conflict=[N-b,q.secondClass.smoke[1]-a,q.secondClass.saloon[1]-a]
 console.log(name,'N clearance, B and D overlap (mm)',...conflict.map(mm),'lower rooms',hits.length,'through E aisles',alleys.length)
 return {hits,alleys,conflict}
}
const now=trial('Current',front+3.25*ft,x,6.5*ft,9*ft)
// Studies 543 and 550 put both through passages inboard of the hatches.
assert(now.conflict[0]<0&&now.alleys.length===0)
const starboardN=nav.areas.find(([k,u,v,l,r])=>k==='E'&&u<front&&v>N&&l>0&&r>0)
assert(starboardN&&starboardN[4]<x-4.5*ft)
const portN=nav.areas.find(([k,u,v,l,r])=>k==='E'&&u<front&&v>N&&l<0&&r<0)
assert(portN&&portN[3]>-x+4.5*ft)
for(const [name,l,w] of [['Read',6.5,9],['Exchanged',9,6.5]]){
 const result=trial(name,N-med,out,l*ft,w*ft)
 assert(result.conflict[1]>0&&result.conflict[2]>0&&result.hits.length)
}
// Evaluate one coordinated refit, still a proposal. The innermost edge
// must lie outside the starboard aisle. Leave the route geometry untouched.
const plan=trial('Court trial',N-1.5,8.65,9*ft,6.5*ft)
assert.equal(plan.alleys.length,0)
// Study 558 clears the starboard cabin. Retain the exact outstanding conflicts.
assert.deepEqual(plan.hits.map(r=>nav.lowerRooms.indexOf(r)+1),[19,20,61,62,120,222])
console.log(plan.hits.map(r=>[r[0],r[1],r[2],r[5]]))

// The trial door is an independent question from the cargo trunk.
// Test X174 closed first. Study 520 cuts only its low passage in both skins.
import {views,shortcuts,guidance,clear,move,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Vector3,Raycaster} from 'three'
const [,camera,sight,,,level]=views[shortcuts.indexOf('COLD321')]
eq(camera,-4*ft)
assert(clear(camera,sight,level))
assert.match(guidance({x:camera,y:sight,level}),/low door forward/)
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const slide=sys.leaves.find(d=>d.gate520==='X174')
useDoorCollision(sys.blocks)
try{
 assert(clear(camera,-177.12,level)&&clear(camera,-178.54,level))
 assert(!slide.open&&!clear(camera,-N,level)&&!clear(camera,-slide.s,level))
 sys.set(slide,true)
 sys.advance(1)
 assert(clear(camera,-N,level)&&clear(camera,-slide.s,level))
 assert(!clear(camera-.55,-N,level)&&!clear(camera+.55,-N,level))
}finally{useDoorCollision(null)}
const data=readFileSync('dist/form/stern.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const lining=[]
scene.traverse(o=>{
 if(o.isMesh&&o.userData.name?.includes('.Cold208.')){
   o.material.side=DoubleSide
   lining.push(o)
 }
})
let rays=0,walks=0
for(let i=-4;i<=4;i++)for(let h=1;h<=15;h++){
 const u=camera+i*.10
 const ray=new Raycaster(new Vector3(u,q.levels[level]+.1*h,-sight),new Vector3(0,0,-1),0,2)
 const hit=ray.intersectObjects(lining,false)[0]
 assert(!hit,'Uncut insulation at '+[u,h])
 for(const [x,y] of [[camera-.51,.1*h],[camera+.51,.1*h],[u,1.7]]){
   const side=new Raycaster(new Vector3(x,q.levels[level]+y,-sight),new Vector3(0,0,-1),0,2)
   const faces=side.intersectObjects(lining,false).map(r=>r.point.z)
   assert(faces.some(s=>Math.abs(s-178.2104)<.004)&&faces.some(s=>Math.abs(s-178.02)<.001),[x,y,faces])
 }
 rays++
}
for(const speed of [1,3,6])for(const direction of [-1,1]){
 const lane=direction*1.8,p={x:lane,y:-178.54,level}
 for(const [x,y] of [[camera,-178.54],[camera,sight],[camera,-178.54],[lane,-178.54]]){
   const dx=x-p.x,dy=y-p.y,count=Math.ceil(Math.hypot(dx,dy)/(.02*speed))
   for(let i=0;i<count;i++)move(p,dx/count,dy/count)
   assert(p.level===level&&Math.hypot(p.x-x,p.y-y)<.001)
 }
 walks++
}
console.log(walks,'returns to the inspection aisles and',rays,'clear lining rays with retained head and cheeks')
