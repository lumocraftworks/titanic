import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {nav,p,views,shortcuts,clear,walk,travelSpeed,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {marks469} from './marks469.mjs'
import {meshes,name} from './sightlines457.mjs'

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(row=>row.split(','))
const panes=csv('windows28'),ports=csv('ports237'),archive=csv('sightlines469')
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=sys.leaves.filter(d=>d.level==='g'&&d.s>0&&d.s<6.56&&d.label.includes('Forward third-class cabin'))
assert.equal(doors.length,8)
const data=['id,side,station_m,atlas,room,diameter_mm,original_face_x,face_x,glass_x,rise_mm,view,eye_x,eye_station,standing_aim_mm,seated_aim_mm,standing_samples,seated_samples,blocked_room_grid_points']
let trips=0,rays=0,rims=0,swings=0
const cast=await meshes(['well','fine-well','bridge','fine-bridge'],6.9,objects=>{
 const label=o=>name({object:o})
 const hardware=objects.filter(o=>/Port244\.G\./.test(label(o)))
 const fittings=objects.filter(o=>/Hatch(Berth|Edge)482/.test(label(o)))
 assert(hardware.length&&fittings.length)
 for(const a of fittings)for(const b of hardware){
   const transform=a.matrixWorld.clone().invert().multiply(b.matrixWorld)
   assert(!a.geometry.boundsTree.intersectsGeometry(b.geometry,transform),[label(a),label(b)])
 }
})

function trip(path){
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const rev of [false,true]){
  const lane=rev?path.slice().reverse():path
  const body={x:lane[0][0],y:-lane[0][1],level:'g'}
  for(const [X,S] of lane){
    const dx=X-body.x,dy=-S-body.y,time=Math.hypot(dx,dy)/travelSpeed(speed),steps=Math.ceil(time*hz)
    for(let i=0;i<steps;i++)assert(!walk(body,1,0,Math.atan2(dx,dy),time/steps,speed))
    assert(body.level==='g'&&Math.hypot(body.x-X,body.y+S)<.001&&clear(body.x,body.y,'g'),[speed,X,S,body.x,-body.y])
  }
  trips++
 }
}
// Other tests share the controller. Install collision only for the
// synchronous probes after the asynchronous geometry import.
useDoorCollision(sys.blocks)
const eyes={165:[6.875,.25,-45],175:[6.875,1.90,-67],176:[6.875,1.95,-66],184:[5.56,3.55,-25,45],185:[5.56,3.55,-25,45]}
for(const [id,k,s,D,face,atlas,n,rise] of marks469.slice(0,8)){
 const [deck,side,S,X,Z,,,d,mesh]=panes[id-1],x=k*X,r=.383*d
 const row=ports.find(a=>+a[0]===id),before=archive.find(a=>+a[0]===id)
 assert.deepEqual([deck,side,+S,+d,mesh,row[5],row[9],X,+before[7],+before[14]],
    ['G',k<0?'port':'starboard',s,D/1000,'shell.Lights.glass',atlas,'Recessed through port',before[8],k*7.643,rise*1000],id)
 const point=(a,q=0,v=0)=>new Vector3(k*a,+Z+v,s+q)
 const passes=(a,b)=>{
    const hits=cast(a,b)
    return hits.some(h=>name(h)===mesh)&&hits.every(h=>h.object.material.transparent)
 }
 for(let i=0;i<=36;i++){
   const c=Math.cos(i*Math.PI/18),v=Math.sin(i*Math.PI/18)
   const at=(a,f=i===36?0:.73,lift=0)=>point(a,r*f*c,r*f*v+lift)
   const a=at(face-.04),b=at(x+.12)
   assert(passes(a,b)&&passes(b,a),[id,i,'bore'])
   rays+=2
   if(i===36)continue
   const lip=cast(at(face-.04,1.07,rise),at(face+.003,1.07,rise))
   assert(lip.some(h=>name(h).endsWith('.Port244.G.buff')&&Math.abs(k*h.point.x-face+.008)<.001),[id,i,'lip'])
   const wall=cast(at(face-.04,1.24,rise),at(face+.105,1.24,rise)).filter(h=>name(h)==='shell.chalk')
   for(const l of [face,face+.074])assert(wall.some(h=>Math.abs(k*h.point.x-l)<.001),[id,i,l,'lining'])
   rims++
 }
 const record=[id,side,s.toFixed(2),atlas,n?'R36-'+n:'',D,before[7],k*face,X,rise*1000]
 if(!eyes[id]){
   // For a ray to pass both circular ends it must at least pass
   // both horizontal intervals. Use a generous radius at each end.
   const [u0,u1,t0,t1]=id===168?[5.99,8.05,-.07,2.85]:[6.30,8.60,3.82,6.56]
   assert(nav.fit482.some(([,a,b,w,h])=>a*k>0&&w===1.95&&Math.abs(b-s)<h/2))
   let points=0
   for(let i=Math.ceil(u0*50);i<=u1*50;i++)for(let j=Math.ceil(t0*50);j<=t1*50;j++){
     const u=i/50,t=j/50
     if(!clear(k*u,-t,'g'))continue
     const f=(face-.008-u)/(x+.03-u)
     assert(Math.abs(t-s)*(1-f)>r*(1+f),[id,u,t])
     points++
   }
   assert(points>0)
   data.push([...record,'transverse berth','','','','','','',points].join(','))
   continue
 }
 const [u,t,up,low]=eyes[id],ex=k*u
 assert(clear(ex,-t,'g'))
 if(id===165||id===184){
   const [,a,b,yaw,pitch,level]=views[shortcuts.indexOf(id===165?'GPORT469':'GSPUR481')]
   assert.deepEqual([a,b,level],[ex,-t,'g'])
   const eye=new Vector3(a,floor(a,b,level)+p.standing,-b)
   const dir=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw))
   assert(passes(eye,eye.clone().addScaledVector(dir,(+X+.12*k-a)/dir.x)),[id,'start'])
 }
 const samples=height=>{
    const e=new Vector3(ex,floor(ex,-t,'g')+height,t),values=[]
    for(let j=-100;j<=100;j++)if(passes(e,point(x,0,j/1000).lerp(e,-.04)))values.push(j)
    return values
 }
 const high=samples(p.standing),seated=samples(p.seated)
 assert(high.includes(up)&&high.length>=5,[id,up,high.length])
 if(low)assert(seated.includes(low)&&seated.length>=5,id)
 else assert.equal(seated.length,0)
 for(const d of doors){
   assert(sys.set(d,true));sys.advance(1)
   assert(clear(ex,-t,'g'),[id,d.x,d.s])
   assert(sys.set(d,false));sys.advance(1)
   swings++
 }
 if(n){
   const door=doors.find(o=>Math.abs(o.x-k*7.1)<.01)
   assert(sys.set(door,true));sys.advance(1)
   trip([[k*7.10,3.335],[k*7.10,1.4],[ex,1.4],[ex,t]])
   assert(sys.set(door,false));sys.advance(1)
 }else trip([[ex,1.4],[ex,t]])
 data.push([...record,'aisle',ex,t,up,low,high.length,seated.length,''].join(','))
}
useDoorCollision(null)
assert.deepEqual([trips,rays,rims,swings],[90,592,288,40])
const file='docs/spaces/sightlines481.csv',result=data.join('\n')+'\n'
if(process.argv.includes('--write481'))writeFileSync(file,result)
assert.equal(readFileSync(file,'utf8'),result)
console.log('8 registered lights, 592 two-way rays, 288 rim checks. 5 standing and 2 seated views, 90 walks, 3 transverse berth restrictions.')
