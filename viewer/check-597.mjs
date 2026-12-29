// Does a visitor at each working end see the four order windows?
// Test both banks even where one of the two is nearly edge-on.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Box3,DoubleSide,Raycaster} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {assets,deckPieces} from './sections.js'
import {nav,q,clear,floor,views,shortcuts,ladder,escapeAt,walk,zone,guidance,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'
const read=file=>JSON.parse(readFileSync(file))
const {spaces,links}=read('docs/spaces/manifest.json')
const decks=read('dist/form/decks.json')
const Z=q.levels.ER,boxes=[],order=[]
const bounds=new Box3(new Vector3(-12,-22,25),new Vector3(12,-15,116))
const id=m=>m.userData.name||''
for(const f of assets){
 const b=readFileSync('dist/form/'+f+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!bounds.intersectsBox(new Box3().setFromObject(m)))return
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   if(id(m).includes('.Order96.'))order.push(m)
   else m.material.side=DoubleSide
   boxes.push(m)
 })
}
function cast(x,s,h,u,v,k){
 const p=new Vector3(x,Z+h,s),t=new Vector3(u,Z+k,v)
 const r=new Raycaster(p,t.clone().sub(p).normalize(),0,t.distanceTo(p)+.001)
 r.firstHitOnly=true
 return r.intersectObjects(boxes,false)[0]
}
const near=(a,b)=>assert(Math.abs(a-b)<.001,[a,b])
const triangles=order.reduce((n,m)=>n+(m.geometry.index||m.geometry.attributes.position).count/3,0)
assert(triangles>0&&triangles<=9416,triangles)
const gaps=new Map([['SteamRange76.iron',Infinity],['Smokebox92.port',Infinity]])
for(const a of order)for(const b of boxes){
 const key=id(b).split('.').slice(1).join('.')
 if(gaps.has(key)){
   const result=a.geometry.boundsTree.closestPointToGeometry(b.geometry,a.matrixWorld.clone().invert().multiply(b.matrixWorld),{},{},0,.06)
   if(result)gaps.set(key,Math.min(gaps.get(key),result.distance))
 }
 // The sloped shoe is bedded 0.5 mm into the smokebox shoulder.
 if(order.includes(b)||id(a).includes('.iron')&&id(b).includes('.Smokebox92.iron'))continue
 if(!new Box3().setFromObject(a).intersectsBox(new Box3().setFromObject(b)))continue
 assert(!a.geometry.boundsTree.intersectsGeometry(b.geometry,a.matrixWorld.clone().invert().multiply(b.matrixWorld)),[id(a),id(b)])
}
for(const gap of gaps.values())near(gap,.028)
let readings=0,positions=0,probes=0,steps=0
const eyes=[1.15,1.65]
function panes(x,s,c,face,sign,hand){
 assert(clear(x,-s,'ER'),[x,s])
 for(const eye of eyes)for(let i=0;i<4;i++){
   const u=c+hand*.052683,v=face-sign*.200367,z=(sign===1?3.477:3.611)-i*.080
   const hit=cast(x,s,eye,u,v,z)
   assert(hit&&id(hit.object).includes('.Order96.chalk'),[x,s,i,hit&&id(hit.object)])
   near(hit.point.distanceTo(new Vector3(u,Z+z,v)),0)
   const normal=hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
   assert(normal.z*sign<-.86&&normal.x*hand>.41,[x,s,i,normal.toArray()])
   readings++
 }
}
for(const [n,,,mid,L,xs] of nav.boilerBanks)for(const sign of n===1?[1]:[1,-1]){
 const c=xs[Math.floor(xs.length/2)],face=mid-sign*L/2,aisle=face-sign*(n===6?.75:1)
 const region=mid<65?'bridge':'amidships'
 for(const h of eyes){
   assert(deckPieces(decks,region,Z+h,undefined,aisle).some(file=>{
     const [,,a,b]=decks[region][file]
     return file.includes('fit-fire')&&face>=a&&face<=b
   }))
 }
 for(const axis of xs){
   // Stay in front of the outer furnace, inside the conservative walk limits.
   const x=Math.min(9.8,Math.max(-9.8,axis))
   panes(x,aisle,c,face,sign,x<c?-1:1)
   positions++
 }
 panes(c,aisle,c,face,sign,-1)
}
assert.equal(positions,53)
const start=k=>views[shortcuts.indexOf(k)]
const [,x,y,yaw,pitch,level]=start('ORDER597')
assert.equal(level,'ER')
assert.match(guidance({x,y,level}),/Engine orders/)
const stop=cast(x,-y,1.65,x+3*Math.sin(yaw)*Math.cos(pitch),-y-3*Math.cos(yaw)*Math.cos(pitch),1.65+3*Math.sin(pitch))
assert(stop&&id(stop.object).includes('.Order96.chalk'))
assert(Math.abs(stop.point.y-Z-3.611)<.02)
const [,u,v]=start('COAL593')
panes(u,-v,0,68.218,-1,1)
assert.equal(readings,520)
const system=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const door=system.leaves.find(d=>d.gate593==='X1870')
assert(door)
const after=evidence(zone(u,v,'ER'),door)
assert(after.items.some(([k,t])=>k==='Opening'&&t.includes('firing level')))
assert(after.links.some(([url])=>url.includes('Cavell')))
const room=spaces.find(o=>o.id==='Orlop012')
assert.deepEqual(room.access,['X270','X271','X272'])
for(const l of room.access){
 const link=links.find(o=>o.id===l)
 assert.equal(link.kind,'proposed')
 near(link.points[0][1],57.4092)
}
assert(room.aftBox[0]<71.81&&71.81<room.aftBox[1]&&room.aftBox[2]<u&&u<room.aftBox[3])
// Solid model overhead, no new Orlop deck or landing at the slide.
for(const dx of [-.4,0,.4])for(const s of [69.5628,70.33,71.36,71.81]){
 const hit=cast(u+dx,s,.1,u+dx,s,6)
 near(hit.point.y,-15.72)
 assert(!clear(u+dx,-s,'Bunker'))
 assert(!ladder({x:u+dx,y:-s,level:'ER'}))
}
for(const [n,x,s,t] of nav.ladders51){
 const link=links.find(o=>o.id==='X'+(1515+(6-n)*2+Number(x>0)))
 const wing=spaces.find(o=>o.id===link.spaces[1])
 const i=wing.strip.findIndex(r=>r[0]>=t)
 const [a,,,z]=wing.strip[i-1],[b,,,w]=wing.strip[i]
 const height=floor(x,-t,'Bunker'),gap=z+(t-a)*(w-z)/(b-a)-height
 near(height,-15.62)
 assert(gap>.26&&gap<1.25)
 const label=zone(x,-t,'Bunker'),source=evidence(label)
 assert(label.includes('grating below G Deck')&&source.summary==='Access estimated')
 assert(source.items.some(([k,text])=>k==='Access'&&text.includes(gap.toFixed(2)+' m')))
 assert(source.items.some(([k])=>k==='Ladder transit'))
}
const [,foot,s,t]=nav.ladders51.find(([n,x])=>n===4&&x>0)
const start4={x:foot,y:-s,level:'ER'},top=ladder(start4)
assert.deepEqual(top,{x:foot,y:-t,level:'Bunker'})
assert.deepEqual(ladder(top),start4)
const cut=escapeAt({...top,y:-s-1.94})
assert.equal(cut.row.id,'WORK4')
assert(cut.to.level==='E'&&cut.to.x<0)
assert(clear(cut.to.x,cut.to.y,'E'))
const route=[[u,-v],[x,-y],[2.794,-y],[2.794,s],[foot,s]]
useDoorCollision(system.blocks)
try{
 for(const hz of [20,30,60])for(const speed of [1,3,6])for(const path of [route,route.slice().reverse()]){
   const p={x:path[0][0],y:-path[0][1],level:'ER'}
   for(const [X,S] of path.slice(1)){
     const dx=X-p.x,dy=-S-p.y,seconds=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(seconds*hz)
     for(let i=0;i<count;i++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),seconds/count,speed))
       assert(clear(p.x,p.y,p.level))
       steps++
       if(speed===1&&hz===30)for(const a of [-.21,0,.21])for(const b of [-.21,0,.21]){
         const U=p.x+a,V=-p.y+b
         near(cast(U,V,.04,U,V,-.04)?.point.y,Z)
         assert(!cast(U,V,.04,U,V,1.82),[U,V])
         probes++
       }
     }
     near(p.x,X);near(-p.y,S)
   }
 }
}finally{useDoorCollision(null)}
console.log({triangles,positions,readings,steps,probes,gaps})
const graph=read('docs/spaces/paths37.json')
const root=graph.findIndex(([X,S,K])=>X===0&&S===-113&&K==='U')
assert(root>=0)
const joined=new Set([root])
for(const i of joined)for(const j of graph[i].slice(4))joined.add(j)
for(const [X,Y] of [[x,y],[u,v],[foot,-s]])assert([...joined].some(i=>graph[i][2]==='ER'&&Math.hypot(graph[i][0]/10-X,graph[i][1]/10+Y)<.08))
