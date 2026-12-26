// The 1.40 m mid-height probe is an inspection control, not a viewer setting.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {meshes,name} from './sightlines457.mjs'
import {nav,p,floor,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {marks473} from './marks473.mjs'

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(row=>row.split(','))
const panes=csv('windows28'),ports=csv('ports237'),original=csv('lining433')
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(doors.blocks)
const nearby=doors.leaves.filter(d=>d.level==='g'&&d.s>11.55&&d.s<22.14)
assert.equal(nearby.length,11)
const cast=await meshes(['well','fine-well','bridge','fine-bridge'],22.3)
const data=['id,side,station_m,atlas,room,diameter_mm,lining_x,glass_x,mouth_aft_mm,eye_x,eye_station,standing_aim_mm,seated_aim_mm,standing_samples,seated_samples,inspection_only_140cm_samples']
const aims={246:[-38,33],290:[-68,32]}
let probes=0,rims=0,leaves=0
for(const [id,k,s,D,face,atlas,room,offset,u,ds] of marks473){
 const [deck,side,S,X,Z,,,d,mesh]=panes[id-1],x=k*X,r=.383*d
 assert.deepEqual([deck,side,+S,+d,mesh],['G',k<0?'port':'starboard',s,D/1000,'shell.Lights.glass'])
 const row=ports.find(a=>+a[0]===id),old=original.find(a=>+a[0]===id)
 assert.deepEqual([row[5],row[9],old[6],old[11]],[atlas,'Recessed through port',(k*(face+.074)).toFixed(3),'R36-'+room])
 const point=(t,q=0,v=0)=>new Vector3(k*t,+Z+v,s+q)
 const passes=(a,b)=>{
   const hits=cast(a,b)
   return hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent)
 }
 for(let i=0;i<=36;i++){
   const c=Math.cos(i*Math.PI/18),v=Math.sin(i*Math.PI/18)
   const ray=(t,f=i===36?0:.73)=>point(t,offset*(x+.030-t)/(x+.038-face)+r*f*c,r*f*v)
   const a=ray(face-.04),b=ray(x+.12)
   assert(passes(a,b)&&passes(b,a),[id,i,'bore'])
   probes+=2
   if(i===36)continue
   const ring=(t,f)=>point(t,offset+r*f*c,r*f*v)
   const lip=cast(ring(face-.04,1.07),ring(face+.003,1.07))
   assert(lip.some(h=>name(h).endsWith('.Port244.G.buff')&&Math.abs(k*h.point.x-face+.008)<.001),[id,i,'lip'])
   const wall=cast(ring(face-.04,1.24),ring(face+.105,1.24)).filter(h=>name(h)==='shell.chalk')
   for(const t of [face,face+.074])assert(wall.some(h=>Math.abs(k*h.point.x-t)<.001),[id,i,t,'lining'])
   rims++
 }
 const eyeX=k*u,t=s+ds
 assert(clear(eyeX,-t,'g'),[id,'closed'])
 for(const door of nearby){
   assert(doors.set(door,true));doors.advance(1)
   assert(clear(eyeX,-t,'g'),[id,'open',door.label])
   assert(doors.set(door,false));doors.advance(1)
   leaves++
 }
 const samples=height=>{
   const eye=new Vector3(eyeX,floor(eyeX,-t,'g')+height,t),values=[]
   for(let j=-100;j<=100;j++)if(passes(eye,point(x,0,j/1000).lerp(eye,-.04)))values.push(j)
   return values
 }
 const high=samples(p.standing),low=samples(p.seated),mid=samples(1.40)
 assert(mid.includes(0)&&mid.length>100,[id,'inspection height',mid.length])
 if(aims[id]){
   assert(high.includes(aims[id][0])&&low.includes(aims[id][1]),[id,'viewer aim'])
 }else assert.deepEqual([high.length,low.length],[0,0],String(id))
 data.push([id,side,s.toFixed(2),atlas,'R36-'+room,D,k*face,X,offset*1000,eyeX,t.toFixed(3),...(aims[id]??['','']),high.length,low.length,mid.length].join(','))
}
assert.deepEqual([probes,rims,leaves],[518,252,77])
const file='docs/spaces/sightlines473.csv',result=data.join('\n')+'\n'
if(process.argv.includes('--write473'))writeFileSync(file,result)
assert.equal(readFileSync(file,'utf8'),result)
console.log('7 G openings, 518 two-way rays, 252 rim and lining checks, 77 open-door probes. Two viewer sightlines at both heights, five inspection only.')
