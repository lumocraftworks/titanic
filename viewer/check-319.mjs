import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Box3,DoubleSide,Matrix4,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {floor,nav} from './walk.js'
import {pilot319} from './candidate319.js'

const proposal=JSON.parse(execFileSync('python3',['plan/refit319.py']))
// Initial 313 comparison still uses the narrower Enquiry aperture.
const pilot=pilot319({...proposal,links:{...proposal.links,X349:[...proposal.links.X349.slice(0,3),.86]}})
console.log(pilot.wall.length,pilot.fittings.length,pilot.frames.length)
const raw=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
scene.updateMatrixWorld(true)
const deck=[],shell=[]
scene.traverse(m=>{
 const name=m.userData.name||''
 if(!m.isMesh||!['shell.deck','shell.CabinLining.chalk','shell.CabinReveal.port','shell.CabinReveal.chalk','shell.CabinReveal.pane'].includes(name))return
 m.material.side=DoubleSide
 m.geometry.boundsTree=new MeshBVH(m.geometry)
 m.raycast=acceleratedRaycast
 if(name==='shell.deck')deck.push(m)
 else shell.push(m)
})
assert.equal(deck.length,1)
function hit(meshes,x,y,s,u,v,t,range){
 const ray=new Raycaster(new Vector3(x,y,s),new Vector3(u,v,t),0,range)
 ray.firstHitOnly=true
 return ray.intersectObjects(meshes,false)[0]
}
const contact=(a,b)=>a.geometry.boundsTree.intersectsGeometry(b.geometry,new Matrix4().copy(a.matrixWorld).invert().multiply(b.matrixWorld))
function assessment({wall,fittings,frames,openings}){
 const collisions={wall:[],fixtures:[],frames:[],support:[],framing:[],furniture:[],rays:[],clear:[],pilotOcclusions:[]}
 for(const [group,set] of [['wall',wall],['fixtures',fittings],['frames',frames]]){
    for(const m of set)for(const o of shell)if(contact(o,m))collisions[group].push([m.name,o.userData.name])
 }
 // Use the actual curved C floor and B underside, not a flat datum.
 let supports=0
 for(const [id,{s,x,width,axis,pack}] of Object.entries(openings)){
    for(const side of [-1,0,1])for(const depth of [-.38,0,.38]){
      const a=s+(axis==='x'?side*.26:depth),b=x+(axis==='s'?side*.26:depth)
      const h=floor(b,-a,'C')
      const f=hit(deck,b,h+.015,a,0,-1,0,.032)
      if(!f||Math.abs(f.point.y-h)>.005)collisions.support.push([id,a,b,f?.distance])
      supports++
    }
    for(const t of [-.26,0,.26])for(const h of [.09,1.15,1.65,2.02]){
      const ds=axis==='s'?1:0,dx=1-ds
      const r=hit([...wall,...frames,...fittings],x+t*ds-.4*dx,floor(x,-s,'C')+h,s+t*dx-.4*ds,dx,0,ds,.8)
      if(r)collisions.clear.push([id,r.object.name])
    }
    if(pack.some(m=>wall.some(o=>{
       if(!o.name.startsWith((axis==='x'?'s':'x')+':')||!m.geometry.boundingBox.intersectsBox(o.geometry.boundingBox))return false
       if(!o.geometry.boundsTree)o.geometry.boundsTree=new MeshBVH(o.geometry)
       return contact(o,m)
    })))collisions.framing.push(id)
 }
 for(const m of fittings)for(const o of [...wall,...frames]){
    if(!o.geometry.boundingBox.intersectsBox(m.geometry.boundingBox))continue
    if(!o.geometry.boundsTree)o.geometry.boundsTree=new MeshBVH(o.geometry)
    if(contact(o,m))collisions.furniture.push([m.name,o.name])
 }
 let rays=0
 for(const p of nav.cabinLights.filter(h=>h.s>18&&h.s<73)){
   for(const eye of [1.15,1.65])for(const dx of [-.25,0,.25]){
     const x=p.hand*12.15,s=p.s+dx*p.width,h=floor(x,-s,'C')+eye
     const target=hit(shell.filter(m=>m.userData.name==='shell.CabinReveal.pane'),x,p.z,s,p.hand,0,0,2.5)
     assert(target)
     const direction=target.point.clone().sub(new Vector3(x,h,s)).normalize()
     const r=hit([...wall,...frames,...fittings,...shell],x,h,s,direction.x,direction.y,direction.z,2.5)
     if(!r?.object.userData.name&&r)collisions.pilotOcclusions.push([p.s,p.hand,eye,r.object.name])
     if(!r?.object.userData.name?.endsWith('.pane'))collisions.rays.push([p.s,p.hand,eye,r?.object.name])
     rays++
   }
 }
 assert.equal(supports,909)
 assert.equal(rays,366)
 console.log(Object.fromEntries(Object.entries(collisions).map(([k,v])=>[k,v.length])))
 return collisions
}
const initial=assessment(pilot)
assert.equal(initial.fixtures.length,7)
assert.equal(initial.framing.length,44)
const revised=pilot319({...proposal,layout:proposal.protected},{skinny:true})
const result=assessment(revised)
for(const k of ['frames','support','framing','furniture','clear','fixtures'])assert.deepEqual(result[k],[],k)
assert(result.wall.length&&result.wall.every(([,s])=>s==='shell.CabinLining.chalk'))
assert(result.pilotOcclusions.every(r=>['x:-12.24','x:12.24'].includes(r[3])))
import {OBB} from 'three/addons/math/OBB.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const bodies=new MeshBVH(mergeGeometries([...revised.wall,...revised.frames,...revised.fittings].map(o=>o.geometry)))
function swing(id,hand,width,height,raise=0,pivot=0){
   const {s,x,axis}=revised.openings[id]
   const [side]=proposal.doors[id]
   const us=axis==='s'?0:1,ux=1-us
   const a=s+us*hand*width/2,b=x+ux*hand*width/2
   const z=floor(x,-s,'C')
   const box=new Box3(new Vector3(-.018,0,0),new Vector3(.018,height,width))
   const matrix=new Matrix4()
   const steps=[]
   let contact=0,high=-Infinity,low=Infinity
   for(let i=0;i<=45;i++){
     const angle=i*Math.PI/90
     const ds=side*ux*Math.sin(angle)-hand*us*Math.cos(angle)
     const dx=side*us*Math.sin(angle)-hand*ux*Math.cos(angle)
     const X=b+side*us*pivot*(1-Math.cos(angle))-hand*ux*pivot*Math.sin(angle)
     const S=a+side*ux*pivot*(1-Math.cos(angle))-hand*us*pivot*Math.sin(angle)
     matrix.makeRotationY(Math.atan2(dx,ds)).setPosition(X,z+raise,S)
     if(bodies.intersectsBox(box,matrix))contact++
     if(raise>0){
       const obb=new OBB().fromBox3(box).applyMatrix4(matrix)
       box.getCenter(obb.center).applyMatrix4(matrix)
       steps.push(obb)
     }
     for(const q of [0,.5,1])for(const t of [-.018,.018]){
        const y=floor(X+width*q*dx+t*ds,-(S+width*q*ds-t*dx),'C')-z
        high=Math.max(high,y)
        low=Math.min(low,y)
     }
   }
   return {contact,high,low,hand,width,height,steps,raise}
}
const bad=[]
for(const [id,[,w,h]] of Object.entries(proposal.doors)){
 const runs=[-1,1].map(side=>swing(id,side,w,h))
 if(runs.every(r=>r.contact))bad.push([id,runs.map(r=>r.contact)])
}
console.log('Initial pivots blocked on both sides',bad.length)
const candidates={}
for(const [id,[,w,h]] of Object.entries(proposal.doors)){
  const width=Math.min(w,revised.openings[id].width-.032)
  const trials=[-1,1].map(side=>{
    const {high}=swing(id,side,width,h,0,.018)
    return swing(id,side,width,h,high+.005,.018)
  })
  candidates[id]=trials
}
const blocked=Object.entries(candidates).filter(([,r])=>r.every(t=>t.contact))
assert.deepEqual(blocked,[])
console.log('Max offset',Math.max(...Object.values(candidates).map(rows=>Math.min(...rows.map(t=>t.high-t.low)))))
const ids=Object.keys(candidates)
const neighbors={}
for(const [i,id] of ids.entries()){
  const a=revised.openings[id]
  neighbors[id]=ids.slice(0,i).filter(k=>{
     const b=revised.openings[k]
     return Math.hypot(a.s-b.s,a.x-b.x)<1.2*(a.width+b.width)
  })
}
const clashes=(a,b)=>a.steps.some(o=>b.steps.some(t=>o.intersectsOBB(t)))
const chosen={}
function solve(i){
  if(i===ids.length)return true
  const id=ids[i]
  for(const c of candidates[id].sort((a,b)=>a.raise-b.raise)){
    if(c.contact||neighbors[id].some(k=>clashes(c,chosen[k])))continue
    chosen[id]=c
    if(solve(i+1))return true
  }
  delete chosen[id]
  return false
}
// List forced conflicts first to avoid exponential backtracking.
const impossible=[]
for(const id of ids)for(const k of neighbors[id]){
 if(candidates[id].every(a=>a.contact||candidates[k].every(b=>b.contact||clashes(a,b))))impossible.push([id,k])
}
assert.deepEqual(impossible,[])
assert(solve(0))
assert.equal(ids.length,84)
for(const [id,c] of Object.entries(chosen)){
 const {s,x}=revised.openings[id]
 const eye=new Vector3(x,floor(x,-s,'C')+1.15,s)
 assert(c.steps[0].containsPoint(eye),id)
 const body=new Box3(new Vector3(x-.26,eye.y-1.12,s-.26),new Vector3(x+.26,eye.y+.6,s+.26))
 assert(!c.steps.at(-1).intersectsBox3(body),id)
}
console.log('No panel conflicts in 84 selected swings, nearby pairs',Object.values(neighbors).flat().length)
const hidden=[]
for(const p of nav.cabinLights.filter(l=>l.s>18&&l.s<73)){
 const x=11.1*p.hand
 for(const eye of [1.15,1.65]){
   let control=0,fitted=0
   for(const dt of [-.2,0,.2])for(const dy of [-.35,-.2,0,.2,.35]){
     const s=p.s+dt*p.width
     const h=floor(x,-s,'C')+eye
     const pane=hit(shell.filter(m=>m.userData.name==='shell.CabinReveal.pane'),x,p.z+p.height*dy,s,p.hand,0,0,3.4)
     if(!pane)continue
     const d=pane.point.clone().sub(new Vector3(x,h,s)).normalize()
     if(hit(shell,x,h,s,d.x,d.y,d.z,3.4)?.object!==pane.object)continue
     control++
     if(hit([...revised.wall,...revised.frames,...revised.fittings,...shell],x,h,s,d.x,d.y,d.z,3.4)?.object===pane.object)fitted++
   }
   if(!fitted)hidden.push([p.hand,p.s,eye,control])
 }
}
assert.equal(hidden.length,18)
assert(hidden.every(([side,s,eye,control])=>control>0&&[28.1,35.4,35.45,42.75,57.35,57.4,61.95].includes(s)))
console.log('Full-height L screens conceal',hidden.length/2,'lights from both eye heights')
const roof=[]
for(const [id,{s,x,axis}] of Object.entries(revised.openings)){
 for(const side of [-1,0,1])for(const depth of [-.38,0,.38]){
   const a=s+(axis==='x'?side*.26:depth),b=x+(axis==='s'?side*.26:depth)
   const h=floor(b,-a,'C')
   const r=hit(deck,b,h+2.48,a,0,1,0,.30)
   if(!r||r.point.y-h<2.55)roof.push([id,a,b,r?.point.y-h])
 }
}
assert.deepEqual(roof,[])

// Archive the selected offsets and actual rigid footprints, not just counts.
function record(name,rows){
  const path='docs/spaces/'+name+'319.csv'
  const text=rows.map(r=>r.join(',')).join('\n')+'\n'
  if(process.argv.includes('--write'))writeFileSync(path,text)
  else assert.equal(text,readFileSync(path,'utf8'),name)
}
record('swings',[
 ['id','station','x','axis','opening','leaf','height','hinge_end','opens_to','raise','min_gap','max_gap'],
 ...ids.sort().map(id=>{
    const c=chosen[id]
    return [id,...proposal.links[id],c.width.toFixed(3),c.height.toFixed(3),c.hand,proposal.doors[id][0],
      c.raise.toFixed(4),(c.raise-c.high).toFixed(4),(c.raise-c.low).toFixed(4)]
 })
])
record('furniture',[
 ['name','item','station','x','depth_along_ship','width_across_ship'],
 ...Object.entries(proposal.protected).flatMap(([n,items])=>items.map(([k,p])=>
    [n,k,...(p?[p[0],p[1],2*p[2],2*p[3]].map(t=>t.toFixed(5)):['','','',''])]))
])
