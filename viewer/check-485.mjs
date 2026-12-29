import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {meshes,name} from './sightlines457.mjs'
import {nav,views,shortcuts,p as eye,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {visit558} from './branches558.mjs'
import {marks485} from './marks485.mjs'

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const panes=csv('windows28'),ports=csv('ports237'),old=csv('lining433'),rooms=csv('rooms36')
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const roomId=n=>'R36-'+String(n).padStart(3,'0')
const data=['id,side,station_m,atlas,room,diameter_mm,lining_x,glass_x,mouth_aft_mm,primary_eye,eye_x,eye_station,aim_aft_mm,aim_up_mm,primary_samples,seated_x,seated_station,seated_aft_mm,seated_up_mm,seated_samples']
let probes=0,rims=0,returns=0,targets=0,sweep=0
const cast=await meshes(['well','fine-well','amidships','fine-amidships','after','fine-after','stern','fine-stern'],203,objects=>{
  // A clear view past a fitting does not guarantee that its frame
  // misses a projecting fastener. Check actual triangle contact too.
  const label=o=>name({object:o})
  const mounts=objects.filter(o=>/^(bow|after|stern)\.(Detail\.)?Port244\.[EG]\./.test(label(o)))
  const fixtures=objects.filter(o=>/^(bow\.Stair(Berth|Edge)484|(after|stern)\.(ThirdBerth59|ThirdWash59|WashMount135|BerthEdge135))\./.test(label(o)))
  for(const area of ['bow','after','stern']){
    const selected=fixtures.filter(o=>label(o).startsWith(area+'.'))
    const hardware=mounts.filter(o=>label(o).startsWith(area+'.'))
    assert(selected.length&&hardware.length,area)
    for(const a of selected)for(const b of hardware){
      const transform=a.matrixWorld.clone().invert().multiply(b.matrixWorld)
      assert(!a.geometry.boundsTree.intersectsGeometry(b.geometry,transform),[label(a),label(b)])
    }
  }
})
// The earlier 246 cut now ends in the same panel as 142.
const before558=new Map([[1740,160],[1755,161],[1764,161],[1776,162],[1796,163],[1828,164],[1839,165]])
const retained=[131,1,-4.75,230,7.073,'G100',355,0,[6.825,-4.71,0,0],null]
useDoorCollision(doors.blocks)
try {
for(const [id,k,s,D,face,atlas,n,offset,high,low] of [retained,...marks485]){
 const [deck,side,S,X,Z,,,d,mesh]=panes[id-1],x=k*X,r=.383*d
 const row=ports.find(a=>+a[0]===id),before=old.find(a=>+a[0]===id),room=n===null?'':roomId(n)
 assert.deepEqual([deck,side,+S,+d,mesh,row[5],row[9]],[atlas[0],k<0?'port':'starboard',s,D/1000,'shell.Lights.glass',atlas,id===131?'Lining opened':'Recessed through port'],id)
 if(id===131)assert(!before)
 else if(deck==='G')assert.deepEqual([before[6],before[11]],['7.040',''])
 else if(before558.has(id))assert.deepEqual([before[6],before[11]],[id>=1828?'11.437':'12.217',roomId(before558.get(id))])
 else if(before)assert.deepEqual([before[6],before[11]],[(k*(face+.074)).toFixed(3),room])
 else if(s>0)assert(x-face-.074>2.25,id)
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

 const level=deck==='E'?'E':'g'
 const samples=([u,t,aft,up],height)=>{
    const e=new Vector3(k*u,floor(k*u,-t,level)+height,t),values=[]
    assert(clear(k*u,-t,level),[id,u,t])
    for(let j=-150;j<=150;j++)if(passes(e,point(x,aft/1000,j/1000).lerp(e,-.04)))values.push(j)
    return values
 }
 const primary=samples(high,deck==='E'?eye.standing:1.40)
 const seated=samples(low??high,eye.seated)
 assert(primary.includes(high[3])&&primary.length>=5,[id,primary.length,primary[0],primary.at(-1)])
 if(low)assert(seated.includes(low[3])&&seated.length>=5,[id,seated.length,seated[0],seated.at(-1)])
 if(!low)assert.equal(seated.length,0,id)
 if(deck==='G'){
   assert.equal(samples(high,eye.standing).length,0)
 }
 if(id===1842){
   const [,a,b,yaw,pitch,l]=views[shortcuts.indexOf('EPORT485')]
   assert.deepEqual([a,b,l],[k*high[0],-high[1],level])
   const e=new Vector3(a,floor(a,b,l)+eye.standing,-b)
   const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw))
   assert(passes(e,e.clone().addScaledVector(dir,(+X+.12*k-a)/dir.x)),id)
 }
 const pointRow=([u,t,aft,up])=>[k*u,t,aft,up]
 data.push([id,side,s.toFixed(2),atlas,room,D,k*face,X,Math.round(offset*1000),
   deck==='E'?'standing':'1.40 m inspection',...pointRow(high),primary.length,
   ...(low?pointRow(low):[k*high[0],high[1],high[2],null]),seated.length].join(','))
}
assert.deepEqual([probes,rims],[1702,828])
// The crescent at 151 stays under review. Its glass proxy must still
// have two faces of solid lining behind it in the stepped cabin.
const stop=cast(new Vector3(8.6,-12.098,-2.25),new Vector3(6.9,-12.098,-2.25))
assert.deepEqual(stop.filter(h=>name(h)==='shell.chalk').map(h=>h.point.x.toFixed(3)),['7.527','7.453'])
for(const [id,k,station,D,face,,n,offset,high,low] of marks485.filter(row=>row[5][0]==='E')){
 if(before558.has(id)){
   // Check 501 identifies the new shoulder or passage for every light.
   for(const mode of [high,low].filter(Boolean))for(const speed of [1,3,6])for(const hz of [20,30,60]){
     const trial=visit558(doors,id,mode,mode===high?eye.standing:eye.seated,speed,hz)
     returns++
     targets+=trial.targets
     sweep+=trial.sweep
   }
   continue
 }
 const row=rooms.find(a=>a[0]==='R36-'+n)
 const flange=.383*D/1000*1.14,centre=station+offset
 assert(Math.abs(face-k*row[k>0?7:6]+.037)<.001,id)
 assert(Math.min(centre-row[4],row[5]-centre)>.037+flange,id)
 if([1838,1853,1868,1899].includes(id))assert(Math.min(centre-row[4],row[5]-centre)>.037+flange+.027,id)
 const door=doors.leaves.find(d=>d.level==='E'&&Math.abs(d.x-row[9])<.001&&Math.abs(d.s-row[8])<.001)
 const {x,s,level}=door,hand=Math.sign(x),lane=hand<0?5.78:n>=160&&n<=165?3.74:6.85
 for(const mode of [high,low].filter(Boolean)){
  const [u,t]=mode
  assert(t>+row[4]&&t<+row[5]&&k*u>+row[6]&&k*u<+row[7],id)
  const entry=Math.abs(x)+.98
  for(const speed of [1,3,6])for(const hz of [20,30,60]){
   const p={x:hand*lane,y:-s,level}
   function go(tx,ts){
     const dx=hand*tx-p.x,dy=-ts-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
     for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
     assert(p.level===level&&Math.hypot(p.x-hand*tx,p.y+ts)<.001&&clear(p.x,p.y,level),[x,s,tx,ts,p.x,-p.y])
   }
   function swing(open){
     let e={x:p.x,y:floor(p.x,p.y,level)+(mode===low?eye.seated:eye.standing),z:-p.y}
     const dx=x-e.x,dz=s-e.z,L=Math.hypot(dx,dz);assert(doors.target(e,{x:dx/L,z:dz/L},level)===door,[x,s,e.x,e.z])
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
   swing(true)
   go(entry,s)
   swing(false)
   go(u,s)
   go(u,t)
   go(u,s)
   go(entry,s)
   swing(true)
   go(lane,s)
   swing(false)
  }
 }
}
assert.deepEqual([returns,targets,sweep],[270,1008,40320])
const file='docs/spaces/sightlines485.csv',result=data.join('\n')+'\n'
if(process.argv.includes('--write485'))writeFileSync(file,result)
assert.equal(readFileSync(file,'utf8'),result)
console.log('19 E cabin lights and one passage light, 3 inspection-only G lights including 131, 1702 rays, 828 rim checks, 270 round trips and 1008 door targets.')
} finally {
 useDoorCollision(null)
}
