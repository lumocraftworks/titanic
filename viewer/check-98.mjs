// Study 98. Include bespoke rooms and variable door widths in the study 74 enclosure test.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,floor,clear,useDoorCollision,walk} from './walk.js'
import {doorSystem} from './doors.js'

const atlas=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const shellBuffer=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(shellBuffer.buffer.slice(shellBuffer.byteOffset,shellBuffer.byteOffset+shellBuffer.byteLength),'')
scene.updateMatrixWorld(true)
const mesh=scene.children.filter(o=>['shell.chalk','shell.deck','shell.CabinHead70.deck','shell.CabinLining.chalk'].includes(o.userData.name))
const shell=scene.children.filter(o=>o.isMesh)
for(const o of shell){
 o.material.side=DoubleSide
 o.geometry.boundsTree=new MeshBVH(o.geometry)
 o.raycast=acceleratedRaycast
}
export function inspect(rows){
let trials=0,count=0,lights=0,fixtures=0
function probe(objects,x,s,h,dx,ds,dy,limit){
 count++
 const ray=new Raycaster(new Vector3(x,h,s),new Vector3(dx,dy,ds),0,limit)
 ray.firstHitOnly=true
 return ray.intersectObjects(objects,false)
}
const rooms=rows
const doors=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
useDoorCollision(doors.blocks)
try{
for(const row of rooms){
 const [name,id,side,start,end,linkID,stations]=row.split(',')
 const room=atlas.spaces.find(o=>o.id===id)
 const [a,b,l,r]=room.box
 assert.equal(room.name,name)
 assert.deepEqual([a,b],[+start,+end])
 const rect=[...nav.accommodation,...nav.suiteRooms].find(c=>c[0]===name)
 const pilot=nav.suiteRooms.includes(rect)
 assert.deepEqual(rect.slice(1,5),room.box)
 assert.deepEqual(room.access,linkID.split(' '))
 const openings=room.access.map(id=>{
   const link=atlas.links.find(o=>o.id===id)
   assert.equal(link.spaces.length,2)
   const [[deck,s,x]]=link.points
   assert.equal(deck,'C')
   const lateral=x===l||x===r
   assert(lateral||s===a||s===b)
   assert([.76,.775,.8,.84,.86].includes(link.width))
   const door=doors.leaves.find(o=>o.kind==='room'&&Math.hypot(o.x-x,o.s-s)<.001)
   assert(door,name)
   assert(Math.abs(door.w+.032-link.width)<.001,name)
   return {door,x,s,lateral,half:link.width/2}
 })
 assert(openings.some(o=>o.door.label===name),name)
 const lateral=openings.some(o=>o.lateral)
 function near(X,S,h,dx,ds,dy,want,tol=.013){
   const d=probe(mesh,X,S,floor(X,-S,'C')+h,dx,ds,dy,1.4)[0]?.distance
   if(want===null)assert(d===undefined||d>.35,[name,X,S,h,d])
   else assert(Math.abs(d-want)<tol,[name,X,S,h,dx,ds,dy,d,want])
 }
 for(let j=0;j<12;j++)for(let k=0;k<12;k++){
   const X=l+(r-l)*(j+.5)/12,S=a+(b-a)*(k+.5)/12
   // The 150 × 200 mm jamb blocks in passenger.py stand 220 mm high.
   // Test their tops where they cover a sample, then the floor below.
   if(openings.some(({x,s,lateral,half})=>Math.abs(lateral?X-x:S-s)<.10&&Math.abs(Math.abs(lateral?S-s:X-x)-half)<.075)){
     near(X,S,.25,0,0,-1,.03,.005)
     near(X,S,.15,0,0,-1,.15,.025)
   }else near(X,S,.25,0,0,-1,.25,.025)
   near(X,S,2.40,0,0,1,.137,.025)
 }
 const windows=nav.cabinLights.filter(o=>o.room===name)
 assert.deepEqual(windows.map(o=>o.s),stations?stations.split(' ').map(Number):[])
 for(let i=0;i<30;i++){
   const margin=Number(name.slice(2))>=33?.11:0
   const X=l+margin+(r-l-2*margin)*(i+.5)/30,S=a+margin+(b-a-2*margin)*(i+.5)/30
   for(const h of [.12,.5,1,1.5,1.95,2.1,2.41]){
     for(const dir of [-1,1]){
       const edge=dir<0?l:r
       if(Math.abs(edge)<12.65||!windows.some(o=>Math.abs(o.s-S)<=o.w+.01&&Math.abs(o.z-floor(edge,-S,'C')-h)<=o.h+.01))
       {
         const gap=Math.min(...openings.filter(o=>o.x===edge).map(o=>Math.abs(S-o.s)))
         if(gap>.54||h>2.04)near(edge-dir*.18,S,h,dir,0,0,.13,lateral?.06:.013)
         else if(gap<.32)near(edge-dir*.18,S,h,dir,0,0,null)
       }
       const station=dir<0?a:b
       const gap=Math.min(...openings.filter(o=>o.s===station).map(o=>Math.abs(X-o.x)))
       if(gap>.54||h>2.04)near(X,station-dir*.18,h,0,dir,0,.13,.06)
       else if(gap<.32)near(X,station-dir*.18,h,0,dir,0,null)
     }
   }
 }
 for(const {x,s,lateral} of openings){
 const direction=s===b||x===r?1:-1
 for(const dx of [-.28,0,.28])for(const h of [2,2.06,2.11,2.15])
   if(lateral)near(x-direction*.18,s+dx,h,direction,0,0,h===2?null:.1395,.003)
   else near(x+dx,s-direction*.18,h,0,direction,0,h===2?null:.1395,.003)
 }
 for(const o of windows){
   lights++
   assert.equal(o.hand,side==='port'?-1:1)
   for(const dir of [-1,1])for(let i=0;i<24;i++){
     const angle=i*Math.PI/12
     for(const radius of [.78,1.16]){
       const span=Math.min(o.height/2,o.width/(2*Math.abs(Math.cos(angle))))
       const u=o.s+Math.cos(angle)*span*radius,H=o.z+Math.sin(angle)*span*radius
       const hits=probe(shell,o.hand*(dir===1?12.46:14),u,H,o.hand*dir,0,0,1.54)
       assert(hits.length,[name,u,H])
       if(radius<1)assert(hits.every(({object:m})=>m.userData.name==='shell.CabinReveal.pane'&&m.material.transparent),[name,u,H,hits.map(o=>o.object.userData.name)])
       else assert(hits.some(({object:m})=>!m.material.transparent),[name,u,H])
     }
   }
 }
 const fit=pilot?pilotFixtures(rect):nav.fit28.filter(o=>o[0]===name)
 assert(fit.length)
 fixtures+=fit.length
 for(const [j,[,,u,v,w,h]] of fit.entries()){
   assert(u-w/2>l&&u+w/2<r&&v-h/2>a&&v+h/2<b)
   for(const [,,X,S,W,H] of fit.slice(j+1))
     assert(Math.abs(X-u)>=(w+W)/2||Math.abs(S-v)>=(h+H)/2)
 }
 for(const {x,s,lateral,door} of openings)for(const speed of [1,3,6])for(const sign of [-1,1]){
   trials++
   function cross(){
     const p={x:lateral?x-sign*.37:x,y:lateral?-s:-s+sign*.37,level:'C'}
     for(let n=0;n<8;n++)walk(p,sign,0,lateral?Math.PI/2:Math.PI,.0925/(1.4*speed),speed)
     return sign*(lateral?p.x-x:-p.y-s)
   }
   assert(cross()<0,name)
   doors.set(door,true)
   doors.advance(1)
   assert(cross()>.36,name)
   doors.set(door,false)
   doors.advance(1)
 }
}
}finally{useDoorCollision(null)}
console.log(rooms.length,'cabins,',lights,'lights,',count,'rays,',fixtures,'footprints and',trials,'threshold trials passed')
return {lights,fixtures,count}
}
// The four pilot suites use cabins26 geometry instead of fit28. Identify
// their collision footprints by dimensions and require a full inventory.
function pilotFixtures([room,a,b,l,r]){
 const side=room==='C-76'?-1:1
 const items=nav.obstacles.filter(([deck,u,v,x,y])=>deck==='C'&&u>a&&v<b&&x>l&&y<r).map(([,u,v,x,y])=>{
   const w=y-x,h=v-u,s=(u+v)/2
   const match=[[2.04,1.01,'Bed',s<(a+b)/2?-1:1,1],[.72,1.68,'Sofa',-1,0],
     [.918,.56,'Vanity',-side,1],[.625,.625,'Table',-1,0],[.49,.49,'Seat',-1,0]]
     .find(([W,H])=>Math.abs(W-w)<.001&&Math.abs(H-h)<.001)
   assert(match,room)
   return [room,match[2],(x+y)/2,s,w,h,match[3],match[4]]
 })
 assert.deepEqual(items.map(t=>t[1]).sort(),['Bed','Bed','Seat','Sofa','Table','Vanity'])
 return items
}
const rows=readFileSync('docs/spaces/cabins28.csv','utf8').trim().split('\n').slice(1).filter(line=>/^C-(74|76|78|80|9[5-9]|10[0-9]|11[0-6]),/.test(line))
assert.deepEqual(rows.map(t=>t.split(',')[0]),[74,76,78,80,...Array.from({length:22},(_,i)=>95+i)].map(i=>'C-'+i))
assert.deepEqual(inspect(rows.slice(4)),{lights:9,count:25373,fixtures:110})
assert.deepEqual(inspect(rows.slice(0,4)),{lights:8,count:5108,fixtures:24})
const sys=doorSystem(nav.leaves,[...nav.accommodation,...nav.suiteRooms],nav.obstacles)
function target(d,x,s){
 const dx=d.x-x,dz=d.s-s,len=Math.hypot(dx,dz)
 return sys.target({x,y:floor(x,-s,'C')+1.6,z:s},{x:dx/len,z:dz/len},'C')===d
}
function flood(x,s,scale,region){
 assert(clear(x,-s,'C'))
 const key=(x,s)=>Math.round(s*scale)*1200+Math.round(x*scale)
 const seen=new Set([key(x,s)]),q=[[x,s,0]]
 for(const [u,v,n] of q){
   for(const [dx,ds] of [[1,0],[-1,0],[0,1],[0,-1]]){
     const X=(Math.round(u*scale)+dx)/scale,S=(Math.round(v*scale)+ds)/scale
     const k=key(X,S)
     if(seen.has(k)||!region(X,S))continue
     seen.add(k)
     if(clear(X,-S,'C'))q.push([X,S,n+1])
   }
 }
 return q
}
const csv=['room,fixture,x_m,station_m,side_offset_m,front_gap_m,entry_turn_x_m,entry_turn_station_m,grand_to_entrance_m,entrance_to_turn_m,turn_to_fixture_m,approach_side,bed_head,basin_fit']
useDoorCollision(sys.blocks)
try{
 for(const hand of [1,-1]){
   // One closed-door map per side. Open from a selectable point in the alley.
   const approach=flood(hand*4.1,53.2,10,(x,s)=>s>48&&s<159&&Math.abs(x)<14)
   for(const line of rows){
     const room=line.split(',')[0]
     const rect=[...nav.accommodation,...nav.suiteRooms].find(t=>t[0]===room)
     const [,a,b,l,r]=rect
     const door=sys.leaves.find(d=>d.label===room&&d.kind==='room')
     if(Math.sign(door.x)!==hand)continue
     const inside=(x,s)=>x>l&&x<r&&s>a&&s<b
     const safe=(x,s)=>Math.hypot(x-door.hx,s-door.hs)>door.w+.26&&target(door,x,s)
     const entry=approach.find(([x,s])=>Math.abs(s-door.s)<(door.ux?1.7:.35)&&Math.abs(x-door.x)<(door.ux?1.25:1.7)&&!inside(x,s)&&safe(x,s))
     assert(entry,room+' alley')
     const [X,S,N]=entry
     function swing(open,x,s){
       const eye={x,z:s,y:floor(x,-s,'C')+1.6}
       assert(target(door,x,s),room)
       assert(sys.set(door,open,eye))
       for(let k=0;k<24;k++){
         sys.advance(1/60,eye)
         assert(clear(x,-s,'C'),room)
       }
       assert.equal(door.progress,Number(open))
       assert.equal(clear(door.x,-door.s,'C'),open)
     }
     swing(true,X,S)
     const path=flood(X,S,10,(x,s)=>Math.abs(x-door.x)<6&&s>a-2&&s<b+2)
     const turn=path.find(([x,s])=>inside(x,s)&&safe(x,s))
     assert(turn,room+' turn')
     const [u,v,n]=turn
     swing(false,u,v)
     const cells=flood(u,v,40,inside)
     const pilot=nav.suiteRooms.includes(rect)
     const fixtures=pilot?pilotFixtures(rect):nav.fit28.filter(t=>t[0]===room)
     if(!pilot){
       const wash=nav.washstands67.filter(t=>t[0]===room)
       assert.equal(wash.length,1)
       assert(fixtures.some(([,type,x,s])=>type==='Basin'&&wash[0][1]===x&&wash[0][2]===s))
     }
     for(const [,kind,x,s,w,h,sign,axis] of fixtures){
       const options=[]
       for(const [fx,fs,k] of cells){
         const gap=axis?(s-fs)*sign-h/2:(fx-x)*sign-w/2
         const offset=axis?fx-x:fs-s
         if(gap<.24||gap>.65||Math.abs(offset)>(axis?w:h)/2-.04)continue
         if(kind==='Press'&&!sys.leaves.some(d=>d.label===room+' wardrobe'&&target(d,fx,fs)))continue
         options.push([fx,fs,offset,gap,k,Math.abs(offset)+Math.abs(gap-.35)])
       }
       const best=options.sort((a,b)=>a[5]-b[5])[0]
       assert(best,room+' '+kind)
       const [fx,fs,offset,gap,k]=best
       // fit28 puts the pillow on local +X. The bespoke beds put it on -X.
       const transverse=sign>0?'starboard':'port',longitudinal=sign>0?'aft':'forward'
       const front=axis?(sign>0?'forward':'aft'):transverse
       const head=kind!=='Bed'?'':pilot?'port':axis?transverse:longitudinal
       const basin=kind==='Vanity'?'suite basin':kind==='Basin'?'stand 67':''
       csv.push([room,kind,fx,fs,offset.toFixed(3),gap.toFixed(3),u,v,N/10,n/10,k/40,front,head,basin].join(','))
     }
     swing(true,u,v)
     swing(false,X,S)
   }
 }
}finally{useDoorCollision(null)}
assert.equal(csv.length,135)
const data=csv.join('\n')+'\n',file='docs/spaces/returns98.csv'
if(process.argv.includes('--write98'))writeFileSync(file,data)
assert.equal(readFileSync(file,'utf8'),data)
console.log(csv.length-1,'fixture tests and two-sided entrance checks passed')
