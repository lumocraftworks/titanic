// D reception is the taller and more deeply bowed approach to the forward Grand.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q,nav,grandCurve,views,floor,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const near=(v,t,d=.0001)=>assert(Math.abs(v-t)<d,[v,t,d])
const [a,run,w,landing,half]=q.grand.forward
const m=a+landing,b=m+run,mid=a+landing/2
const {bow,flare,risers}=grandCurve('forward','d')
const [n,r]=risers
const rise=(q.levels.C-q.levels.d)/(n+r)
near(rise,(q.levels['2']-q.levels.d)/n)
near(rise,(q.levels.C-q.levels['2'])/r)
assert(rise>0&&rise<=q.maxRiser)
const flight=nav.stairs.findIndex(([name,k])=>name==='Grand forward'&&k==='d')
const [,,turn,,start,end]=nav.stairs[flight]
near(start,b)
near(end,m)
assert(turn==='2'&&nav.divided.includes(flight))
const below=nav.obstacles.find(([k,u,v,l,h])=>k==='d'&&l===-.53&&h===.53)
near((below[1]+below[2])/2,b+bow)
assert(!clear(0,-(b+bow),'d')&&!clear(0,-m,'2'))
assert(!clear(0,-(m+.5),'C'))
for(const [label,x,y,,,k] of views)if(k==='d')assert(clear(x,y,k),label)

// Love Collection D detail at 840 × 475 from (1660,1480). Check separate
// near-axis scanlines and the transverse return marks at local column 411.
const detail=[
 [245,256,268,280,292,305,318,332,344,357,370,382,393],
 [244,255,266,280,292,304,318,332,344,356,369,381,391],
 [244,255,268,280,292,304,318,332,343,356,370,381,392]
]
const returns=[[154,143,132,119,105,91],[274,286,300,314,328,342]]
for(const row of returns){
 assert.equal(row.length,r)
 for(let i=1;i<r;i++)assert(Math.abs(row[i]-row[i-1])>=10)
}
const projection=(g,t,x)=>q.liftFront+(g-x)*(m-q.liftFront)/(g-t)
const wide=projection(404,326,250),close=projection(569,402,244)
near(b+bow,wide,.10)
near(b+bow,close,.05)
near(b,projection(569,402,282),.02)
function residual(extension){
 const err=detail.flatMap(row=>{
   assert.equal(row.length,n)
   return row.map((x,i)=>projection(569,402,x)-(m+(run+extension)*(1-i/n)))
 })
 return Math.sqrt(err.reduce((v,e)=>v+e*e,0)/err.length)
}
assert(residual(bow)<.07&&residual(q.grandCurves.forward.bow)>.40)
console.log('D centre estimates',wide,close,'foot',b+bow,'RMS',residual(bow))

// Walk across the piano approach with the stool, case, lamp and doors live.
const [px,ps]=q.passenger.grandPiano
assert(!clear(px,-ps,'d')&&!clear(px,-(ps-.86),'d'))
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let trips=0
function exercise(route){
 for(const speed of [1,3,6])for(const reverse of [false,true]){
   const points=reverse?[...route].reverse():route.slice()
   const [x,s,level]=points.shift(),p={x,y:-s,level}
   assert(clear(x,-s,level))
   const crossed=new Set()
   for(let i=0;points.length&&i<5000;i++){
     const next=stepRoute(p,points,i%2?.017:.08,speed)
     assert(!next.blocked,JSON.stringify([p,points[0],speed,reverse]))
     crossed.add(p.level)
   }
   assert.equal(points.length,0)
   if(route.some(([,s,k])=>k==='C'))assert(crossed.has(flight)&&crossed.has('2'))
   trips++
 }
}
useDoorCollision(sys.blocks)
try{
 for(const sign of [-1,1]){
   const x=sign*.79
   exercise([[sign*5,69,'d'],[sign*5,62.04,'d'],[x,62.04,'d'],
     [x,57.54,'2'],[x,mid,'2'],[sign*3.91,mid,'C'],[sign*3.91,62.04,'C']])
   exercise([[0,63.1,'d'],[sign*.92,63.1,'d'],[sign*.92,62.04,'d'],[sign*5,62.04,'d']])
   exercise([[sign*3.91,mid,'d'],[sign*3.91,62.04,'d'],[x,62.04,'d'],
     [x,mid,'2'],[sign*3.91,mid,'C']])
 }
}finally{useDoorCollision()}
console.log(trips,'directed piano crossings and reception walks')

// The reference axis stays in nav.stairs. The atlas records the walkable
// approaches on either side of the candelabrum and divided flight.
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const link=links.find(l=>l.id==='X052')
assert.deepEqual(link.spaces,['D015','D013'])
assert.deepEqual(link.points,[-.79,.79].flatMap(x=>[['D',62.04,x,'d'],['D',57.54,x,'2']]))
for(const [,s,x,k] of link.points)assert(clear(x,-s,k))
const markers=readFileSync('docs/spaces/markers35.csv','utf8').split('\n').filter(l=>l.startsWith('X052,'))
assert.equal(markers.length,4)
for(const row of markers){
 const [,i,,,x,matched,k,gap]=row.split(',')
 assert(matched==='yes'&&+gap<=.35)
 assert.equal(k,link.points[i-1][3])
 near(+x,link.points[i-1][2])
}

// Probe the actual treads and both C returns. Include dressed rails,
// carried finishes and the candelabrum when measuring clear headroom.
const bounds=new Box3(new Vector3(-5.5,-8.2,55),new Vector3(5.5,.5,65))
const meshes=[]
let shell
const lamps=[]
for(const file of ['shell','bridge','fine-bridge','bridge-deck-main','bridge-deck-cabins',
 'bridge-deck-lower','room-bridge-0','room-bridge-1','room-bridge-2','room-bridge-3','room-bridge-4']){
 const data=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   const name=o.userData.name||o.parent.userData.name||''
   if(name==='shell.deck')shell=o
   if(name==='bridge.Grand.Lamp.d.chalk')lamps.push(o)
   meshes.push(o)
 })
}
assert(shell&&lamps.length)
const cast=(set,x,s,h,y,d)=>{
 const ray=new Raycaster(new Vector3(x,h,s),new Vector3(0,y,0),0,d)
 ray.firstHitOnly=true
 return ray.intersectObjects(set,false)[0]
}
let probes=0,minimum=Infinity
function support(x,s,target){
 const hit=cast([shell],x,s,target+.04,-1,.08)
 assert(hit,JSON.stringify({x,s,target}))
 near(hit.point.y,target,.003)
 for(let j=0;j<=8;j++){
   const angle=j*Math.PI/4,extent=j===8?0:.21
   const u=x+extent*Math.cos(angle),v=s+extent*Math.sin(angle)
   const upper=cast(meshes,u,v,hit.point.y+.36,1,5)
   assert(upper,JSON.stringify({u,v,target}))
   const gap=upper.point.y-hit.point.y
   assert(gap>2,JSON.stringify({u,v,gap,mesh:upper.object.userData.name}))
   minimum=Math.min(minimum,gap)
   probes++
 }
}
for(const sign of [-1,1]){
 for(let i=0;i<n;i++)for(const lane of [.79,.96]){
   const t=(i+.5)/n,x=sign*lane
   const f=x/(half+flare*(1-t)**1.55)
   const s=m+(run+bow*(1-f*f))*(1-t)
   const h=floor(x,-s,'d')
   near(floor(x,-s,flight),h+t*n*rise,.001)
   support(x,s,h+(i+1)*rise)
 }
 for(let i=0;i<r;i++)for(const ds of [-.25,0,.25]){
   const x=sign*(half+(w-half)*(i+.5)/r),s=mid+ds
   support(x,s,floor(x,-s,'2')+(i+1)*rise)
 }
 for(const s of [57.54,mid]){
   const x=.79*sign
   support(x,s,floor(x,-s,'2'))
 }
 for(const dx of [.79,1.46,2.23,3.24,3.74,4.45,5]){
   const x=sign*dx
   support(x,62.04,floor(x,-62.04,'d'))
 }
 for(const ds of [.2,.65,1.18]){
   const s=m+ds,x=sign*1.06
   assert(!cast([shell],x,s,floor(x,-s,'C')+.03,-1,.25))
 }
}
// Count the 12 + 8 + 1 lamps where the assembly now stands.
for(const [count,radius,height] of [[12,.47,1.92],[8,.285,2.095],[1,0,2.27]]){
 for(let i=0;i<count;i++){
   const t=i*2*Math.PI/count,h=floor(0,-b-bow,'d')+height
   const hit=cast(lamps,radius*Math.cos(t),b+bow-radius*Math.sin(t),h+.15,-1,.25)
   assert(hit,[count,i])
   near(hit.point.y,h+.08,.002)
 }
}
console.log(probes,'headroom samples, minimum',minimum,'and 21 lamp positions')
