import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {walk323,passage323} from './walk323.js'
import {load323,groups} from './load323.js'
import {DoubleSide,Raycaster,Vector3,Matrix4,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {floor,nav} from './walk.js'
import validator from 'gltf-validator'
const path='output/c-deck-323/'
const site=process.argv.includes('--publish')?'dist/pages/research/c-deck-323/':path+'site/'
import {cabins350} from './compare350.js'
const data=JSON.parse(readFileSync(site+'trial.json'))
assert.deepEqual(new Set(data.starts.map(([n])=>n)),cabins350)
assert.deepEqual(data,JSON.parse(readFileSync(path+'trial.json')))
assert.equal(Object.keys(data.doors).length,157)
assert.equal(data.fixtures.length,525)
const {doors,clear,room,advance,set}=walk323(data)
let walks=0
for(const id of Object.keys(data.links)){
 const [s,x,axis]=passage323(id,data)
 const d=doors[id]
 assert.equal(clear(x,s),!d,id)
 if(d)set(d,1)
 for(const sign of [-1,1])for(const speed of [1,3,6]){
   const dx=axis==='x'?sign*.4:0,ds=axis==='s'?sign*.4:0
   const p={x:x-dx,s:s-ds}
   assert(clear(p.x,p.s),id)
   const n=Math.ceil(.8/(speed*1.4*.08))
   for(let j=0;j<n;j++)advance(p,2*dx/n,2*ds/n)
   assert(Math.hypot(p.x-x-dx,p.s-s-ds)<.001,id)
   walks++
 }
 if(d)set(d,0)
}
assert.equal(walks,1116)
for(const d of Object.values(doors))set(d,1)
const starts=[[-5.8,51],[5.8,51],[-7.68,65.55],[7.68,65.55]]
// From a single crossing, test access to each berth with the leaves open.
// Keep the same flooded positions for physically reachable eye probes.
const inventory={},sides=[]
for(const t of data.fixtures)(inventory[t[0]]??=[]).push([t,100])
const grid=.05
const seen=new Set(),todo=[[0,20.8]],rooms=new Set()
while(todo.length){
 const [x,s]=todo.pop()
 const key=Math.round(s/grid)*1000+Math.round(x/grid)
 if(seen.has(key))continue
 seen.add(key)
 if(!clear(x,s))continue
 const n=room(x,s)
 if(n)rooms.add(n)
 if(Math.abs(x)>6.4)sides.push([x,s,n])
 for(const item of inventory[n]??[]){
   const [,,u,v,w,d]=item[0]
   item[1]=Math.min(item[1],Math.hypot(Math.max(0,Math.abs(x-u)-w/2),Math.max(0,Math.abs(s-v)-d/2)))
 }
 todo.push([x+grid,s],[x-grid,s],[x,s+grid],[x,s-grid])
}
const fits=Object.values(inventory).flat()
const beds=fits.filter(([[,k]])=>k==='Bed')
assert.equal(beds.length,138)
assert(beds.every(([,distance])=>distance<=.35))
assert.equal(fits.length,525)
assert(fits.every(([,distance])=>distance<=.75))
console.log('All 138 lower beds within 350 mm and 525 fittings within 750 mm of a reached location')
assert.equal(rooms.size,176)
assert.deepEqual(Object.keys(data.cells).filter(r=>!rooms.has(r)).sort(),data.fronts.map(r=>r[0]).sort())
for(const [x,s] of starts)assert(clear(x,s)&&room(x,s))
for(const group of groups){
 const raw=readFileSync(path+group+'.glb')
 const report=await validator.validateBytes(new Uint8Array(raw))
 assert.equal(report.issues.numErrors+report.issues.numWarnings,0)
}
const scene=await load323(name=>readFileSync(site+name))
// Check the decoded, transformed study after simplification, including
// the midpoints of every camber chord. Keep the ceiling offset too.
for(const [surface,offset] of [['floor',0],['ceiling',2.512]]){
 const mesh=scene.getObjectByName('Study323_'+surface)
 const {index,attributes:{position}}=mesh.geometry
 const vertex=j=>new Vector3().fromBufferAttribute(position,index?index.getX(j):j).applyMatrix4(mesh.matrixWorld)
 let worst=0
 const count=index?.count??position.count
 assert(count>0)
 for(let i=0;i<count;i+=3)for(let j=0;j<3;j++){
    const a=vertex(i+j),b=vertex(i+(j+1)%3)
    for(const {x,y,z} of [a,a.clone().lerp(b,.5)]){
       worst=Math.max(worst,Math.abs(y-offset-floor(x,-z,'C')))
    }
 }
 console.log(surface,count/3,'triangles, greatest sampled departure',(worst*1e3).toFixed(4),'mm')
 assert(worst<.0001,surface)
}
const all=[]
scene.traverse(m=>{
 if(!m.isMesh)return
 m.material.side=DoubleSide
 m.geometry.boundsTree=new MeshBVH(m.geometry)
 m.raycast=acceleratedRaycast
 all.push(m)
})
const ray=(x,y,s,a,b,c,d)=>{
 const cast=new Raycaster(new Vector3(x,y,s),new Vector3(a,b,c),0,d)
 cast.firstHitOnly=true
 return cast.intersectObjects(all,false).find(hit=>hit.object.visible)
}
function pose(d){
 const m=scene.getObjectByName(d.id)
 m.position.set(d.pose.x,d.z,d.pose.s)
 m.rotation.set(0,d.pose.angle,0)
 m.updateMatrixWorld(true)
}
for(const d of Object.values(doors)){
 const {x,s,z,axis}=d
 const ds=axis==='s'?1:0,dx=1-ds
 const r=ray(x-dx*.32,z+1.45,s-ds*.32,dx,0,ds,.64)
 assert.equal(r?.object.parent.name,d.id)
}
for(const d of Object.values(doors))pose(d)
// Both widths change on both sides. Check the four visible joints in
// the decoded model, including the end cap of the forward lining.
import {steps359,stepsViews359} from './lining359.mjs'
const sideMesh=scene.getObjectByName('Study323_lining')
let returns=0
for(const [s,a,b] of steps359)for(const hand of [-1,1]){
 const [l,r]=[hand*(a+.01),hand*(b-.05)].sort((u,v)=>u-v)
 assert(data.walls.some(([v,x,t,y])=>v===s-.06&&x===l&&t===s&&y===r))
 const box=new Box3(new Vector3(l,-10,s-.06),new Vector3(r,2,s))
 for(const m of all.filter(t=>t.name.startsWith('Fitted323_'))){
   assert(!m.geometry.boundsTree.intersectsBox(box,m.matrixWorld.clone().invert()),m.name+' crosses return')
 }
 for(let i=0;i<40;i++)for(const h of [.25,1.15,1.65]){
   const x=hand*(a-.05+(b-a)*(i+.5)/40)
   const hit=ray(x,floor(x,-s,'C')+h,s+.02,0,0,-1,.05)
   assert(hit?.object===sideMesh&&Math.abs(hit.point.z-s)<.001,'Open lining at '+x+', '+s)
   returns++
 }
}
for(const {name,x,s,yaw,end} of stepsViews359){
 assert(sides.some(([u,v,n])=>n===name&&Math.hypot(u-x,v-s)<.001),name+' viewpoint unreachable')
 for(const h of [1.15,1.65]){
   const hit=ray(x,floor(x,-s,'C')+h,s,Math.sin(yaw),0,-Math.cos(yaw),3)
   assert(hit?.object===sideMesh&&Math.abs(hit.point.z-end)<.001,name+' return hidden at '+h)
 }
}
// Keep the trim at the starboard 60.10 light behind the step.
const p359=nav.cabinLights.find(p=>p.hand===1&&p.s===60.1)
for(const x of [13.40,13.45,13.49]){
 const hit=ray(x,p359.z-p359.h-.032,59.76,0,0,1,.1)
 assert(hit?.object===sideMesh&&Math.abs(hit.point.z-59.80)<.001)
}
console.log(returns,'lining rays, four reachable views at both heights and three sill probes')
// Walk continuously between the two screen openings, staff crossway,
// lift gates, stair foot, Enquiry office and both suite approaches.
// Check support and headroom against the decoded meshes every 100 mm.
let stations=0
function traverse(points){
 const [[x,s]]=points,p={x,s}
 assert(clear(x,s))
 for(const [u,v] of points.slice(1)){
    const n=Math.ceil(Math.hypot(u-p.x,v-p.s)/.1),dx=(u-p.x)/n,ds=(v-p.s)/n
    for(let j=1;j<=n;j++){
      advance(p,dx,ds)
      const {x,s}=p,y=floor(x,-s,'C')
      const lo=ray(x,y+.06,s,0,-1,0,.12),hi=ray(x,y+.06,s,0,1,0,3)
      assert(Math.hypot(x-u+dx*(n-j),s-v+ds*(n-j))<.001,'Blocked '+x+' '+s)
      assert(lo?.object.name==='Study323_floor'&&Math.abs(lo.distance-.06)<.003,'Support '+x+' '+s)
      assert(hi?.distance>1.92,'Headroom '+x+' '+s)
      stations++
    }
 }
}
for(const sign of [-1,1]){
 const points=[[sign*5.8,50.0476],[sign*5.8,52],[0,52],[0,52.69],
      [sign*4,52.69],[sign*4,63.2],[sign*.88,63.2],[sign*7.68,63.2],[sign*7.68,71]]
 traverse(points)
 traverse(points.reverse())
}
traverse([[-5.8,50.0476],[5.8,50.0476]])
traverse([[7.68,63.4],[8.86,63.4]])
// Walk between the adjacent passages through C-35, the shared bath
// and C-39. The opening alongside the foot of the bed is deliberately
// narrow, with the same body radius as the rest of the trial.
const tandem=[[7.915,50.04],[7.915,56.509],[10.79,56.509],[10.79,57.36],[7.4,57.36]]
traverse(tandem)
traverse(tandem.reverse())
// Walk both suites from the sitting-room alley around the round table
// to the bedroom, sanitary lobby, second bedroom and back to the alley.
const suiteCircuit=[[7.68,68.4272],[9.475,68.4272],[9.475,68.697],[10.54,68.697],
 [10.54,69.26],[10.965,69.26],[10.965,71.27],[10.38,71.27],[10.38,76.74],[7.68,76.74]]
const serviceTurn=[[10.38,73.887],[12.225,73.887],[11.38,73.887],[11.38,75.12]]
// Follow the open wash crossing and its offset approach to all four
// cubicles. Exercise the revised starboard return in both directions.
for(const path of [
 [[-5.8,24.4444],[5.8,24.4444]],
 [[-.6,24.4444],[-.6,27.91],[1.85,27.91],[-1.305,27.91],[-1.305,29.3]],
 [[4,57.3628],[11,57.3628]]
]){
 traverse(path)
 traverse(path.reverse())
}
for(const id of ['T10','X470','T11','T12','T13','T14','T15']){
 const [s,x]=passage323(id,data)
 const path=[[x,s<25?24.4444:27.91],[x,s+.592]]
 traverse(path)
 traverse(path.reverse())
}
for(const sign of [-1,1])for(const list of [suiteCircuit,serviceTurn]){
 const points=list.map(([x,s])=>[sign*x,s])
 traverse(points)
 traverse(points.reverse())
}
// Continue down both inner alleys, crossing into each adjoining pair
// of outside bedrooms through the opening between their settees.
for(const sign of [-1,1]){
 const route=[[7.68,71],[7.68,81.852],[10.028,81.852],[10.028,76.74],[7.68,76.74]]
 const points=route.map(([x,s])=>[sign*x,s])
 traverse(points)
 traverse(points.reverse())
}
// Walk the complete cross passage and all five WC approaches. Return
// through the outer bedrooms on each hand without crossing a partition.
const crossRoutes=[
 [[7.68,85.05],[7.68,82.185],[5.8,82.185],[5.8,83.31]],
 [[-7.68,85.05],[7.68,85.05]],
 [[-3.515,85.05],[-3.515,82.325],[-2.498,82.325]],
 [[-5.79,85.05],[-5.79,83.714]],
 [[-2.355,85.05],[-2.355,83.887]],
 [[1.11,85.05],[1.11,83.34]]
]
for(const id of ['T19','X1462','X1463','X1464','X1465']){
 const [s,x]=passage323(id,data)
 crossRoutes.push([[1.11,83.34],[x,83.34],[x,s-.69]])
}
for(const sign of [-1,1]){
 const suite=[[7.68,81.852],[10.315,81.852],[10.315,85.686],[7.68,85.686],[7.68,81.852]]
 const bathing=[[10.38,83.015],[12.25,83.015],[11.38,83.015],[11.38,84.098],[12.15,84.098]]
 for(const points of [suite,bathing])crossRoutes.push(points.map(([x,s])=>[sign*x,s]))
}
for(const route of crossRoutes){
 traverse(route)
 traverse(route.reverse())
}
for(const sign of [-1,1]){
 const route=[[7.68,85.05],[7.68,87.915],[5.76,87.915],[5.76,86.755]]
 const points=route.map(([x,s])=>[sign*x,s])
 traverse(points)
 traverse(points.reverse())
}
for(const id of ['X620','T22','X635']){
 const [s,x]=passage323(id,data)
 const points=[[x,85.05],[x,s+1.14]]
 traverse(points)
 traverse(points.reverse())
}
// The proposed starts are valid at every sampled leaf pose. The
// single-source flood proves access with the doors fully open.
assert.equal(data.starts.length,79)
assert.equal(new Set(data.starts.map(row=>row[0])).size,79)
for(const [name,x,s] of data.starts){
 assert(seen.has(Math.round(x/grid)+1000*Math.round(s/grid))&&clear(x,s),name)
 assert.equal(room(x,s),name)
 const z=floor(x,-s,'C')
 const ground=ray(x,z+.06,s,0,-1,0,.12)
 assert(ground?.object.name==='Study323_floor'&&Math.abs(ground.distance-.06)<.003,name)
 assert(ray(x,z+.06,s,0,1,0,3)?.distance>1.92,name)
}
for(let i=0;i<=45;i++){
 for(const d of Object.values(doors))set(d,i/45)
 for(const [name,x,s] of data.starts)assert(clear(x,s),name+' blocked at '+i)
}
console.log(data.starts.length,'cabin starts clear throughout each swing')
for(const x of [-1.84,0,1.84]){
 const s=52.69
 for(const h of [1.15,1.65]){
  const hit=ray(x,floor(x,-s,'C')+h,s,0,0,1,1.5)
  assert.equal(hit?.object.name,'Study323_hall_iron')
  assert(Math.abs(hit.point.z-53.3735)<.001)
 }
}
for(const [h,name] of [[.8,'Study323_deck'],[1.15,undefined],[1.65,undefined],[2.35,'Study323_header']]){
 const x=8,s=63.4
 const hit=ray(x,floor(x,-s,'C')+h,s,1,0,0,2.7)
 assert.equal(hit?.object.name,name)
}
console.log(stations,'continuous route samples. Gates visible and counter open from both eye heights.')
const bad=[]
let supports=0
for(const id of Object.keys(data.links)){
 const [s,x,axis]=passage323(id,data)
 const ds=axis==='s'?1:0,dx=1-ds
 for(const step of [-.26,0,.26]){
  const a=x-ds*step,b=s+dx*step
  const h=floor(a,-b,'C')
  for(const height of [.18,.46,.75,1.15,1.44,1.65,1.92]){
    const r=ray(a-dx*.4,h+height,b-ds*.4,dx,0,ds,.8)
    if(r)bad.push([id,r.object.name,step,height])
  }
  for(const dist of [-.35,0,.35]){
   const u=a+dx*dist,v=b+ds*dist
   const y=floor(u,-v,'C')
   const lower=ray(u,y+.06,v,0,-1,0,.12)
   const upper=ray(u,y+.06,v,0,1,0,3)
   if(!(lower&&upper&&Math.abs(lower.distance-.06)<.003&&upper.distance>1.92))bad.push([id,u,v,lower?.object.name,upper?.object.name])
   supports++
  }
 }
}
assert.equal(supports,1674)
assert.deepEqual(bad,[])
console.log(walks,'directed walks,',rooms.size,'connected areas,',supports,'floor and ceiling checks')
for(const f of all.filter(m=>m.name.startsWith('Fitted'))){
 const flags=all.filter(m=>!m.name.startsWith('Fitted')&&!m.name.endsWith('floor')).filter(m=>f.geometry.boundsTree.intersectsGeometry(m.geometry,m.matrixWorld))
 assert(flags.every(m=>m.name==='Study323_wall'))
}
const contacts=JSON.parse(readFileSync(path+'contacts.json'))
assert.deepEqual(contacts.adjacent,[])
assert.deepEqual(contacts.wall_touches,contacts.joints)
assert(contacts.joints.every(([,k,,,d])=>k==='Bed'?d>=.045:k==='WC'&&d>=.046))
console.log(contacts.joints.length,'fitted wall contacts, no fixture pairs intersect')
const lights=nav.cabinLights.filter(l=>l.s>18&&l.s<88.45)
assert.equal(lights.length,81)
function sight(p,x,eye,station,blocked=[]){
 const range=station==null?3.4:7.8
 for(const dt of [0,-.2,.2])for(const dy of [0,-.35,-.2,.2,.35]){
   const s=p.s+dt*p.width
   const v=station??s
   const h=floor(x,-v,'C')+eye
   const cast=new Raycaster(new Vector3(x,p.z+p.height*dy,s),new Vector3(p.hand,0,0),0,range)
   const pane=cast.intersectObject(scene.getObjectByName('Study323_glass'),false)[0]
   if(!pane)continue
   const d=pane.point.clone().sub(new Vector3(x,h,v)).normalize()
   const hit=ray(x,h,v,d.x,d.y,d.z,range)
   if(hit?.object===pane.object&&hit.point.distanceTo(pane.point)<.001)return true
   blocked.push(hit?.object.name)
 }
 return false
}
function reachableEyes(group=lights){
 const missed=[]
 for(const p of group){
   const options=[]
   const owner=room(12.56*p.hand,p.s)
   for(const [x,s,n] of sides){
     const ds=Math.abs(s-p.s)
     if(x*p.hand<6.4||ds>1.98||(!owner?.includes('locker')&&n!==owner))continue
     const score=ds+Math.abs(x*p.hand-11.1)
     options.push([score,x,s,n])
   }
   options.sort((a,b)=>a[0]-b[0])
   const probes=[]
   for(const [,x,s,n] of options){
      if(probes.some(([u,v])=>Math.hypot(u-x,v-s)<.23))continue
      probes.push([x,s,n])
      if(probes.length>=66)break
   }
   for(const eye of [1.15,1.65]){
      if(!probes.some(([x,s])=>sight(p,x,eye,s)))missed.push([p.hand,p.s,eye,probes[0]?.[2]])
   }
 }
 return missed
}
function evaluate(group=lights){
 const obstruct=[]
 for(const p of group){
  const x=11.1*p.hand
  for(const eye of [1.15,1.65]){
   const items=[]
   if(!sight(p,x,eye,null,items))obstruct.push([p.hand,p.s,eye,[...new Set(items)]])
  }
 }
 return obstruct
}
const high=evaluate()
const screen=scene.getObjectByName('Study323_screen')
screen.visible=false
const low=evaluate()
assert.deepEqual(reachableEyes(),[])
// The low pair are outside the 309 alignment row. Keep them separate
// so the nine locker comparisons still describe the same fixed views.
const lower=nav.cabinLights.filter(p=>p.s>=15.24&&p.s<18)
assert.deepEqual(lower.map(p=>p.s).sort(),[15.8,15.85])
assert.deepEqual(reachableEyes(lower),[])
const lowMisses=evaluate(lower)
for(const [,,eye,obstructions] of lowMisses){
  assert.equal(eye,1.65)
  assert.deepEqual(obstructions,['Study323_lining'])
}
console.log('Two low panes visible from reached positions at both heights.',lowMisses.length,'fixed standing views clipped by lining.')
screen.visible=true
console.log('Low fronts reveal 81 lights at both heights from reached eye points. High screens block',high.length/2,'lights at fixed stations.')
assert.equal(high.length,18)
assert.equal(data.fronts.length,9)
for(const [,a,b,x] of data.fronts){
  const obs=high.filter(([hand,s])=>s>a&&s<b&&hand===Math.sign(x))
  assert.deepEqual(obs.map(r=>r[2]),[1.15,1.65])
  for(const r of obs)assert.deepEqual(r[3],['Study323_screen'])
}
assert.deepEqual(low,[])
const sweep=[]
for(const d of Object.values(doors)){
 const group=scene.getObjectByName(d.id)
 for(let i=0;i<=45;i++){
   set(d,i/45)
   pose(d)
   for(const m of group.children){
    for(const body of all){
      if(body.parent!==scene)continue
      if(body.geometry.boundsTree.intersectsGeometry(m.geometry,m.matrixWorld)){
        sweep.push([d.id,i,body.name,m.name])
      }
    }
   }
 }
}
assert.deepEqual(sweep,[])
let pairs=0,combinations=0
const nearby=[]
const motions=Object.values(doors).map(d=>{
 const group=scene.getObjectByName(d.id)
 const steps=[]
 for(let i=0;i<=45;i++){
   set(d,i/45)
   pose(d)
   const box=new Box3().setFromObject(group)
   steps.push({box,matrix:group.matrixWorld.clone(),inverse:group.matrixWorld.clone().invert()})
 }
 return {d,group,steps}
})
for(const [i,a] of motions.entries())for(const b of motions.slice(0,i)){
 if(Math.hypot(a.d.s-b.d.s,a.d.x-b.d.x)>1.2*(data.links[a.d.id][3]+data.links[b.d.id][3]))continue
 pairs++
 for(const [i,u] of a.steps.entries())for(const [j,v] of b.steps.entries()){
  combinations++
  if(!u.box.intersectsBox(v.box))continue
  const inverse=new Matrix4().multiplyMatrices(u.inverse,v.matrix)
  if(a.group.children.some(l=>b.group.children.some(r=>l.geometry.boundsTree.intersectsGeometry(r.geometry,inverse))))nearby.push([a.d.id,b.d.id,i,j])
 }
}
assert.deepEqual(nearby,[])
assert.equal(combinations,pairs*46*46)
console.log('157 leaves × 46 poses,',pairs,'pairs,',combinations,'comparisons clear')
