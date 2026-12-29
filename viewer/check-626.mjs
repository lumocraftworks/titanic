// No. 2. Verify the keel scale, fitted side webs and surviving working space.
import assert from 'node:assert/strict'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {evidence} from './evidence.js'
import {q,nav,clear,floor,zone,guidance,walk,travelSpeed,views,shortcuts,escapeAt,ladder} from './walk.js'
import {Box3,DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
const meshes=[],box=new Box3(new Vector3(-12,-25,-10),new Vector3(12,2,7))
for(const part of ['shell','bow','fine-bow','well','fine-well']){
 const f=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   if(!m.isMesh||!box.intersectsBox(new Box3().setFromObject(m)))return
   m.material.side=DoubleSide
   m.geometry.boundsTree=new MeshBVH(m.geometry,{indirect:true})
   m.raycast=acceleratedRaycast
   meshes.push(m)
 })
}
const cast=(x,s,z,X,S,Z,l)=>new Raycaster(new Vector3(x,z,s),new Vector3(X,Z,S),0,l).intersectObjects(meshes,false)
const up=(x,s,z,l)=>cast(x,s,z,0,0,1,l)
const id=o=>o.object.userData.name||o.object.name
const hull=o=>id(o).startsWith('Hull_stations')
const {B,C}=atlas.bulkheads,ft=.3048
const [,,a,b,w,H,u,v,,r,lane]=q.cargo37[1],mid=(u+v)/2
const near=(x,y,e=.001)=>assert(Math.abs(x-y)<e,JSON.stringify([x,y,e]))
const link=i=>atlas.links.find(o=>o.id==='X'+i)
const space=i=>atlas.spaces.find(o=>o.id===i)
assert.deepEqual(space('Orlop003').access,['X122','X128'])
assert.deepEqual(space('Hold003').access,['X128','X332'])
assert.equal(link(122).kind,'hatch')
assert.equal(link(128).kind,'hatch')
assert.equal(link(332).kind,'proposed')
near(link(332).points.at(-1)[2],r-.32)
near(C-B,51*ft)
near(v-u,16.5*ft)
near(u,.1754)
// Locate each station independently on court 14b, page 2, row 3948.
// Start at C (95 forward), and leave the 6 inch residual at B.
const ruler=[10327,10360,10393.5,10424,10462.5,10496.5,10533.5,10567,10601.5,10635.5,10670,
             10704,10738.5,10771,10802,10830.5,10862.5,10893.5,10923.5,10954.5]
const scale=850*ft/(12096-1566)
const frames=nav.frames204[1][2],station=i=>frames[113-i]
assert.equal(frames.length,ruler.length-2)
near(C-station(96),33*.0254)
near(station(113)-B,36*.0254)
near(station(101)-u,1.427)
near(C-v,1.427)
let residual=0
for(let n=96;n<=114;n++){
 const s=n===114?station(113)-.762:station(n)
 const expected=(ruler[n-95]-ruler[0])*scale
 const d=Math.abs(C-s-expected)
 residual=Math.max(residual,d)
 assert(d<.14,[n,s,d])
 if(n<113)near(s-station(n+1),(n<107?33:30)*.0254)
}
// Plate V. Each crop has its own B/C scale. The upper and lower
// measurements locate a common rib despite their differing spans.
const z=q.levels.Cargo,top=q.levels.Motor
const web=o=>id(o)==='shell.Side626.iron'
const flat=o=>id(o)==='bow.Side626.iron'
let sideProbes=0,beamProbes=0
for(const [n,deck,c0,c1,left,right,y0,y1,edge,foot] of [
 [107,top,868,265,656,652,131,574,5.71,0],
 [101,top,868,265,467,466,102,611,6.56,0],
 [107,z,823,229,617,614,203,580,4.93,2.355],
 [101,z,823,229,421,420,187,586,5.22,1.036]]){
 const s=station(n),unit=(C-B)/(c0-c1)
 for(const x of [left,right])near(C-(x-c1)*unit,s,.19)
 near((y1-y0)*unit,edge*2,.04)
 for(const hand of [-1,1]){
   // Above the inward turn, the stiffener meets the web. Down in
   // the lower hold the plan gap falls outside the walking floor.
   if(deck===z){
     const lining=cast(0,s,z+.01,hand,0,0,12).find(o=>id(o)==='shell.Hold2.chalk')
     assert(lining.distance<edge-.75)
     const touch=cast(0,s,deck+foot,hand,0,0,12).find(o=>id(o)==='shell.Hold2.chalk')
     near(touch.distance,edge,.005)
   }else{
     assert(clear(hand*(edge-.27),-s,'Motor')&&!clear(hand*(edge-.17),-s,'Motor'))
     const stop={x:hand*(edge-.14),y:-s-.5,level:'Motor'}
     assert(clear(stop.x,stop.y,stop.level))
     for(let j=0;j<6;j++)walk(stop,1,0,0,1/60,6)
     assert(-stop.y>s+.21)
   }
   for(const d of [.34,1.31,2.31]){
     const h=deck+foot+d
     const hits=dist=>cast(hand*dist,s-.1,h,0,1,0,.16).filter(web)
     const pair=hits(edge+.03)
     assert.equal(pair.length,2)
     near(pair[0].point.z,s-.020)
     near(pair[1].point.z,s-.008)
     assert(!hits(edge-.015).length)
     const face=cast(hand*(edge-.11),s-.014,h,hand,0,0,.17)
     near(face.find(web)?.distance,.11)
     near(face.find(flat)?.distance,.098)
     sideProbes++
   }
 }
}
for(const s of frames)for(const hand of [-1,1]){
 const x=hand*3.38
 const ray=up(x,s+.027,z+.2,9)
 const lower=ray.find(o=>id(o)==='bow.HoldFrame204.iron'&&o.point.y>z+H-.32)
 const upper=ray.find(o=>id(o)==='bow.MotorFrame601.iron')
 near(lower?.point.y,z+H-.254)
 near(upper?.point.y,floor(r,-s-.027,'g')-.18-.254,.004)
 // At the centreline, leave the transverse beams short at the opening.
 const shaft=up(0,s+.027,z+3.4,6)
 const cut=s>u-.08&&s<v+.08
 for(const key of ['bow.HoldFrame204.iron','bow.MotorFrame601.iron'])
   assert.equal(shaft.some(o=>id(o)===key),!cut)
 beamProbes++
}
// Closed condition. Check each current barrier in the proposed line,
// including the crew roof under the centre of the lower reach.
const roof=q.levels.Pipe+q.crew37.height+.07
const intercepts=up(0,mid,z+.08,6)
near(intercepts.find(o=>id(o)==='shell.iron'&&o.point.y>roof-.03)?.point.y,roof)
near(top-.132-roof,1.6476)
for(const hand of [-1,1]){
 const x=hand*(r-.32)
 const rise=up(x,mid,z+.08,25)
 assert(clear(x,-mid,'Cargo'))
 for(const id0 of ['shell.Hold2.deck','shell.DHatch607.deck'])assert(rise.some(o=>id(o)===id0))
 for(const [k,d] of Object.entries(nav.motor601.covers)){
   const hits=rise.filter(o=>id(o)==='shell.Motor601.deck')
   assert(hits.some(o=>Math.abs(o.point.y-floor(x,-mid,k)-d)<.004))
 }
}
// Extend 541 through the intermediate levels. This is a screen for
// lateral obstructions, not a proposal to remove any cover or rim.
function standing(x,s,k){
 if(!clear(x,-s,k))return false
 for(const dx of [-.21,0,.21])for(const ds of [-.21,0,.21]){
   const y=floor(x+dx,-s-ds,k)
   if(!cast(x+dx,s+ds,y+.05,0,0,-1,.13).length||up(x+dx,s+ds,y+.08,1.75).length)return false
 }
 return true
}
function across(x,s,dx,ds,len,k){
 for(const t of [-.21,0,.21])for(const h of [.60,1.20,1.65]){
   const X=x+t*ds,S=s+t*dx
   if(cast(X,S,floor(X,-S,k)+h,dx,ds,0,len).length)return false
 }
 return true
}
const levels=['W','U','E','f','g','Motor']
const usable=levels.map(()=>0),open=levels.map(()=>0)
let lines=0,feet=0
for(const [dx,ds,T] of [[-1,0,(v-u)/2],[1,0,(v-u)/2],[0,-1,r],[0,1,r]]){
 const limit=Math.floor((T-.45)*10)
 for(let i=-limit;i<=limit;i++){
   const x=dx*(r-.32)+Math.abs(ds)*i/10,s=mid+ds*((v-u)/2-.32)+Math.abs(dx)*i/10
   lines++
   if(!standing(x,s,'Cargo'))continue
   feet++
   for(const [m,k] of levels.entries()){
     let free=false
     for(const gap of [.60,.85,1.05]){
       const length=gap+.32
       if(!standing(x+dx*length,s+ds*length,k))continue
       free=true
       if(across(x,s,dx,ds,length,k)){open[m]++;break}
     }
     if(free)usable[m]++
   }
 }
}
assert.equal(lines,184)
assert.equal(feet,142)
assert.deepEqual(open,[0,142,0,0,0,142])
assert.equal(usable[0],122)
for(const key of ['WEB626','BILGE626']){
 const [name,x,y,yaw,pitch,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k))
 for(const title of [name,zone(x,y,k)]){
   const notes=evidence(title)
   assert(notes.links.some(([url])=>url.includes('wilding04.php')))
   assert(notes.links.some(([url])=>url.includes('/n320/')))
 }
 const v=new Vector3(Math.sin(yaw),Math.tan(pitch),-Math.cos(yaw)).normalize()
 for(const h of [1.65,1.15]){
   const o=cast(x,-y,floor(x,y,k)+h,v.x,v.z,v.y,8)[0]
   assert(web(o))
   near(o.point.z,station(101)-.020)
 }
}
// Keep a separate walk to each side of the crew passage. Preserve the
// through routes along the housing and the circuit over the flush boards.
const index=meshes.map(m=>[m,m.matrixWorld.clone().invert(),new Box3().setFromObject(m)])
let minimum=Infinity,walks=0,steps=0
for(const route of nav.frame626.paths){
 const k=route[0][2],surface=k==='Motor'?top:z
 for(const speed of [1,3,6])for(const hz of [20,30,60])for(const path of [route,[...route].reverse()]){
   const p={x:path[0][0],y:-path[0][1],level:k}
   for(const [x,s] of path.slice(1)){
     const dx=x-p.x,dy=-s-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed),count=Math.ceil(time*hz)
     for(let j=0;j<count;j++){
       assert(!walk(p,1,0,Math.atan2(dx,dy),time/count,speed))
       assert(clear(p.x,p.y,k)&&p.level===k&&!ladder(p)&&!escapeAt(p))
       near(floor(p.x,p.y,k),surface)
       const body=new Box3(new Vector3(p.x-.21,surface+.05,-p.y-.21),new Vector3(p.x+.21,surface+1.82,-p.y+.21))
       for(const [m,inverse,bb] of index)if(bb.intersectsBox(body))
          assert(!m.geometry.boundsTree.intersectsBox(body,inverse),JSON.stringify([p,m.userData.name]))
       const contact=cast(p.x,-p.y,surface+.05,0,0,-1,.1).find(o=>id(o)==='shell.Hold2.deck')
       near(contact?.point.y,surface)
       const ceiling=up(p.x,-p.y,surface+.05,5.2)[0].point.y-surface
       assert(ceiling>1.82)
       minimum=Math.min(minimum,ceiling)
       steps++
     }
     near(p.x,x)
     near(-p.y,s)
   }
   walks++
 }
}
if(!process.argv.includes('--geometry626')){
 const components=[]
 for(const hand of [-1,0,1]){
   const matches=([x,s,k])=>hand?k==='Cargo'&&Math.sign(x)===hand&&s>10*a&&s<10*b:k==='Motor'
   const group=new Set([graph.findIndex(matches)])
   for(const i of group){
     const row=graph[i]
     assert(row&&matches(row))
     assert.equal(row[3],hand?'Hold':'Orlop')
     assert(clear(row[0]/10,-row[1]/10,row[2]))
     for(const j of row.slice(4))group.add(j)
   }
   assert.equal(group.size,graph.filter(matches).length)
   assert([...group].some(i=>Math.abs(graph[i][0])>=(hand?39:60)))
   components.push(group.size)
 }
 console.log('Separate port, Orlop and starboard groups',components)
}
console.log({beamProbes,sideProbes,residual,lines,feet,usable,open,walks,steps,minimum})
