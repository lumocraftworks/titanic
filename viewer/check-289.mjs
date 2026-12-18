// Study 289. Trace the forward A Deck routes one occupied branch at a time.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {nav,p,houseRoom,zone,guidance,walk,clear,useDoorCollision,floor,views,shortcuts,travelSpeed} from './walk.js'
import {doorSystem} from './doors.js'
const {rooms,walks,service,banks,lights}=nav.house289
assert.equal(rooms.length,34)
assert.deepEqual(rooms.map(([name])=>+name.slice(2)).sort((a,b)=>a-b),
 Array.from({length:35},(_,i)=>i+1).filter(n=>n!==13))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const doors=sys.leaves.filter(d=>d.study===289)
assert.equal(doors.length,40)
const near=(a,b,e=.0001)=>assert(Math.abs(a-b)<e,[a,b])
const fits=([x,s],[name,a,b,l,r])=>s>a&&s<b&&x>l&&x<r
for(const r of rooms){
 const path=walks.find(([n])=>n===r[0])[1]
 assert(fits(path.at(-1),r),r[0])
 assert.equal(doors.filter(d=>d.label===r[0]).length,1)
}
for(const [i,a] of rooms.entries())for(const b of rooms.slice(i+1))
 assert(a[1]>=b[2]||b[1]>=a[2]||a[3]>=b[4]||b[3]>=a[4],[a[0],b[0]])
for(const d of doors)for(const off of [-.4,-.155,0,.155,.4])
 assert(clear(d.x+d.us*off,-d.s+d.ux*off,'A'),[d.label,off])
// The independent Love and combined court fits are compared in check-286.
const frames=[77,74,70,69,66,62,61,58,54,53,49,48,44,43,40]
for(const [i,n] of frames.entries()){
 const expected=({0:22.10,10:47.6666,11:48.681,14:55.92})[i]??92.06-(n-.5)*.9144
 near(banks[i],expected)
}
const registration=readFileSync('docs/spaces/rooms286.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
for(const r of rooms){
 const [name,a,b,l,u]=r
 const match=registration.find(row=>row[0]===name)
 assert.equal(match[2],l+u<0?'port':'starboard')
 assert.equal(+match[4],['A-3','A-4','A-34','A-35'].includes(name)?3:1)
 const slots=shortcuts.map((id,i)=>id===name?i:-1).filter(i=>i>=0)
 assert.equal(slots.length,1,name)
 const [label,x,y,,,level]=views[slots[0]]
 assert(label.includes(name)&&level==='A'&&fits([x,-y],r)&&clear(x,y,level),name)
 assert.equal(houseRoom(x,-y)[0],name)
 assert(zone(x,y,level).includes(name))
}
for(const sign of [-1,1]){
 assert(guidance({level:'A',x:sign*4.12,y:-60.92}).includes('cabin alley'))
}
for(const [name,a,b,l,r] of rooms.filter(r=>r[1]===22.1)){
 const [,x,y,yaw]=views[shortcuts.indexOf(name)]
 const axis=Math.abs(x+Math.tan(yaw)*(-y-a))
 near(axis,Math.abs(x)<3.05?1.905:6.785)
}
for(const id of ['HOUSE289','ACROSS289','ALLEY289']){
 assert.equal(shortcuts.filter(k=>k===id).length,1)
 const [,x,y,,,level]=views[shortcuts.indexOf(id)]
 assert(level==='A'&&clear(x,y,level),id)
}
const runs=new Set()
let trips=0
function follow(name,pts,speed){
 const [x,s]=pts[0],p={x,y:-s,level:'A'}
 assert(clear(x,-s,'A'),[name,x,s])
 for(const [u,v] of pts.slice(1)){
   const dx=u-p.x,ds=v+p.y,t=Math.hypot(dx,ds)/travelSpeed(speed),steps=Math.ceil(t*30)
   for(let i=0;i<steps;i++)walk(p,1,0,Math.atan2(dx,-ds),t/steps,speed)
   assert(p.level==='A'&&Math.hypot(p.x-u,-p.y-v)<.002,[name,speed,u,v,p.x,-p.y,p.level])
 }
 trips++
}
function verify(name,path,open){
 for(const d of open){sys.set(d,true);runs.add(d)}
 sys.advance(1)
 for(const speed of [1,3,6])for(const pts of [path,[...path].reverse()])follow(name,pts,speed)
 for(const d of open)sys.set(d,false)
 sys.advance(1)
}
useDoorCollision(sys.blocks)
try{
 for(const d of doors){
   assert(!clear(d.x,-d.s,'A'),d.label)
   for(const k of [-1,1]){
     const x=d.x-k*.39*d.us,s=d.s+k*.39*d.ux
     const target=sys.target({x,y:d.z+1.4,z:s},{x:k*d.us,z:-k*d.ux},'A')
     assert.equal(target?.label,d.label)
   }
 }
 // Begin on the port or starboard return level with the stair, pass the
 // lift gates, turn forward into one branch and return along the same path.
 for(const [name,branch] of walks){
   const [x,s]=branch[0]
   const side=Math.sign(x)
   const gate=doors.find(d=>d.label.startsWith('A Deck baize')&&d.x*side>0)
   const open=doors.filter(d=>d.label===name||d===gate&&s<gate.s)
   verify(name,[[side*4.12,60.92],[x,60.92],...branch],open)
 }
 for(const s of [26.71,48.1738]){
   const gates=doors.filter(d=>d.label.startsWith('A Deck baize'))
   verify('Through both alleys at '+s,[[-3.75,60.92],[-3.75,s],[3.75,s],[3.75,60.92]],gates)
 }
 assert.equal(runs.size,doors.length)
}finally{useDoorCollision(null)}
console.log(rooms.length,'bedrooms,',doors.length,'doors,',trips,'journeys at 1× 3× 6×')
// Export tests. Check actual apertures and moving leaves with trim loaded.
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DoubleSide,Group,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const group=new Group(),layers=[],scope=new Box3(new Vector3(-9.8,1,21.4),new Vector3(9.8,5.6,56))
function capture(o){
 if(!o.isMesh)return
 const name=o.userData.name??o.name
 if(name.includes('HouseLeaf'))sys.bind(group,name,o.geometry,o.material)
 if(!scope.intersectsBox(new Box3().setFromObject(o)))return
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
 layers.push(o)
}
for(const zone of ['shell','bridge','fine-bridge']){
 const buf=readFileSync('dist/form/'+zone+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(capture)
}
function hit(x,s,y,dx,ds,reach){
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(dx,0,ds),0,reach)
 ray.firstHitOnly=true
 return ray.intersectObjects(layers,false).map(t=>t.object.userData.name)
}
let rays=0
for(const hand of [-1,1]){
 const check=(x,s,width,sill,rise,front)=>{
   const mesh=front?'shell.A.Front.pane':'shell.Cabin.pane'
   const y=floor(x,-s,'A')
   for(const u of [-.22,-.11,.11,.22])for(const h of [.10,.28,.55,.88])for(const side of [-1,1]){
     const dx=front?0:side*hand,ds=front?-side:0
     const hits=hit(x-.17*dx+(front?u:0),s-.17*ds+(front?0:u),y+sill+h,dx,ds,.34)
     assert.deepEqual(hits,[mesh],[x,s,u,h,side,hits])
     rays++
   }
   // Sample jambs and sills. Test the full 84 mm wall outside the opening.
   for(const [u,h,expected] of [[width/2-.01,.5,mesh.replace('.pane','.deck')],[.12,-.12,'shell.chalk'],[.12,rise+.13,'shell.chalk']]){
     const dx=front?0:hand,ds=front?-1:0
     const hits=hit(x-.17*dx+(front?u:0),s-.17*ds+(front?0:u),y+sill+h,dx,ds,.34)
     assert(hits.includes(expected),[x,s,u,h,hits,expected])
   }
   for(const u of [-.20,0,.20])assert(!clear(x+(front?u:0),-s-(front?0:u),'A'))
 }
 for(const x of [1.13,2.68,3.56,5.99,7.58])check(hand*x,22.1,.63,1.21,1.036,true)
 for(const s of lights)check(hand*9.53,s,.64,1.005,.993,false)
}
assert.equal(rays,1472)
// The stair-enclosure screen must cross behind the stool, without
// leaving a gap through to the promenade at its inboard end.
near(lights[0],27.1376)
for(const hand of [-1,1])for(const h of [.55,1.22,1.90]){
 for(const [x,s,dx,ds,reach] of [[9.63,27.49,0,1,.09],[9.79,27.28,0,1,.12],[9.70,27.51,1,0,.07]]){
   const hits=hit(hand*x,s,floor(hand*x,-s,'A')+h,hand*dx,ds,reach)
   assert(hits.includes('shell.chalk'),['stair return',hand*x,s,h,hits])
 }
 assert(!clear(hand*9.63,-27.6,'A'))
 assert(!clear(hand*9.79,-27.51,'A'))
}
// Sightline from inside to the exterior plane. The 1.21 m front sill
// is above the seated eye, so aim upward instead of testing a level ray.
let eyeRays=0
for(const hand of [-1,1])for(const front of [false,true]){
 const mesh=front?'shell.A.Front.pane':'shell.Cabin.pane'
 for(const t of front?[1.13,2.68,3.56,5.99,7.58]:lights){
   const x=front?hand*(t-.14):hand*9.02,s=front?22.78:t+.12
   assert(clear(x,-s,'A'),['eye',x,s])
   for(const h of [p.seated,p.standing]){
     const eye=new Vector3(x,floor(x,-s,'A')+h,s)
     const tx=front?x:hand*9.55,ts=front?22.08:s
     const dir=new Vector3(tx,floor(tx,-ts,'A')+(front?1.52:1.30),ts).sub(eye)
     const ray=new Raycaster(eye,dir.clone().normalize(),0,dir.length()+.045)
     ray.firstHitOnly=true
     assert.deepEqual(ray.intersectObjects(layers,false).map(hit=>hit.object.userData.name),[mesh],[x,s,h])
     eyeRays++
   }
 }
}
assert.equal(eyeRays,92)
console.log(eyeRays,'seated and standing rays to the outer pane')
let vertices=0
for(const d of doors){
 const matches=group.userData.doors.flatMap(({ranges,p})=>ranges.filter(r=>r.leaf===d).map(r=>[r,p]))
 assert(matches.length>=4,d.label)
 const walls=nav.obstacles.filter(([k,a,b,l,r])=>k==='A'&&a<d.s+1.3&&b>d.s-1.3&&l<d.x+1.3&&r>d.x-1.3)
 sys.set(d,true)
 for(let frame=0;frame<=30;frame++){
   sys.advance(frame?1/90:0)
   sys.sync(group)
   for(const [{start,end},p] of matches)for(let j=start;j<end;j+=3){
     const x=p[j],s=p[j+2]
     if(frame===30)assert(Math.abs((x-d.x)*d.ux+(s-d.s)*d.us)>.21,[d.label,'clear centre',x,s])
     for(const [,a,b,l,r] of walls)assert(x<=l+.001||x>=r-.001||s<=a+.001||s>=b-.001,[d.label,frame,x,s,l,r,a,b])
     vertices++
   }
 }
 sys.set(d,false)
 sys.advance(1)
}
console.log(rays,'window probes,',vertices,'panel and fitting vertices across all swings')

// Registered IDs refer to one physical opening, even in a multi-room envelope.
const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const gate=id=>atlas.links.find(g=>g.id===id)
assert.equal(gate('X1031').kind,'review')
for(const name of ['X782','X783'])assert.equal(gate(name).kind,'open edge')
for(const name of ['X1227','X1228']){
 const g=gate(name)
 assert(g.spaces.includes('A033')&&g.kind==='door')
 near(g.points[0][1],49.86)
}
for(const d of doors){
 const match=atlas.links.filter(g=>g.kind==='door'&&g.name===d.label&&g.points[0][0]==='A')
 assert.equal(match.length,1,d.label)
 const [g]=match
 near(g.points[0][1],d.s)
 near(g.points[0][2],d.x)
 near(g.width,d.w)
 const context=registration.find(([room])=>room===d.label)?.[1]
 if(context)assert(g.spaces.includes(context),[context,d.label])
}
const ledger=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').map(r=>r.split(','))
const slots=[2050,359,366,386,405,419,432,439,454,470,488,497,506,519,2052,2054,2056,2058]
for(const [i,s] of lights.entries())for(const j of [0,1]){
 const r=ledger[slots[i]+j]
 near(+r[2],s,.0006)
 assert.equal(r[1],j?'starboard':'port')
 assert.equal(r[8],'shell.Cabin.pane')
 assert.equal(r[9],'through')
}
for(let id=298;id<=307;id++)assert.equal(ledger[id][8],'shell.A.Front.pane')
for(const id of [536,537])assert.equal(ledger[id][9],'retired')
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json'))
const start=graph.findIndex(([x,s,k])=>x===0&&s===619&&k==='e')
assert(start>=0)
const reached=new Set([start]),seen=new Set()
for(const i of reached){
 const [x,s,k,,...neighbours]=graph[i]
 for(const j of neighbours)reached.add(j)
 if(k!=='A')continue
 for(const [name,a,b,l,r] of rooms)if(x/10>l+.21&&x/10<r-.21&&s/10>a+.21&&s/10<b-.21)seen.add(name)
}
assert.equal(seen.size,34,rooms.filter(([n])=>!seen.has(n)).map(r=>r[0]).join('/'))
console.log('34 fitted rooms joined to E Deck using surveyed edges')
