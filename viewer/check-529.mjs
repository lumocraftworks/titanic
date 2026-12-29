import {clear,floor,nav,walk,travelSpeed,useDoorCollision,views,shortcuts,zone} from './walk.js'
import assert from 'node:assert/strict'
import {doorSystem} from './doors.js'
const stair=nav.stairs.findIndex(r=>r[0]==='Baggage handling')
assert.deepEqual(nav.stairs[stair],['Baggage handling','Baggage','g',9.64,-4.72,-6.69,.84,'x'])
assert.deepEqual(views[shortcuts.indexOf('BAG529')].slice(1,3),[-7.06,-9.64])
assert.equal(zone(-7.06,-9.64,'g'),'G Deck · Baggage hold landing')
assert.equal(floor(-4.72,-9.64,stair),-16.3)
assert(Math.abs(floor(-6.69,-9.64,stair)-floor(-6.69,-9.64,'g'))<.001)
assert(!clear(-5,-9.64,'g')&&!clear(-5,-9.64,'Baggage'))
assert(!clear(-5,-9.80,stair)&&clear(-5,-9.78,stair))
const upper=nav.lowerPaths.find(p=>p.some(([x,s,k])=>x===-3.91&&s===7.41&&k==='g')&&p.at(-1)[0]===-5.68)
const lower=nav.lowerPaths.find(p=>p[0][2]==='g'&&p.some(r=>r[2]==='Baggage'))
assert.deepEqual(upper.at(-1),lower[0])
const visits=[[...upper,...lower.slice(1)],...[-.12,0,.12].map(d=>[[-7.06,9.64+d,'g'],[-4.02,9.64+d,'Baggage']])]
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
 const leaf=doors.leaves.find(d=>d.level==='g'&&Math.hypot(d.x+4.53,d.s-8.555)<.001)
 assert(leaf&&!clear(-4.53,-8.555,'g'))
 doors.set(leaf,true)
 doors.advance(1)
 assert.equal(trips(visits),72)
}finally{useDoorCollision(null)}
console.log('72 baggage stair walks passed')
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3,Raycaster,DoubleSide} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const bounds=new Box3(new Vector3(-9,-17,7),new Vector3(-3,-11,22))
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
const LO=-16.30,HI=floor(-6.69,-9.64,'g'),rise=HI-LO
for(const [x,s] of [[-4.02,9.64],[-4.02,17.32],[-7,17.32]]){
 plane(x,s,'shell.BaggageHold529.deck',LO)
 plane(x,s,'shell.BaggageHold529.chalk',LO+2.2)
 plane(x,s,'shell.Hold3.chalk',-16.39)
}
for(const sign of [-1,1]){
 plane(-5.705,9.64+sign*.389,'shell.BaggageFlight529.iron',LO+rise/2+.96,.045)
 const s=9.64+sign*.452
 plane(-6,s,'shell.BaggageGuard529.iron',floor(-6,-s,'g')+.96,.03)
}
let minimum=Infinity,count=0
for(let j=-6;j<=6;j++)for(let t=0;t<=150;t++){
 const x=-4.02-3.04*t/150,s=9.64+j*.055
 const z=floor(x,-s,x> -4.72?'Baggage':x< -6.69?'g':stair)
 for(const [name,h] of ray(x,s)){
   if(h-z<.215)continue
   assert(h-z>=1.85,JSON.stringify({name,x,s,h,z}))
   minimum=Math.min(minimum,h-z)
 }
 count++
}
assert(Number.isFinite(minimum))
// Keep the lower walking lane over a separate, continuous No. 3 roof.
let sections=0
for(const [a,b,c,d] of [[-4.02,9.64,-4.02,17.32],[-4.02,17.32,-7,17.32]]){
 const n=Math.ceil(Math.hypot(c-a,d-b)/.05)
 for(let i=0;i<=n;i++){
   const x=a+(c-a)*i/n,s=b+(d-b)*i/n
   const hits=ray(x,s)
   for(const [name,h] of [['shell.BaggageHold529.deck',LO],['shell.BaggageHold529.deck',LO-.07],
                           ['shell.Hold3.chalk',-16.39],['shell.BaggageHold529.chalk',LO+2.2]]){
     assert(hits.some(([id,z])=>name===id&&Math.abs(z-h)<.002),JSON.stringify({x,s,h,hits}))
   }
   assert(!hits.some(([,h])=>h-LO>.015&&h-LO<1.85),JSON.stringify({x,s,hits}))
   sections++
 }
}
for(let j=0;j<14;j++){
 const x=-4.72-(j+.5)*1.97/14
 for(const s of [9.52,9.64,9.76]){
   const z=floor(x,-s,stair)
   assert(Math.abs(z-LO-rise*(j+.5)/14)<.0001)
   plane(x,s,'shell.BaggageFlight529.deck',z+rise/28)
 }
}
console.log('Port baggage geometry',{count,minimum,HI,rise,sections})
if(!process.argv.includes('--geometry529')){
 const room=JSON.parse(readFileSync('docs/spaces/lower-access.json')).find(r=>r.id==='Orlop004')
 assert.equal(room.survey,'Main route group')
 assert.equal(room.pending,false)
 assert.equal(room.visit,'BAG529')
 const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
 const root=graph.findIndex(([x,s,k])=>k==='U'&&s===-113&&x===0)
 assert(root>=0)
 const connected=new Set([root])
 for(const id of connected)for(const j of graph[id].slice(4))connected.add(j)
 assert([...connected].some(j=>{
   const [x,s,k]=graph[j]
   return k==='Baggage'&&x< -60&&s>160&&s<181
 }))
 const rows=readFileSync('docs/spaces/access.csv','utf8').trim().split('\n').filter(s=>s.startsWith('X1860,'))
 assert.equal(rows.length,2)
 assert(rows.every(s=>s.includes(',flight,')&&s.includes('G007 Orlop004')))
 assert(rows[0].endsWith(',1,G,9.64,-6.69,g')&&rows[1].endsWith(',2,Orlop,9.64,-4.72,Baggage'))
}
