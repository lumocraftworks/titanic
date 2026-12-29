import stern513 from '../exterior/ports513.json' with {type:'json'}
import {crew509} from './marks509.mjs'
import {linen505} from './marks505.mjs'
import {marks497} from './marks497.mjs'
import {marks489} from './marks489.mjs'
import {marks485} from './marks485.mjs'
import {marks477} from './marks477.mjs'
import {marks473} from './marks473.mjs'
// Retain the uncut observations from 481e0fe, then rescan every profile light.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {glaze219} from './glass219.js'
import {assets} from './sections.js'
import {clear,floor,p} from './walk.js'
const csv=file=>readFileSync(file,'utf8').trim().split('\n').slice(1).map(line=>line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/))
const path='docs/spaces/lining433.csv'
const baseline=csv(path).map(r=>r.slice(0,11)),rooms=csv('docs/spaces/rooms36.csv')
const panes=csv('docs/spaces/windows28.csv'),ports=csv('docs/spaces/ports237.csv')
const shell=[],local=[]
const chunks=readdirSync('dist/form').filter(f=>/^bridge-deck-.*\.glb$/.test(f)).map(f=>f.slice(0,-4))
for(const pack of [...assets,...chunks]){
 const b=readFileSync('dist/form/'+pack+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh)return
   const g=m.geometry
   g.computeBoundingBox()
   const {min,max}=g.boundingBox.clone().applyMatrix4(m.matrixWorld)
   const inRoom=max.x>=7&&max.y>=-10&&min.y<=-6&&max.z>=32&&min.z<=49
   const survey=pack==='shell'&&min.y<=-.8&&max.y>=-14&&(min.x<=-2||max.x>=2)
   if(!inRoom&&!survey)return
   glaze219(m)
   m.material.side=DoubleSide
   g.boundsTree=new MeshBVH(g,{indirect:true})
   m.raycast=acceleratedRaycast
   if(inRoom)local.push(m)
   if(survey&&!m.material.transparent)shell.push(m)
 })
}
const cast=(a,b,set=local)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(set,false)
const name=hit=>hit.object.userData.name||hit.object.parent.userData.name
const now=[]
for(const [id,deck,side,S,,atlas,,,,method] of ports){
 const [,,,X,Z,w,h]=panes[id-1],k=Math.sign(X),s=+S,x=+X,z=+Z
 const nearest=(u,v)=>cast(new Vector3(x-.01*k,z+v,s+u),new Vector3(x-2.25*k,z+v,s+u),shell).find(h=>name(h).startsWith('shell.'))
 // The post office return still interrupts the perpendicular grid at
 // 246. Preserve that observation and check the actual axis of all
 // inclined sleeves before treating any opening as resolved.
 const mouth=marks497.find(row=>row[0]===+id&&row[7])??marks485.find(row=>row[0]===+id&&row[7])??marks473.find(row=>row[0]===+id&&row[7])??marks477.find(row=>row[0]===+id&&row[7])
 if(mouth){
   const [,,,,face,,,shift]=mouth
   let transverse=0
   for(const u of [-.15,0,.15])for(const v of [-.15,0,.15]){
     const at=t=>new Vector3(k*t,z+v*h,s+u*w+shift*(k*x+.030-t)/(k*x+.038-face))
     assert(!cast(at(k*x-.01),at(face-.04),shell).some(h=>name(h).startsWith('shell.')),[id,u,v])
     const fixed=nearest(u*w,v*h)
     if(fixed&&name(fixed)==='shell.chalk'&&Math.abs(k*fixed.point.x-face-.074)<.005)transverse++
   }
   if(+id===246)assert.equal(transverse,6)
   continue
 }
 // 476. A second wall 1.798 m inside light 121 now closes the
 // adjacent cabin. Verify that the landing still has the clear lumen.
 // 484–485. At 131 the new lining is open. The first solid face
 // beyond it is the inboard stair partition, 5.910 + 0.037 m.
 if(+id===121||+id===131){
   const stair=+id===131
   assert.deepEqual([deck,atlas,method],['G',stair?'G100':'G078','Lining opened'])
   for(const u of [-.15,0,.15])for(const v of [-.15,0,.15]){
     const cabin=nearest(u*w,v*h)
     assert(name(cabin)==='shell.chalk'&&Math.abs(cabin.point.x-(stair?5.947:5.957))<.001)
   }
   continue
 }
 const hit=nearest(0,0)
 // A shallower lining behind the double crescent still needs review.
 if(!hit||(hit.distance<.98&&+id!==151))continue
 const wall=hit.point.x
 let count=0
 for(const u of [-.15,0,.15])for(const v of [-.15,0,.15]){
   const probe=nearest(u*w,v*h)
   if(probe&&name(probe)===name(hit)&&Math.abs(probe.point.x-wall)<.005)count++
 }
 now.push([id,deck,side,String(s),atlas,Math.abs(x-wall).toFixed(3),wall.toFixed(3),name(hit),Math.abs(hit.face.normal.x).toFixed(3),String(count),method])
}
const fitted=new Map([[448,133],[468,134],[476,134],[494,135],[511,135],[525,136]])
// Study 449. Keep pre-rebuild watch rectangles in the historical register.
// The other nine new sleeves never appeared in this limited-depth sample.
const watches=new Map([[37,294],[38,294],[43,294],[44,294],[59,294],
 [63,292],[71,293],[81,292],[86,293],[90,292],[96,293]])
// Study 453. Only six F flags had an associated watch room in 433.
// The five formerly unassigned observations now fall in fitted returns.
const firemen=new Map([[32,295],[35,295],[46,295],[49,295],[54,295],[57,295],
 [64,null],[70,null],[73,null],[75,null],[76,null]])
// 457 resolves the G watch rectangles and six flank or landing hits.
const lowerCrew=new Map([[33,296],[34,297],[47,296],[48,297],[55,296],[56,297],
 [65,null],[69,null],[83,null],[84,null],[92,null],[93,null]])
// 461. Keep the original labels and dimensions in the ledger. The two
// stair walls still need review, now assigned to a dedicated landing.
const sanitary=new Map([[166,209],[167,212],[178,212],[180,209],[186,212],
 [189,209],[192,212],[201,210],[202,213],[210,211],[211,214]])
// 465. The return at the mail stair had no assigned room rectangle.
const cabins=new Map([[164,182],[169,172],[177,173],[204,185],[206,175],
 [222,176],[229,176],[239,null],[281,188],[294,188]])
// 469. The eight No. 2 cabin lights and three baggage openings.
const gForward=new Map([[165,215],[168,177],[175,216],[176,178],[184,216],
 [185,178],[195,179],[198,217],[205,232],[214,232],[221,245]])
// 473. Keep both double-crescent marks in the original review set.
const court=new Map([[235,247],[237,316],[246,180],[248,249],[268,251],[289,252],[290,180]])
// Two F positions lie beyond the old 2.25 m reach (1929, 1932).
const stern=new Map([[1911,1],[1912,5],[1913,47],[1914,43],[1922,2],[1923,6],[1924,48],
 [1926,44],[1930,7],[1931,49],[1939,4],[1940,8],[1941,50],[1943,46]])
// 485. Both ordinary G marks were unmatched in the original survey.
// Three E locations were outside that survey's 2.25 m reach.
// Preserve the survey before 558 moved the room boundaries. At 1850
// the old heel of the bay has been removed. No room takes its place.
const old558=new Map([[1740,160],[1755,161],[1764,161],[1776,162],[1796,163],[1828,164],[1839,165]])
const afterE=marks485.filter(([id])=>![1827,1889,1899].includes(id)).map(([id,,,,,atlas,room])=>[id,atlas[0]==='G'?null:old558.get(id)??room])
// 489. Six end walls had no assigned room in 433.
const spurs=marks489.map(([id,,,,,,room])=>[id,room])
const linen=linen505.map(([id,,,,,,room])=>[id,room])
const crew=crew509.map(([id,,,,,,room])=>[id,room])
// Two more apertures lie outside the original 2.25 m survey.
const after513=stern513.filter(([id])=>![1933,1944].includes(id)).map(([id,,,,,,room])=>[id,room])
const resolved=new Map([[1850,null],...after513,...crew,...linen,...spurs,...afterE,...fitted,...watches,...firemen,...lowerCrew,...sanitary,...cabins,...gForward,...court,...stern])
assert.equal(resolved.size,140)
assert.equal(baseline.length,223)
assert.deepEqual(now,baseline.filter(([id])=>!resolved.has(+id)).map(row=>{
 if(row[0]==='151'){
   assert.equal(row[4],'G006')
   return [...row.slice(0,4),'G100','0.831','7.527',...row.slice(7)]
 }
 if(['122','133','143','152'].includes(row[0])){
   assert.equal(row[4],'F006')
   return [...row.slice(0,4),'F091',...row.slice(5)]
 }
 if(!['125','144'].includes(row[0]))return row
 assert.equal(row[4],'E007')
 return [...row.slice(0,4),'E121',...row.slice(5)]
}))
assert.equal(now.length,83)
const output=['id,deck,side,station,atlas,depth,face,material,normal_x,same_face,method,matching_envelopes,study433']
const counts={E:0,F:0,G:0}
let rays=0
for(const row of baseline){
 const [id,deck,side,S,atlas,,wall,material,n,c]=row,k=Math.sign(wall),s=+S
 const room=fitted.get(+id)
 // Preserve the six old rectangles as the uncut survey found them.
 const former=resolved.get(+id)
 const matches=former===null?[]:former?['R36-'+String(former).padStart(3,'0')]:material==='shell.chalk'&&c==='9'&&+n===1?rooms.filter(r=>r[1]===deck&&+r[4]<=s&&+r[5]>=s&&Math.abs(+r[k>0?7:6]+.037*k-wall)<.005).map(r=>r[0]):[]
 if(matches.length&&!former)counts[deck]++
 output.push([...row,matches.join('|'),room?'opened':matches.length?'review lining':'inspect separately'].join(','))
 if(!room)continue
 assert.deepEqual([deck,side,atlas,+wall,...matches],['E','starboard','E043',12.387,'R36-'+room])
}
assert.deepEqual(counts,{E:7,F:21,G:11})
const result=output.join('\n')+'\n'
assert.equal(readFileSync(path,'utf8'),result)
const live=['id,station_m,atlas,owner,standing_x,standing_aim_mm,seated_x,seated_aim_mm,seated_result']
let seated=0
// Study 439. Test actual room-side views, including the two passage ends.
// The target for the low eye may lie above the pane centre, never outside it.
for(const [id,s,atlas,label,x,aim,sx,sa] of [
 [401,32.70,'E100','E-9',9.39,0,9.39,70],
 [417,34.50,'E101','E-10',10.85,45,10.64,130],
 [436,36.35,'E043','third passage',9.45,0,7.95,110],
 [448,38.15,'E103','E-17',10.85,45,10.64,130],
 [468,40,'E102','E-16',9.39,0,9.39,123],
 [476,40.90,'E104','E-18',9.39,0,9.39,130],
 [494,42.75,'E105','E-19',10.85,45,10.64,130],
 [511,44.55,'E099','fourth passage',9.45,0,7.95,110],
 [525,46.40,'E107','E-21',10.85,80,10.64,130],
 [542,48.25,'E106','E-20',9.39,0,9.39,132]
]){
 const [,,station,X,Z,,,d,mesh]=panes[id-1]
 assert.equal(+station,s)
 assert.equal(ports.find(r=>+r[0]===id)[5],atlas,id)
 const point=(x,u=0,v=0)=>new Vector3(x,+Z+v,s+u)
 const check=(a,b)=>{
   const hits=cast(a,b)
   assert(hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent),[id,a.toArray(),hits.map(name)])
   rays++
 }
 const eye=(u,h)=>new Vector3(u,floor(u,-s,'E')+h,s)
 const a=eye(x,p.standing),b=eye(sx,p.seated)
 const end=(e,h)=>point(+X,0,h/1000).lerp(e,-.08)
 assert(clear(x,-s,'E')&&clear(sx,-s,'E'),[id,'walk',x,sx])
 check(a,end(a,aim))
 const blocked=cast(b,end(b,sa)).find(h=>!h.object.material.transparent)
 if(blocked){
   assert.equal(name(blocked),'shell.chalk',id)
   let passed=[]
   for(let i=0;i<=36;i++){
     const u=sx+(i-18)*.01
     if(!clear(u,-s,'E'))continue
     const e=eye(u,p.seated)
     for(let h=80;h<=145;h++){
       const contacts=cast(e,end(e,h))
       if(contacts.some(v=>name(v)===mesh)&&contacts.every(v=>v.object.material.transparent))passed.push([u,h])
     }
   }
   assert.equal(passed.length,0,id)
 }
 else {check(b,end(b,sa));seated++}
 live.push([id,s.toFixed(2),atlas,label,x,aim,sx,sa,blocked?'blocked':'clear'].join(','))
 for(let j=0;j<24;j++){
   const angle=j*Math.PI/12,r=+d*.383
   const off=(x,f)=>point(x,f*r*Math.cos(angle),f*r*Math.sin(angle))
   const a=off(12.273,.70),b=off(+X+.14,.70)
   check(a,b);check(b,a)
   assert(cast(off(12.273,1.07),off(12.315,1.07)).some(h=>name(h).endsWith('.Port244.E.buff')&&Math.abs(h.point.x-12.305)<.001),[id,j])
 }
}
const file='docs/spaces/sightlines439.csv',data=live.join('\n')+'\n'
if(process.argv.includes('--write439'))writeFileSync(file,data)
assert.equal(readFileSync(file,'utf8'),data)
console.log(now.length,'deep candidates remain,',counts.E+counts.F+counts.G,'with room planes.',rays,'clear rays, 240 lip probes and',seated,'seated views.')
