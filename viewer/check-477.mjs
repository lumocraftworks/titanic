import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {meshes,name} from './sightlines457.mjs'
import {nav,p as eye,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {marks477,stern477} from './marks477.mjs'

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const panes=csv('windows28'),ports=csv('ports237'),old=csv('lining433'),rooms=csv('rooms36')
const doors=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
useDoorCollision(doors.blocks)
const roomId=n=>'R36-'+String(n).padStart(3,'0')
const data=['id,side,station_m,atlas,room,diameter_mm,lining_x,glass_x,mouth_aft_mm,eye_x,eye_station,aim_aft_mm,aim_up_mm,standing_samples,seated_samples']
let rail=0,probes=0,rims=0,returns=0,targets=0,sweep=0
const cast=await meshes(['after','fine-after','stern','fine-stern'],203,objects=>{
  // A clear view past a fitting does not guarantee that its frame
  // misses a projecting fastener. Check actual triangle contact too.
  const label=o=>name({object:o})
  const mounts=objects.filter(o=>/^(bow|stern)\.(Detail\.)?Port244\.[FG]\./.test(label(o)))
  const fixtures=objects.filter(o=>/^(bow\.Forward(Berth|Edge)478|stern\.(WashMount129|CabinBunk63|Edge129))\./.test(label(o)))
  for(const area of ['bow','stern']){
    const selected=fixtures.filter(o=>label(o).startsWith(area+'.'))
    const hardware=mounts.filter(o=>label(o).startsWith(area+'.'))
    assert(selected.length&&hardware.length,area)
    for(const a of selected)for(const b of hardware){
      const transform=a.matrixWorld.clone().invert().multiply(b.matrixWorld)
      assert(!a.geometry.boundsTree.intersectsGeometry(b.geometry,transform),[label(a),label(b)])
    }
  }
})
for(const [id,k,s,D,face,atlas,n,offset,u,t,up,aft] of marks477){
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
   // At 120 the berth rail comes within 25 mm of the wall. Test
   // the bore from 20 mm inside, and count the rail hits at 40 mm.
   const a=ray(face-(id===120?.020:.04)),b=ray(x+.12)
   if(id===120){
     const hidden=cast(ray(face-.04),a).filter(h=>!h.object.material.transparent)
     assert(hidden.every(h=>name(h)==='bow.ForwardBerth478.iron'&&h.point.x> -6.418))
     if(hidden.length)rail++
   }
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
 if(s<0){
   // The port aisle gives a standing view past the upper tier. The
   // starboard transverse stack leaves 107 with a bore check only.
   if(k<0){
     const ux=id===112?5.25:5.20,station=id===112?s:-6.35
     const e=new Vector3(-ux,floor(-ux,-station,'g')+eye.standing,station)
     assert(clear(-ux,-station,'g')&&passes(e,point(x,id===112?0:.030,id===112?-.05:-.06).lerp(e,-.04)),id)
   }
   continue
 }
 const level=deck==='G'?'i':'h',eyeX=k*u
 const samples=height=>{
    const e=new Vector3(eyeX,floor(eyeX,-t,level)+height,t),values=[]
    for(let j=-100;j<=100;j++)if(passes(e,point(x,aft/1000,j/1000).lerp(e,-.04)))values.push(j)
    return values
 }
 const high=samples(eye.standing),low=samples(eye.seated)
 assert(high.includes(up)&&high.length>=5,[id,up,high.length])
 data.push([id,side,s.toFixed(2),atlas,room,D,k*face,X,Math.round(offset*1000),eyeX,t.toFixed(3),aft,up,high.length,low.length].join(','))
}
assert.deepEqual([probes,rims,rail],[1406,684,11])
// Retain the old 246 opening in the landing pocket. The new cabin
// wall in front of it is behind the eye on this side of the landing.
{
 const [,side,S,X,Z]=panes[120]
 assert.equal(side,'starboard')
 const u=6.2,t=-6.19
 assert(clear(u,-t,'g'))
 const e=new Vector3(u,floor(u,-t,'g')+eye.standing,t)
 const hits=cast(e,new Vector3(+X,+Z-.04,+S-.04).lerp(e,-.05))
 assert(hits.some(h=>name(h)==='shell.Lights.glass')&&hits.every(h=>h.object.material.transparent),[121,hits.map(name)])
}
for(const mark of stern477){
 const [,hand,,,,,n,,u,t]=mark
 const room=rooms.find(a=>a[0]===roomId(n))
 const door=doors.leaves.find(d=>d.level===room[2]&&Math.abs(d.x-room[9])<.001&&Math.abs(d.s-room[8])<.001)
 const {x,s,level}=door
 assert(door.label.includes('After third-class room')&&Math.sign(x)===hand)
 for(const speed of [1,3,6]){
  const p={x:hand*3.08,y:-s,level}
  function go(tx,ts){
    const dx=hand*tx-p.x,dy=-ts-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*30)
    for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,dy),time/steps,speed)
    assert(p.level===level&&Math.hypot(p.x-hand*tx,p.y+ts)<.001&&clear(p.x,p.y,level),[x,s,tx,ts,p.x,-p.y])
  }
  function swing(open){
    let e={x:p.x,y:floor(p.x,p.y,level)+eye.standing,z:-p.y}
    const dx=x-e.x,dz=s-e.z,L=Math.hypot(dx,dz)
    targets++
    assert(doors.target(e,{x:dx/L,z:dz/L},level)===door,[x,s,e.x,e.z])
    assert(doors.set(door,open,e))
    for(let i=0;i<40;i++){
     doors.advance(1/90,e)
     sweep++
     assert(clear(p.x,p.y,level),[x,s,p.x,-p.y,i,open])
    }
    assert.equal(door.progress,+open)
  }
  returns++
  swing(true)
  go(u,s)
  go(u,s+.65)
  swing(false)
  go(u,t)
  go(u,s+.65)
  swing(true)
  go(u,s)
  go(3.08,s)
  swing(false)
 }
}
assert.deepEqual([returns,targets,sweep],[48,192,7680])
const file='docs/spaces/sightlines477.csv',result=data.join('\n')+'\n'
if(process.argv.includes('--write477'))writeFileSync(file,result)
assert.equal(readFileSync(file,'utf8'),result)
console.log('16 stern standing views, 48 round trips, 192 door targets. Including 3 forward openings, 1406 two-way rays and 684 lip checks.')
