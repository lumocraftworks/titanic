import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {meshes,name} from './sightlines457.mjs'
import {nav,views,shortcuts,p as eye,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import stern513 from '../exterior/ports513.json' with {type:'json'}

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const panes=csv('windows28'),ports=csv('ports237'),old=csv('lining433'),rooms=csv('rooms36')
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const roomId=n=>'R36-'+String(n).padStart(3,'0')
const data=['id,side,station_m,atlas,room,diameter_mm,lining_x,glass_x,mouth_aft_mm,eye_x,eye_station,aim_aft_mm,aim_up_mm,standing_samples,seated_samples']
let probes=0,rims=0,returns=0,targets=0,sweep=0
const cast=await meshes(['after','fine-after','stern','fine-stern'],204,objects=>{
 const label=o=>name({object:o})
 const mounts=objects.filter(o=>/^stern\.(Detail\.)?Port244\.E\./.test(label(o)))
 assert(mounts.length)
 for(const group of ['WashMount129','BasinMirrorWash63','CabinBunk63']){
   const fittings=objects.filter(o=>label(o).startsWith('stern.'+group+'.'))
   assert(fittings.length,group)
   for(const a of fittings)for(const b of mounts){
     const transform=a.matrixWorld.clone().invert().multiply(b.matrixWorld)
     assert(!a.geometry.boundsTree.intersectsGeometry(b.geometry,transform),[label(a),label(b)])
   }
 }
})
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b])
for(const [n,u,v,dx,ds] of [[288,8.21,195.4525,0,-1],[289,5.80,198.78,1,0]]){
 const [k,A,B,L,R]=nav.lowerRooms[n-1]
 assert.equal(k,'N')
 const inside=([l,x,s])=>l===k&&x>L&&x<R&&s>A&&s<B
 const pieces=nav.fittings63.filter(inside)
 assert.equal(pieces.filter(row=>row[5]==='bunk').length,2)
 const stands=pieces.filter(row=>row[5]==='wash')
 assert.equal(stands.length,1)
 const [[,x,s,w,d]]=stands
 near(x,u+ds*.15);near(s,v-dx*.15);near(w,dx?.66:.5);near(d,dx?.5:.66)
 const z=floor(x,-s,k)
 const mirrors=nav.mirrors220.filter(m=>m.owner==='stern.BasinMirrorWash63.glass'&&Math.abs(m.center[1]-z-1.741)<.001&&inside([k,m.center[0],m.center[2]]))
 assert.equal(mirrors.length,1)
 assert.deepEqual(mirrors[0].normal.map(i=>i+0),[ds,0,-dx+0])
 near(mirrors[0].center[0],u+ds*.0275);near(mirrors[0].center[2],v-dx*.0275)
 for(const i of [-.305,.305]){
   const at=q=>new Vector3(u+dx*i-ds*q,z+1.68,v+ds*i+dx*q)
   const contacts=cast(at(.15),at(0))
   const depth=m=>contacts.find(h=>name(h)===m)?.point.distanceTo(at(0))
   near(depth('shell.chalk'),.123);near(depth('stern.WashMount129.deck'),.124)
 }
}
useDoorCollision(doors.blocks)
try{
for(const [id,k,s,D,face,atlas,n,offset] of stern513){
 const u=5.15,t=id===1915?195.84:s,up=0,aft=0
 const [deck,side,S,X,Z,,,d,mesh]=panes[id-1],x=k*X,r=.383*d
 const row=ports.find(a=>+a[0]===id),before=old.find(a=>+a[0]===id),room=roomId(n)
 assert.deepEqual([deck,side,+S,+d,mesh,row[5],row[9]],[atlas[0],k<0?'port':'starboard',s,D/1000,'shell.Lights.glass',atlas,'Recessed through port'],id)
 if(before)assert.deepEqual([before[6],before[11]],[(k*(face+.074)).toFixed(3),room])
 else if(s>0)assert(x-face-.074>2.25,id)
 const point=(a,q=0,v=0)=>new Vector3(k*a,+Z+v,s+q)
 const passes=(a,b)=>{
    const hits=cast(a,b)
    return hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent)
 }
 for(let i=0;i<=36;i++){
   const c=Math.cos(i*Math.PI/18),v=Math.sin(i*Math.PI/18)
   const ray=(a,f=i===36?0:.73)=>point(a,offset*(x+.030-a)/(x+.038-face)+r*f*c,r*f*v)
   for(const inset of [.020,.040]){
     const a=ray(face-inset),b=ray(x+.12)
     assert(passes(a,b)&&passes(b,a),[id,i,inset,'bore'])
     probes+=2
   }
   if(i===36)continue
   const ring=(a,f)=>point(a,offset+r*f*c,r*f*v)
   const lip=cast(ring(face-.04,1.07),ring(face+.003,1.07))
   assert(lip.some(h=>name(h).endsWith('.Port244.'+deck+'.buff')&&Math.abs(k*h.point.x-face+.008)<.001),[id,i,'lip'])
   const wall=cast(ring(face-.04,1.24),ring(face+.105,1.24)).filter(h=>name(h)==='shell.chalk')
   for(const l of [face,face+.074])assert(wall.some(h=>Math.abs(k*h.point.x-l)<.001),[id,i,l,'lining'])
   rims++
 }
 const level='N',eyeX=k*u
 assert(clear(eyeX,-t,level),id)
 if(id===1925){
   const [,a,b,yaw,pitch,l]=views[shortcuts.indexOf('ESTERN513')]
   assert.deepEqual([a,b,l],[u,-t,'N'])
   const e=new Vector3(a,floor(a,b,l)+eye.standing,-b)
   const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw))
   assert(passes(e,e.clone().addScaledVector(dir,(+X+.12-a)/dir.x)),id)
 }
 const samples=height=>{
    const e=new Vector3(eyeX,floor(eyeX,-t,level)+height,t),values=[]
    for(let j=-100;j<=100;j++)if(passes(e,point(x,aft/1000,j/1000).lerp(e,-.04)))values.push(j)
    return values
 }
 const high=samples(eye.standing),low=samples(eye.seated)
 assert(high.includes(up)&&high.length>=5,[id,up,high.length])
 data.push([id,side,s.toFixed(2),atlas,room,D,k*face,X,Math.round(offset*1000),eyeX,t.toFixed(3),aft,up,high.length,low.length].join(','))
}
assert.deepEqual([probes,rims],[740,180])
for(const [id,hand,station,,,,n] of stern513){
 const u=5.15,t=id===1915?195.84:station
 const row=rooms.find(a=>a[0]===roomId(n))
 const door=doors.leaves.find(d=>d.level==='N'&&Math.abs(d.x-row[9])<.001&&Math.abs(d.s-row[8])<.001)
 const {x,s,level}=door
  for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const p={x:3.08,y:-205.10,level}
   function go(tx,ts){
     const dx=hand*tx-p.x,dy=-ts-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level===level&&Math.hypot(p.x-hand*tx,p.y+ts)<.001&&clear(p.x,p.y,level),[id,x,s,tx,ts,p.x,-p.y])
   }
   function swing(open){
     const e={x:p.x,y:floor(p.x,p.y,level)+eye.standing,z:-p.y}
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
   go(4.27,205.1);go(4.27,s);swing(true);go(5.94,s);swing(false)
   go(u,s);go(u,t);go(u,s)
   if(id===1925){go(5.8,s);go(5.8,197.94);go(5.8,s)}
   go(5.94,s);swing(true);go(4.27,s);swing(false);go(4.27,205.1);go(3.08,205.1)
   returns++
  }
}
assert.deepEqual([returns,targets,sweep],[45,180,7200])
const file='docs/spaces/sightlines513.csv',result=data.join('\n')+'\n'
if(process.argv.includes('--write513'))writeFileSync(file,result)
assert.equal(readFileSync(file,'utf8'),result)
console.log('5 starboard E lights, 740 rays, 180 rim checks, 45 round trips and 180 door targets.')
} finally {
 useDoorCollision(null)
}
