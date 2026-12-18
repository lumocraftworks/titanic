// Intermediate forward Grand flights and C head closures.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {q,nav,floor,clear,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'

const near=(v,t,d=.0001)=>assert(Math.abs(v-t)<d,[v,t,d])
const [a,run,w,landing,half]=q.grand.forward
const m=a+landing,b=m+run,mid=a+landing/2

const {bow,flare}=q.grandCurves.forward
const [n,r]=q.grandCurves.intermediateRisers
assert.deepEqual([n,r],[12,7])
const levels=[['C','3','B','X055'],['B','4','A','X058']]
const {links}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const markers=readFileSync('docs/spaces/markers35.csv','utf8').split('\n')
const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
let walks=0
function exercise(points){
 for(const rate of [1,3,6])for(const reverse of [false,true]){
   const route=reverse?[...points].reverse():points.slice()
   const [x,s,level]=route.shift(),pos={x,y:-s,level}
   assert(clear(x,-s,level))
   for(let j=0;j<3000&&route.length;j++){
     const step=stepRoute(pos,route,j%2?.016:.08,rate)
     assert(!step.blocked,JSON.stringify([pos,route[0],rate]))
     if(typeof pos.level==='number'&&nav.divided.includes(pos.level))assert(Math.abs(pos.x)>.38)
   }
   assert.equal(route.length,0)
   walks++
 }
}
useDoorCollision(sys.blocks)
try{
 for(const side of [-1,1]){
   const x=side*.79,u=side*3.91
   exercise([[u,mid,'C'],[u,62.04,'C'],[x,62.04,'C'],[x,mid,'3'],[u,mid,'B'],
    [u,62.04,'B'],[x,62.04,'B'],[x,mid,'4'],[u,mid,'A']])
   for(const k of ['B','C']){
     exercise([[u,52.69,k],[u,mid,k],[u,62.04,k],[-u,62.04,k],[-u,mid,k]])
     exercise([[x,61.51,k],[x,62.04,k],[0,62.04,k],[0,63.9,k]])
   }
 }
}finally{useDoorCollision()}
console.log(walks,'walks around intermediate flights')
const bounds=new Box3(new Vector3(-7.2,-6,47),new Vector3(7.2,5.5,66))
const meshes=[]
let shell
const heads=[]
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
   if(['shell.deck','shell.chalk'].includes(name))heads.push(o)
   meshes.push(o)
 })
}
assert(shell&&heads.length===2)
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

for(const [low,turn,high,id] of levels){
 const flight=nav.stairs.findIndex(([name,k])=>name==='Grand forward'&&k===low)
 const rise=(q.levels[high]-q.levels[low])/(n+r)
 near(rise,(q.levels[turn]-q.levels[low])/n)
 near(rise,(q.levels[high]-q.levels[turn])/r)
 assert(nav.divided.includes(flight)&&rise<q.maxRiser)
 assert(!clear(0,-(b+bow),low)&&!clear(0,-m,turn)&&!clear(0,-m-.5,flight))
 const link=links.find(l=>l.id===id)
 assert.deepEqual(link.points,[-.79,.79].flatMap(x=>[[low,62.04,x,low],[low,57.54,x,turn]]))
 const rows=markers.filter(l=>l.startsWith(id+','))
 assert.equal(rows.length,4)
 for(const row of rows){
   const [,i,,,x,matched,k,gap]=row.split(',')
   assert(matched==='yes'&&+gap<=.35)
   assert.equal(k,link.points[i-1][3])
   near(+x,link.points[i-1][2])
 }
 const wood=meshes.filter(o=>o.userData.name==='shell.Grand.Centre.'+low+'.deck')
 assert(wood.length)
 for(const t of [.25,.5,.75]){
   const s=m+(run+bow)*(1-t),h=floor(0,-s,low)+t*n*rise
   near(cast(wood,0,s,h+1.18,-1,.30).point.y,h+1.046,.009)
 }
 for(const sign of [-1,1]){
  for(let i=0;i<n;i++)for(const lane of [.79,.96]){
    const t=(i+.5)/n,x=sign*lane
    const f=x/(half+flare*(1-t)**1.55)
    const s=m+(run+bow*(1-f*f))*(1-t)
    const h=floor(x,-s,low)
    near(floor(x,-s,flight),h+t*n*rise,.001)
    support(x,s,h+(i+1)*rise)
  }
  for(let i=0;i<r;i++)for(const ds of [-.25,0,.25]){
    const x=sign*(half+(w-half)*(i+.5)/r),s=mid+ds
    support(x,s,floor(x,-s,turn)+(i+1)*rise)
  }
  for(const s of [57.54,mid]){
    const x=.79*sign
    support(x,s,floor(x,-s,turn))
  }
 }
}
console.log(probes,'step and turn headroom samples, minimum',minimum)

// At each chord end test below the deck and above it. Reject a
// closure that rises through B or stops short of the floor.
let checks=0
for(const [s,limit,dir] of [[48.064,5.17,-1],[53.386,3.05,1],[65.736,7.03,1]]){
 for(let i=-24;i<=24;i++){
   const x=limit*i/25,y=floor(x,-s,'B')
   for(const depth of [.002,.016,.029,.053]){
     const ray=new Raycaster(new Vector3(x,y-depth,s-dir*.025),new Vector3(0,0,dir),0,.04)
     // On the upper row the underside of B can precede the upright face.
     const face=ray.intersectObjects(heads,false).find(hit=>Math.abs(hit.face.normal.z)>.999)
     assert(face)
     near(face.point.z,s,.001)
     checks++
   }
   const deck=cast([shell],x,s,y+.015,-1,.03)
   assert(deck&&deck.point.y<y+.0002&&deck.point.y>y-.002)
 }
}
console.log(checks,'C wall head probes across three seams')
