import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {meshes,name} from './sightlines457.mjs'
import {nav,views,shortcuts,p as eye,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {marks497} from './marks497.mjs'

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const panes=csv('windows28'),ports=csv('ports237'),rooms=csv('rooms36')
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const roomId=n=>'R36-'+String(n).padStart(3,'0')
const data=['id,side,station_m,atlas,room,diameter_mm,lining_x,glass_x,mouth_aft_mm,primary_eye,eye_x,eye_station,aim_aft_mm,aim_up_mm,primary_samples,seated_x,seated_station,seated_aft_mm,seated_up_mm,seated_samples']
let probes=0,rims=0,returns=0,targets=0,sweep=0
const cast=await meshes(['well','fine-well','bridge','fine-bridge'],39,objects=>{
 const label=o=>name({object:o})
 const mounts=objects.filter(o=>/^bridge\.(Detail\.)?Port244\.F\./.test(label(o)))
 const fittings=objects.filter(o=>/^bridge\.(PermanentBerth496|PermanentEdge496|PermanentWash496|PermanentMount496)\./.test(label(o)))
 assert(mounts.length&&fittings.length)
 for(const a of fittings)for(const b of mounts){
   const transform=a.matrixWorld.clone().invert().multiply(b.matrixWorld)
   assert(!a.geometry.boundsTree.intersectsGeometry(b.geometry,transform),[label(a),label(b)])
 }
})
const spurs=[23.548,28.12,32.692]
useDoorCollision(doors.blocks)
try {
for(const [id,k,s,D,face,atlas,n,offset,high,low] of marks497){
 const [deck,side,S,X,Z,,,d,mesh]=panes[id-1],x=k*X,r=.383*d
 const row=ports.find(a=>+a[0]===id),room=n?roomId(n):''
 assert.deepEqual([deck,side,+S,+d,mesh,row[5],row[9]],[atlas[0],k<0?'port':'starboard',s,D/1000,'shell.Lights.glass',atlas,'Recessed through port'],id)
 assert.equal(offset,0)
 const lane=spurs.find(t=>Math.abs(t-s)<.4572)
 const cabin=rooms.find(a=>a[0]===room)
 if(!n){
   assert(Math.abs(s-lane)<=.04201,id)
   assert(.4572-Math.abs(s-lane)-.037-1.14*r>.246,id)
 }else{
   assert(!lane&&cabin,id)
   assert(Math.min(s-cabin[4],cabin[5]-s)-.037-1.14*r>.246,id)
   assert(Math.abs(k*cabin[k>0?7:6]-face-.037)<.001,id)
 }
 const point=(a,q=0,v=0)=>new Vector3(k*a,+Z+v,s+q)
 const passes=(a,b)=>{
    const hits=cast(a,b)
    return hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent)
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
    const e=new Vector3(k*u,floor(k*u,-t,'f')+height,t),values=[]
    assert(clear(k*u,-t,'f'),[id,u,t])
    for(let j=-115;j<=115;j++)if(passes(e,point(x,aft/1000,j/1000).lerp(e,-.04)))values.push(j)
    assert(values.includes(up)&&values.length>=5,[id,height,up,values.length,values[0],values.at(-1)])
    return values.length
 }
 const primary=samples(high,eye.standing),seated=low?samples(low,eye.seated):null
 if(id===353||id===337){
   const [,a,b,yaw,pitch,l]=views[shortcuts.indexOf(id===353?'FSPUR489':'FPORT497')]
   assert.deepEqual([a,b,l],[k*high[0],-high[1],'f'])
   const e=new Vector3(a,floor(a,b,l)+eye.standing,-b)
   const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw))
   assert(passes(e,e.clone().addScaledVector(dir,(+X+.12*k-a)/dir.x)),id)
 }
 const pointRow=([u,t,aft,up])=>[k*u,t,aft,up]
 data.push([id,side,s.toFixed(2),atlas,room,D,k*face,X,Math.round(offset*1000),
   'standing',...pointRow(high),primary,...(low?pointRow(low):[null,null,null,null]),seated].join(','))
}
assert.deepEqual([probes,rims],[1258,612])
// From the axial alley, select the correct leaf, shut it from inside,
// reach the eye, reopen and return. Passage ends have no cabin door.
for(const [id,hand,station,,,,n,,high,low] of marks497){
 const row=rooms.find(a=>a[0]===roomId(n))
 const door=n&&doors.leaves.find(d=>d.level==='f'&&Math.abs(d.x-row[9])<.001&&Math.abs(d.s-row[8])<.001)
 const lane=spurs.find(t=>Math.abs(t-station)<.56)
 const {x,s,level}=n?door:{x:hand*5.35,s:lane,level:'f'}
 const into=n?(Math.abs(s-row[4])<.001?1:-1):0
 for(const mode of [high,low].filter(Boolean)){
  const [u,t]=mode,entry=s+into*({261:1.3628,273:1.3628,269:1.2212,281:1.2212}[n]??.91)
  for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const p={x:hand*5.35,y:-23.548,level}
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
   returns++
   if(n){
     go(5.35,s-into*.4572)
     go(Math.abs(x),s-into*.4572)
     swing(true)
     go(Math.abs(x),entry)
     swing(false)
     go(u,entry)
     go(u,t)
     go(u,entry)
     go(Math.abs(x),entry)
     swing(true)
     go(Math.abs(x),s-into*.4572)
     swing(false)
     go(5.35,s-into*.4572)
   }else{
     go(5.35,lane)
     go(u,lane)
     go(u,t)
     go(u,lane)
     go(5.35,lane)
   }
   go(5.35,23.548)
  }
 }
}
assert.deepEqual([returns,targets,sweep],[297,756,30240])
const file='docs/spaces/sightlines497.csv',result=data.join('\n')+'\n'
if(process.argv.includes('--write497'))writeFileSync(file,result)
assert.equal(readFileSync(file,'utf8'),result)
console.log('17 F lights, 1258 rays, 612 rim checks, 297 round trips and 756 door targets.')
} finally {
 useDoorCollision(null)
}
