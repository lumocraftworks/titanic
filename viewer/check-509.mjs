import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {meshes,name} from './sightlines457.mjs'
import {nav,views,shortcuts,p as eye,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {crew509,marks509} from './marks509.mjs'

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const panes=csv('windows28'),ports=csv('ports237'),rooms=csv('rooms36')
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const roomId=n=>'R36-'+String(n).padStart(3,'0')
const data=['id,side,station_m,atlas,room,diameter_mm,lining_x,glass_x,mouth_aft_mm,primary_eye,eye_x,eye_station,aim_aft_mm,aim_up_mm,primary_samples,seated_x,seated_station,seated_aft_mm,seated_up_mm,seated_samples']
let probes=0,rims=0,returns=0,targets=0,sweep=0
const cast=await meshes(['well','fine-well','bridge','fine-bridge'],36)
// Comparative plate at width 6500, with local column zero at 4250.
// Project the same strokes from K–L (155) and the No. 2 hatch (163).
const columns=[365,431,505,615,659,723,783]
const aft=columns.map(u=>120.0172-(4250+u-2615)/24.345)
const fore=columns.map(u=>5.205-(4250+u-5372)/24.35)
for(let i=0;i<columns.length;i++)assert(Math.abs(aft[i]-fore[i]-1.57)<.005)
const between=(s,lines)=>lines.filter(t=>s>t).length
const straddled=marks509.filter(([,k,s])=>between(s,aft)!==between(s,fore))
assert.deepEqual(straddled.map(row=>row[0]),[282,293,330,343])
const prior=csv('lining433')
const plan=JSON.parse(readFileSync('docs/spaces/manifest.json','utf8'))
const passage=plan.spaces.find(space=>space.id==='E011')
assert.deepEqual(passage.box.slice(2),[-7.0754,-4.4846])
const oldCut=JSON.parse(readFileSync('exterior/ports250.json','utf8')).find(([k,s])=>k===-1&&s===26.25)
assert.deepEqual(oldCut.slice(6),[12.263,.13,.028])
assert.equal(crew509.length,4)
useDoorCollision(doors.blocks)
try {
for(const [id,k,s,D,face,atlas,n,offset,high,low] of marks509){
 const [deck,side,S,X,Z,,,d,mesh]=panes[id-1],x=k*X,r=id===343?.130:.383*d
 const row=ports.find(a=>+a[0]===id),room=n?roomId(n):''
 assert.deepEqual([deck,side,+S,+d,mesh,row[5],row[9]],[atlas[0],k<0?'port':'starboard',s,D/1000,'shell.Lights.glass',atlas,crew509.some(r=>r[0]===id)?'Recessed through port':'Lining opened'],id)
 if(crew509.some(r=>r[0]===id)){
   const old=prior.find(r=>+r[0]===id)
   assert.deepEqual([old[6],old[11]],[(k*(face+.074)).toFixed(3),room])
 }
 assert.equal(offset,id===343?.028:0)
 const cabin=rooms.find(a=>a[0]===room)
 assert.equal(+cabin[7],passage.box[2])
 const group=plan.spaces.find(space=>space.id===atlas)
 assert(s>group.box[0]&&s<group.box[1]&&+cabin[6]>group.box[2]&&+cabin[7]===group.box[3],id)
 const edge=Math.min(s+offset-cabin[4],cabin[5]-s-offset)-.037-1.14*r
 if(id===343)assert(Math.abs(edge-.0128)<.0001,id)
 else assert(edge>.23,id)
 assert(Math.abs(k*cabin[6]-face-.037)<.001,id)
 const point=(a,q=0,v=0)=>new Vector3(k*a,+Z+v,s+q)
 const passes=(a,b)=>{
    const hits=cast(a,b)
    return hits.some(h=>name(h)===mesh&&Math.abs(h.point.z-s)<.13)&&hits.every(h=>h.object.material.transparent)
 }
 for(let i=0;i<=36;i++){
   const c=Math.cos(i*Math.PI/18),v=Math.sin(i*Math.PI/18)
   const ray=(a,f=i===36?0:.73)=>point(a,offset*(x+.030-a)/(x+.038-face)+r*f*c,r*f*v)
   const a=ray(face-.04),b=ray(x+.12)
   assert(passes(a,b)&&passes(b,a),[id,i,'bore'])
   probes+=2
   if(i===36)continue
   const ring=(a,f)=>point(a,offset+r*f*c,r*f*v)
   const lip=cast(ring(face-.04,1.07),ring(face+.003,1.07))
   assert(lip.some(h=>name(h).endsWith('.Port244.'+deck+'.buff')&&Math.abs(k*h.point.x-face+.008)<.001),[id,i,'lip'])
   const wall=cast(ring(face-.04,1.24),ring(face+.105,1.24)).filter(h=>name(h)==='shell.chalk')
   for(const l of [face,face+.074])assert(wall.some(h=>Math.abs(k*h.point.x-l)<.001),[id,i,l,'lining'])
   rims++
 }


 const samples=([u,t,aft,up],height)=>{
    const e=new Vector3(k*u,floor(k*u,-t,'E')+height,t),values=[]
    assert(clear(k*u,-t,'E'),[id,u,t])
    for(let j=-150;j<=150;j++)if(passes(e,point(x,aft/1000,j/1000).lerp(e,-.04)))values.push(j)
    assert(values.includes(up)&&values.length>=5,[id,height,up,values.length,values[0],values.at(-1)])
    return values.length
 }
 const primary=samples(high,eye.standing),seated=samples(low,eye.seated)
 if(id===317){
   const [,a,b,yaw,pitch,l]=views[shortcuts.indexOf('EPORT509')]
   assert.deepEqual([a,b,l],[k*high[0],-high[1],'E'])
   const e=new Vector3(a,floor(a,b,l)+eye.standing,-b)
   const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw))
   assert(passes(e,e.clone().addScaledVector(dir,(+X+.12*k-a)/dir.x)),id)
 }
 const pointRow=([u,t,aft,up])=>[k*u,t,aft,up]
 data.push([id,side,s.toFixed(2),atlas,room,D,k*face,X,Math.round(offset*1000),
   'standing',...pointRow(high),primary,...pointRow(low),seated].join(','))
}
assert.deepEqual([probes,rims],[814,396])
// Begin at the same place on Scotland Road and return with the leaf closed.
for(const [id,hand,,,,,n,,high,low] of marks509){
 const row=rooms.find(a=>a[0]===roomId(n))
 const door=doors.leaves.find(d=>d.level==='E'&&Math.abs(d.x-row[9])<.001&&Math.abs(d.s-row[8])<.001)
 const {x,s,level}=door
 for(const mode of [high,low]){
  const [u,t]=mode
  for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const p={x:-5.78,y:-17.50,level}
   function go(tx,ts){
     const dx=hand*tx-p.x,dy=-ts-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level===level&&Math.hypot(p.x-hand*tx,p.y+ts)<.001&&clear(p.x,p.y,level),[id,x,s,tx,ts,p.x,-p.y])
   }
   function swing(open){
     const e={x:p.x,y:floor(p.x,p.y,level)+(mode===low?eye.seated:eye.standing),z:-p.y}
     const dx=x-e.x,dz=s-e.z,L=Math.hypot(dx,dz)
     assert(doors.target(e,{x:dx/L,z:dz/L},level)===door,[x,s,e.x,e.z])
     targets++
     assert(doors.set(door,open,e))
     for(let i=0;i<40;i++){
      sweep++
      doors.advance(1/90,e)
      assert(clear(p.x,p.y,level),[x,s,p.x,-p.y,i,open])
     }
     assert.equal(door.progress,+open)
   }
   go(5.78,s);go(6.23,s);swing(true);go(8.15,s);swing(false)
   go(u,s);go(u,t);go(u,s);go(8.15,s)
   swing(true);go(6.23,s);swing(false);go(5.78,s);go(5.78,17.50)
   returns++
  }
 }
}
assert.deepEqual([returns,targets,sweep],[198,792,31680])
const file='docs/spaces/sightlines509.csv',result=data.join('\n')+'\n'
if(process.argv.includes('--write509'))writeFileSync(file,result)
assert.equal(readFileSync(file,'utf8'),result)
console.log('11 E crew lights, 814 rays, 396 rim checks, 198 round trips and 792 door targets.')
} finally {
 useDoorCollision(null)
}
