// Starboard C Deck. The bath entrances are drawn, both WC hinges are a trial.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {views,shortcuts,serviceCode,nav,q,floor,zone,clear,move,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import {cDeckPaths} from './cdeck44.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

export async function checkBaths(gates,u,v,j,k,inner,outer,lights,oldGates){
 const paths=cDeckPaths(nav,q)
 const system=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
 useDoorCollision(system.blocks)
 for(const d of system.leaves)if(d.kind==='room')system.set(d,true)
 system.advance(1)
 for(const [label,id,owner,link,s,x,w,turn,outside,inside] of gates){
  const entry=atlas.links.find(o=>o.id===link),room=atlas.spaces.find(o=>o.id===id)
  assert.deepEqual(entry.spaces,[owner,id])
  assert.deepEqual(entry.points,[['C',s,x]])
  assert.equal(entry.width,w)
  assert.equal(room.name,label)
  assert.deepEqual(room.strip.map(r=>r.slice(0,3)),nav.bathStrips407[label])
  const [,X,S]=nav.serviceStarts.find(r=>r[0]===label)
  assert(zone(X,-S,'C').includes(label))
  if(label.includes('bath')){
   const [,,xTub,sTub]=nav.fit28.find(([n,k])=>n===label&&k==='Bath')
   const [,,,yaw,pitch]=views[shortcuts.indexOf(serviceCode(label))]
   assert(Math.abs(yaw-Math.atan2(xTub-X,S-sTub))<1e-5&&pitch<0)
  }
  const path=paths.find(p=>p.at(-1)[0]===X&&p.at(-1)[1]===S)
  assert(path,label)
  const [,station]=nav.roomDoors.find(d=>d[4]==='C-'+label.slice(-2))
  assert.deepEqual(path[0],[q.passenger.alley[0],station,'C'])
  for(const line of [path,path.toReversed()])for(const speed of [1,3,6]){
   const [[x,s,level],...steps]=line,pos={x,y:-s,level}
   for(let n=0;steps.length&&n<10000;n++)
    assert(!stepRoute(pos,steps,n%2?.016:.08,speed).blocked,JSON.stringify({pos,next:steps[0],speed}))
   assert(!steps.length)
  }
  const leaf=system.leaves.find(o=>o.label===label&&o.kind==='room')
  assert.equal(leaf.turn,turn)
  assert.equal(leaf.ux,['Starboard bath 79','Starboard bath 85'].includes(label)?-1:1)
  if(label.includes('WC')){
   // Step across the threshold, turn toward the free wall and return.
   const pos={x,y:-s-turn*.36,level:'C'}
   const start=pos.y
   const free=Math.sign(k-j)*turn
   for(const step of [-.30*free,.30*free]){
    const previous=pos.x
    move(pos,step,0)
    assert(Math.abs(pos.x-previous-step)<.001&&Math.abs(pos.y-start)<.001,label)
   }
  }
  for(const [U,V] of [outside,inside]){
   const eye={x:U,y:floor(U,-V,'C')+1.6,z:V},len=Math.hypot(x-U,s-V)
   for(const open of [false,true]){
    assert.equal(system.target(eye,{x:(x-U)/len,z:(s-V)/len},'C'),leaf,label)
    assert(system.set(leaf,open,eye))
    for(let n=0;n<48;n++){
     system.advance(1/120,eye)
     assert(clear(U,-V,'C'),label)
    }
    assert.equal(clear(x,-s,'C'),open)
   }
  }
 }
 useDoorCollision(null)
 for(const [s,name] of lights)
  assert.equal(nav.cabinLights.find(o=>o.s===s&&o.hand===1)?.room,name)
 console.log('Four fitted gates, verified light owners, eight operating positions and 24 walks passed')

 const file=readFileSync('dist/form/shell.glb')
 const {scene}=await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset,file.byteOffset+file.length),'')
 const meshes=scene.children.filter(m=>m.userData.name==='shell.chalk')
 scene.updateMatrixWorld(true)
 for(const m of meshes){
  m.material.side=DoubleSide
  m.geometry.boundsTree=new MeshBVH(m.geometry)
  m.raycast=acceleratedRaycast
 }
 function scan(x,s,dx,ds,target){
  for(const h of [.45,1.45,2.01]){
   const ray=new Raycaster(new Vector3(x,floor(x,-s,'C')+h,s),new Vector3(dx,0,ds),0,.5)
   const [hit]=ray.intersectObjects(meshes,false)
   assert(hit&&Math.abs(hit.distance-target)<.002,JSON.stringify({x,s,h,target,d:hit?.distance}))
  }
 }
 const len=Math.hypot(v-u,k-j)
 for(let i=1;i<10;i++){
  const s=u+(v-u)*i/10,x=j+(k-j)*i/10
  assert(!clear(x,-s,'C'))
  for(const sign of [-1,1]){
   const dx=sign*(v-u)/len,ds=-sign*(k-j)/len
   scan(x+.30*dx,s+.30*ds,-dx,-ds,.25)
   assert(zone(x+.08*dx,-s-.08*ds,'C').endsWith(sign<0?inner:outer))
  }
 }
 for(const s of oldGates){
  assert(!clear(8.33,-s,'C'))
  scan(8.03,s,1,0,.25)
 }
 console.log('54 diagonal rays and six old passage opening rays passed')
}

export function checkHardware(gates,system,group){
 // A narrower gate left the handle inside the 420 mm walking envelope.
 // Check the actual open joinery, including hardware, against each path axis.
 for(const [name] of gates){
  const leaf=system.leaves.find(d=>d.label===name)
  system.set(leaf,true)
  system.advance(1)
  system.sync(group)
  let clearance=Infinity
  for(const {ranges,p} of group.userData.doors)for(const r of ranges){
   if(r.leaf!==leaf)continue
   for(let i=r.start;i<r.end;i+=3)clearance=Math.min(clearance,(leaf.x-p[i])*leaf.ux)
  }
  assert(Number.isFinite(clearance)&&clearance>.21,name+' clearance '+clearance)
  console.log(name,'open panel and hardware clear the centre by',clearance)
 }
}
