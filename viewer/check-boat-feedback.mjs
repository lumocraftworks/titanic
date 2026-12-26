// The sloping deck, the pilot's berth and the exposed edge of Boat Deck.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Group,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {floor,clear,q,nav,views,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'

const parts=[],group=new Group(),sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
for(const file of ['shell','bridge']){
 const data=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const name=o.userData.name
   if(name?.includes('.Panel55.'))sys.bind(group,name,o.geometry,o.material)
   if(!/^shell\.(deck|chalk)$|\.Grand\.Cupola\.forward\./.test(name))return
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   parts.push(o)
 })
}
for(const id of ['PILOT','SOFFIT','FASCIA']){
 const [,x,y,,,level]=views[shortcuts.indexOf(id)]
 assert(clear(x,y,level),id)
}
for(const side of [-1,1]){
 for(const [x,h] of [[4,2.11],[6.3,2.53]])for(const s of [49,52,54,56,58,60,62,64,65]){
  if(side>0&&s>=62)continue
  const origin=new Vector3(side*x,floor(side*x,-s,'T')+1.65,s)
  const hit=new Raycaster(origin,new Vector3(0,1,0),0,1.5).intersectObjects(parts)[0]
  assert(Math.abs(hit.distance+1.65-h)<.03,[x,s,hit.distance])
 }
 for(let i=0;i<q.promenadeBays;i++){
   const s=87.9616+(i+.5)*(165.4-87.9616)/q.promenadeBays
   for(const h of [2.56,2.68,2.81]){
     const origin=new Vector3(14*side,floor(13.12,-s,'A')+h,s)
     const hit=new Raycaster(origin,new Vector3(-side,0,0),0,.85).intersectObjects(parts)[0]
     if(h===2.56)assert(!hit,[side,s])
     else assert(hit?.object.userData.name==='shell.chalk'&&Math.abs(hit.distance-.813)<.002,[side,s,h])
   }
 }
}
const pilot=sys.leaves.find(d=>d.gate55==='X774')
const berth=nav.obstacles.find(([k,a,b,l])=>k==='T'&&a>28.38&&a<28.39&&l===2.43)
assert(berth&&Math.abs(pilot.x-1.89)<.001)
const records=group.userData.doors.flatMap(b=>b.ranges.filter(r=>r.leaf===pilot).map(r=>[b,r]))
assert(records.length>=3)
assert(sys.set(pilot,true))
let max=-Infinity
for(let i=0;i<=180;i++){
 if(i)sys.advance(1/540)
 sys.sync(group)
 for(const [b,r] of records)for(let j=r.start;j<r.end;j+=3)max=Math.max(max,b.p[j])
}
assert(pilot.ds>.999&&berth[3]-max>.06,[pilot.ds,max])
console.log('Forward headroom, both open promenades and 181 pilot door positions passed, berth clearance',berth[3]-max)
