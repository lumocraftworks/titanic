import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,views,shortcuts,serviceCode,q,clear,floor,zone,useDoorCollision} from './walk.js'
import {route423} from './route410.js'
import {checkLink} from './connection-check.mjs'
import {cDeckPaths} from './cdeck44.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const {system,group}=await checkLink(423,'X1762',['C243','C244'],['C-75','C-77'],11.21,113.93,route423,1)
assert.deepEqual(views[shortcuts.indexOf('CLINK423')].slice(1,3),[11.21,-113.05])
assert.deepEqual(nav.fit28.filter(([n,t])=>n==='C-75'&&t==='Bed').map(r=>r[4]),[1.97,1.97])
// A working gate must have a real hole in the lining. Probe the WC
// recess through the former front and check for the return at the split.
const f=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
scene.updateMatrixWorld(true)
const walls=scene.children.filter(m=>m.userData.name==='shell.chalk')
for(const m of walls){
 m.material.side=DoubleSide
 m.geometry.boundsTree=new MeshBVH(m.geometry)
 m.raycast=acceleratedRaycast
}
function scan(x,s,dx,ds,len,isWall){
 for(const h of [.45,1.45,2.01]){
  const ray=new Raycaster(new Vector3(x,floor(x,-s,'C')+h,s),new Vector3(dx,0,ds),0,len)
  const [hit]=ray.intersectObjects(walls,false)
  assert(isWall?hit&&Math.abs(hit.distance-.25)<.002:!hit,JSON.stringify({x,s,h,isWall,d:hit?.distance}))
 }
}
scan(11.21,113.33,0,1,1.2,false)
const paths=cDeckPaths(nav,q)
for(const leaf of system.leaves)if(leaf.kind==='room')system.set(leaf,true)
system.advance(1)
system.sync(group)
useDoorCollision(system.blocks)
let walks=0,positions=0,min=Infinity
for(const [n,hall,xid,split,wlight,blight] of [
 [64,179,525,74.23,73.80,74.75],[68,186,527,83.54,82.95,83.85],
 [80,193,529,109.08,108.45,109.40],[57,217,574,74.23,73.85,74.75],
 [61,224,576,83.54,82.95,83.90],[67,232,578,96.94,97.50,96.60],
 [73,240,580,109.08,108.50,109.40]
]){
 const hand=n%2?1:-1,lobby=atlas.spaces.find(d=>d.id==='C'+hall)
 assert.deepEqual(lobby.returnBox,nav.bathSteps423[lobby.name])
 const [fore,aft]=lobby.returnBox
 scan(hand*11.55,fore+.30,0,-1,.5,true)
 scan(hand*11.55,aft-.30,0,1,.5,true)
 assert.equal(lobby.strip[2][0],split)
 for(const side of [-1,1])scan(hand*11.55,split+.30*side,0,-side,.5,true)
 assert(zone(hand*11.55,-wlight,'C').endsWith(lobby.name))
 for(const i of [0,1]){
  const label=(hand>0?'Starboard ':'Port ')+(i?'bath ':'WC ')+n,id='C'+(hall+1+i)
  const gate=atlas.links.find(g=>g.id==='X'+(xid+i)),room=atlas.spaces.find(o=>o.id===id)
  assert.equal(room.name,label)
  assert.deepEqual(gate.spaces,[lobby.id,id])
  const [,s,x,w]=nav.roomDoors.find(d=>d[4]===label)
  assert.deepEqual(gate.points,[['C',s,x]])
  assert.equal(gate.width,.66)
  assert.equal(w,.66)
  scan(10.81*hand,s,hand,0,Math.abs(x)-10.81+.37,false)
  assert.equal(x,hand*(i?11.18:11.92))
  assert.equal(nav.cabinLights.find(o=>o.s===(i?blight:wlight)&&o.hand===hand)?.room,label)
  const [,X,S]=nav.serviceStarts.find(d=>d[0]===label)
  assert(zone(X,-S,'C').endsWith(label))
  const [,,u,v,L,D]=nav.fit28.find(([n,k])=>n===label&&k===(i?'Bath':'WC'))
  if(i){
   assert.deepEqual([L,D],[1.54,.69])
   const [,,,yaw,pitch]=views[shortcuts.indexOf(serviceCode(label))]
   assert(Math.abs(yaw-Math.atan2(u-X,S-v))<1e-5&&pitch<0,label)
  }
  const path=paths.find(p=>p.at(-1)[0]===X&&p.at(-1)[1]===S)
  assert(path,label)
  for(const line of [path,path.toReversed()])for(const speed of [1,3,6]){
   const [[x,s,level],...steps]=line,pos={x,y:-s,level}
   for(let j=0;steps.length&&j<10000;j++)
    assert(!stepRoute(pos,steps,j%2?.016:.08,speed).blocked,JSON.stringify({label,pos,next:steps[0],speed}))
   assert(!steps.length)
   walks++
  }
  const leaf=system.leaves.find(d=>d.label===label&&d.kind==='room')
  assert.equal(leaf.turn,i?hand:-hand)
  let clearance=Infinity
  for(const {ranges,p} of group.userData.doors)for(const r of ranges)if(r.leaf===leaf)
   for(let j=r.start;j<r.end;j+=3)clearance=Math.min(clearance,(leaf.s-p[j+2])*leaf.us)
  assert(Number.isFinite(clearance)&&clearance>.21,label+' open handle clearance '+clearance)
  min=Math.min(min,clearance)
  for(const [U,V] of [[x-(i?.55:.85)*hand,s],[x+(i?.45:.55)*hand,s+(i?.45:0)]]){
   const eye={x:U,y:floor(U,-V,'C')+1.6,z:V},len=Math.hypot(x-U,s-V)
   for(const open of [false,true]){
    assert.equal(system.target(eye,{x:(x-U)/len,z:(s-V)/len},'C'),leaf,label)
    assert(system.set(leaf,open,eye))
    for(let j=0;j<48;j++){
     system.advance(1/120,eye)
     assert(clear(U,-V,'C'),label)
    }
    assert.equal(clear(x,-s,'C'),open)
   }
   positions++
  }
 }
}
useDoorCollision(null)
console.log(walks,'bath and WC walks,',positions,'operating positions, 14 light owners, least handle clearance',min)
