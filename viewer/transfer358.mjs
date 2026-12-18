// Compare C Deck production coordinates with the 356 study without
// reassigning a single furnishing, light or access point in the model.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import './register344.mjs'
import {load323} from './load323.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH} from 'three-mesh-bvh'
import {nav,floor} from './walk.js'
import {walk323} from './walk323.js'

const root='output/c-deck-323/'
const read=file=>JSON.parse(readFileSync(root+file,'utf8'))
const data=read('trial.json')
assert.deepEqual(data,read('site/trial.json'),'Publish the comparison locally before checking it')
const {room,clear,set,doors}=walk323(data)
for(const d of Object.values(doors))set(d,1)
const round=n=>+n.toFixed(6)
const cabins=new Set(data.starts.map(([n])=>n))
const named=n=>Object.hasOwn(data.cells,n)
const lo=15.24,hi=88.45
const from=nav.fit28,to=data.fixtures
const schedule=(rows,name,kind)=>rows.flatMap(([n,k],i)=>n===name&&k===kind?[i]:[])

// The wall generator in candidate319.js follows the floor's actual
// lining steps even where a nominal cell ends at the previous breadth.
// Start with the complete, ordered chain of shell-side room edges.
const bands=[],lights=[],steps=[]
const breadth=s=>Math.max(...data.floor.filter(([a,,b])=>s>=a&&s<b).map(([,l,,r])=>Math.max(-l,r)))
for(const hand of [-1,1]){
 const edge=[]
 for(const [owner,p] of Object.entries(data.cells))for(const [i,[a,l]] of p.entries()){
   const [b,r]=p[(i+1)%p.length]
   if(l*hand<=12.5||l!==r||a===b)continue
   edge.push({owner,hand,a:Math.min(a,b),b:Math.max(a,b),nominal:Math.abs(l)})
 }
 edge.sort((p,q)=>p.a-q.a)
 assert.equal(edge[0].a,lo)
 assert.equal(edge.at(-1).b,hi)
 const knots=[...new Set(data.floor.flatMap(([a,,b])=>[a,b]))].sort((a,b)=>a-b)
 for(const [i,q] of edge.entries()){
   if(i)assert(Math.abs(q.a-edge[i-1].b)<1e-6,'Gap or overlap at '+q.owner)
   const breaks=[q.a,...knots.filter(s=>q.a<s&&s<q.b),q.b]
   for(let i=1;i<breaks.length;i++){
     const a=breaks[i-1],b=breaks[i],actual=breadth((a+b)/2)
     if(actual===q.nominal)continue
     const last=steps.at(-1)
     if(last?.owner===q.owner&&last.b===a&&last.actual===actual)last.b=b
     else steps.push({...q,a,b,actual})
   }
 }
 bands.push(...edge)
}

// Same hand, same station, same opening dimensions. Allow full 50 mm
// partition returns and the widest sill overhang from exterior/lights27.py.
for(const [index,p] of nav.cabinLights.entries()){
 const {s,hand,w}=p
 if(s<lo||s>=hi)continue
 const match=bands.filter(q=>q.hand===hand&&q.a<s&&s<q.b)
 assert.equal(match.length,1,'Unowned light '+index)
 const [{owner,a,b,nominal}]=match
 const margin=round(Math.min(s-a,b-s)-.05-w)
 assert(margin>0,'Recess into partition '+index)
 const sill=round(margin-.084)
 const trimEnds=sill<0?[(s-a-.05)*hand,(s-b+.05)*hand].map(round).sort((u,v)=>u-v):null
 // Trim axes reverse between sides. A breadth change can constrain a
 // sill even when both parts of the lining belong to the same room.
 const half=w+.084
 const [left,right]=(p.trimEnds??[-half,half]).map(t=>-t*hand).sort((u,v)=>u-v)
 const fitted=round(Math.min(s+Math.max(-half,left)-a,b-s-Math.min(half,right))-.05)
 assert(fitted>=0,'Existing sill enters a partition or return at '+s)
 const actual=breadth(s)
 const raw=room(hand*(actual-.05),s)??null
 assert.equal(room(hand*12.56,s),owner)
 assert.equal(raw,owner,'Missing owner at lining face '+index)
 lights.push({index,hand,s,lower:s<18,was:p.room,owner,a,b,nominal,actual,raw,
              margin,sill,fitted,oldTrim:p.trimEnds?.map(round)??null,trimEnds,
              hold:data.fronts.some(([n])=>n===owner)})
}

// Verify the glass that actually reaches the browser, independently of
// the labels. Each decoded vertex and triangle must belong to one pane.
const scene=await load323(file=>readFileSync(root+'site/'+file))
scene.updateMatrixWorld(true)
const glass=scene.getObjectByName('Study323_glass')
const {attributes:{position},index}=glass.geometry
const boxes=new Map(),ids=[]
for(let i=0;i<position.count;i++){
 const v=new Vector3().fromBufferAttribute(position,i).applyMatrix4(glass.matrixWorld)
 const match=lights.filter(l=>{
   const p=nav.cabinLights[l.index]
   return l.hand*v.x>12&&Math.abs(v.z-l.s)<=p.width/2+.002&&Math.abs(v.y-p.z)<=p.height/2+.002
 })
 assert.equal(match.length,1,'Unregistered vertex '+i)
 const [l]=match
 ids.push(l.index)
 if(!boxes.has(l.index))boxes.set(l.index,[v.clone(),v.clone()])
 const [min,max]=boxes.get(l.index)
 min.min(v)
 max.max(v)
}
for(let i=0;i<(index?.count??position.count);i+=3){
 const tri=[0,1,2].map(j=>ids[index?index.getX(i+j):i+j])
 assert.equal(new Set(tri).size,1,'Mixed pane triangle')
}
for(const l of lights){
 const p=nav.cabinLights[l.index]
 const [min,max]=boxes.get(l.index)
 const c=min.clone().lerp(max,.5)
 l.glass=[c.x,c.z,c.y,max.z-min.z,max.y-min.y].map(round)
 assert(Math.hypot(c.y-p.z,c.z-p.s)<.002,'Moved centre '+l.index)
 assert(Math.max(Math.abs(l.glass[3]-p.width),Math.abs(l.glass[4]-p.height))<.01,'Changed light '+l.index)
}
console.log(lights.length,'decoded panes,',lights.filter(l=>l.was!==l.owner).length,'owner changes,',
            lights.filter(l=>l.raw!==l.owner).length,'nominal gaps,',lights.filter(l=>l.hold).length,'closed branches')
assert.equal(steps.length,0,'Room extent differs from the floor profile')
const clips=lights.filter(l=>l.trimEnds)
assert.deepEqual(clips.map(l=>[l.hand,l.s]),[[1,60.1]])
assert(clips[0].fitted===0,'Check the original forward trim at 60.10 m')
console.log('Smallest full and fitted sill margins in metres',Math.min(...lights.map(l=>l.sill)),Math.min(...lights.map(l=>l.fitted)))

// Test the full plan footprint. A centre can survive while a bed end
// crosses a partition. A re-entrant corner can miss all four probes.
function inCell([n,,x,s,w,d],pad=0){
 pad-=1e-7 // Include contact at the requested envelope to sub-micrometre accuracy.
 const l=x-w/2-pad,r=x+w/2+pad,a=s-d/2-pad,b=s+d/2+pad
 for(const u of [l,r])for(const v of [a,b])if(room(u,v)!==n)return false
 const poly=data.cells[n]
 return !poly.some(([v,u],i)=>{
   const [V,U]=poly[(i+1)%poly.length]
   let lo=0,hi=1
   for(const [start,end,min,max] of [[v,V,a,b],[u,U,l,r]]){
     if(start===end){
       if(start<=min||start>=max)return false
       continue
     }
     const t=(min-start)/(end-start),z=(max-start)/(end-start)
     lo=Math.max(lo,Math.min(t,z))
     hi=Math.min(hi,Math.max(t,z))
   }
   return hi>lo
 })
}
const old=from.flatMap((row,index)=>{
 const [owner,kind,x,s,,d]=row
 if(!named(owner)&&!(s+d/2>lo&&s-d/2<hi))return []
 const at=room(x,s)??null
 const status=!named(owner)?'outside register':at!==owner?'centre':!inCell(row)?'footprint':!inCell(row,.05)?'wall allowance':'fits envelope'
 return [{index,owner,kind,at,status}]
})
const fittings=[]
const byOwner=new Set([...old.map(o=>o.owner),...to.map(([n])=>n)])
// Retain the room and function. Multiple like fixtures stay a group.
// In particular never assign a washstand to the nearest cabin by distance.
for(const owner of byOwner){
 const kinds=new Set([...from,...to].filter(([n])=>n===owner).map(([,k])=>k))
 for(const kind of kinds){
   const before=schedule(from,owner,kind).filter(i=>old.some(o=>o.index===i))
   const after=schedule(to,owner,kind)
   if(!before.length&&!after.length)continue
   const status=!before.length?'add':!after.length?'review old':
                before.length!==after.length?'change count':before.length===1?'pair':'group'
   fittings.push({owner,kind,before,after,status})
 }
}
const starts=nav.cabinStarts.flatMap(([owner,x,s])=>{
 if(!cabins.has(owner))return []
 return [{owner,wrong:room(x,s)!==owner,blocked:!clear(x,s)}]
})
// In fit28.loose the first Bed of an eligible room carries the folded
// berth. Keep this link when matching two like lower beds. The five
// exceptions follow the prints documented in 352 and 356.
const twins=['C-97','C-103','C-105','C-107','C-114']
const beds=[]
const describe=(rows,owner,upper)=>{
 const ids=schedule(rows,owner,'Bed')
 assert(!upper||ids.length)
 return {lower:ids,upper,mount:upper?ids[0]:null}
}
for(const owner of cabins){
 const upper=nav.pullman.includes(owner)?'optional':nav.upper29.includes(owner)?'usual':null
 const replace=twins.includes(owner)
 const before=describe(from,owner,upper)
 const after=describe(to,owner,replace?null:upper)
 if(replace)assert(upper==='optional'&&before.lower.length===1&&after.lower.length===2,owner)
 else assert.equal(before.lower.length,after.lower.length,owner)
 const bed={owner,before,after}
 if(after.upper){
   const a=from[before.mount],b=to[after.mount]
   bed.mountShift=round(Math.hypot(a[2]-b[2],a[3]-b[3]))
   bed.mountRotated=a[6]!==b[6]||a[7]!==b[7]
 }
 beds.push(bed)
}
// Reproduce the package and group decisions in exterior/fit28.py and
// exterior/skin.py inside this interval. Presses stay with the parent.
function target([,kind,x,s]){
 assert(s>=lo&&s<128)
 const zone=s<65?'bridge':'amidships'
 if(kind==='Press')return zone+'.Accommodation.Press.C'
 return 'room-'+zone+'-'+Math.floor(s/16)+'.Cabin.'+Math.floor(s/8)+'.'+(x<0?'P':'S')
}
const sourcePanels=new Map()
const files=new Set(beds.flatMap(b=>b.before.lower.map(i=>target(from[i]).split('.')[0])))
for(const file of files){
 const raw=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(m=>{
   const name=m.userData.name
   if(m.isMesh&&name?.includes('.Cabin.')&&name.endsWith('.deck')){
     sourcePanels.set(name,{bvh:new MeshBVH(m.geometry),inverse:m.matrixWorld.clone().invert()})
   }
 })
}

// Check the folded boards in the actual browser files. Probe all eight
// corners of the fit28.loose board in the same orthonormal basis as
// fittings.Parts. A nominal first Bed alone does not prove it exported.
const panels=['port','starboard'].map(hand=>{
 const mesh=scene.getObjectByName('Fitted323_'+hand+'_deck')
 return {bvh:new MeshBVH(mesh.geometry),inverse:mesh.matrixWorld.clone().invert()}
})
function framePresent(row,live,upper){
 const [,,x,s,w,d,sign,axis]=row
 const length=axis?w:d,depth=axis?d:w
 const [dx,ds]=axis?[sign,0]:[0,sign]
 const {bvh,inverse}=live?sourcePanels.get(target(row)+'.deck'):panels[x<0?0:1]
 const [L,D,offset,heights]=upper?[length-.035,.092,-depth/2+.056,[1.233,1.923]]:[length-.06,depth-.06,0,[.21,.34]]
 for(const i of [-1,1])for(const j of [-1,1])for(const h of heights){
   const u=i*L/2,v=offset+j*D/2
   const corner=new Vector3(x+dx*u+ds*v,floor(x,-s,'C')+h,s+ds*u-dx*v).applyMatrix4(inverse)
   if(!bvh.closestPointToPoint(corner,{},0,.001))return false
 }
 return true
}
for(const bed of beds){
 for(const [part,rows] of [[bed.before,from],[bed.after,to]]){
   for(const i of part.lower)assert(framePresent(rows[i],rows===from,false),bed.owner+' lower '+i)
   const found=part.lower.filter(i=>framePresent(rows[i],rows===from,true))
   assert.deepEqual(found,part.upper?[part.mount]:[],bed.owner)
 }
}
const count=(rows,key)=>rows.reduce((d,row)=>{const k=row[key];d[k]=(d[k]??0)+1;return d},{})
// One principal leaf and one original washstand per numbered room.
// Keep secondary doors and all other passage links in register344.
const {moved}=read('register344.json')
for(const bed of beds){
 const n=bed.owner
 const entries=nav.roomDoors.filter(q=>q[4]===n)
 assert.equal(entries.length,1,n)
 const [[deck,s,x,w,,axis]]=entries
 assert.equal(deck,'C')
 const references=moved.filter(q=>Math.hypot(q.was[0]-s,q.was[1]-x)<1e-5)
 assert.equal(references.length,1,n)
 const [entry]=references
 assert(entry.next.includes(n)&&entry.leaf,n)
 const leaf=nav.leaves.filter(q=>q.label===n)
 assert.equal(leaf.length,1,n)
 assert(Math.hypot(leaf[0].s-s,leaf[0].x-x)<.001,n)
 bed.door={id:entry.id,shift:entry.shift,axisChange:axis!==entry.axis,openingChange:Math.abs(w-entry.width)>.001}
 const wash=nav.washstands67.filter(([owner])=>owner===n)
 assert.equal(wash.length,1,n)
 const [[,u,v]]=wash
 const [i]=schedule(from,n,'Basin')
 assert(Math.hypot(from[i][2]-u,from[i][3]-v)<.001,n)
 bed.wash={before:i,after:schedule(to,n,'Basin')}
}
const heaters=nav.heaters183.filter(([name])=>cabins.has(name)).map(([name,x,s])=>({
 name,x,s,at:room(x,s),obstacle:nav.obstacles.findIndex(([deck,a,b,l,r])=>
    deck==='C'&&Math.abs(a-s+.15)+Math.abs(b-s-.15)+Math.abs(l-x+.077)+Math.abs(r-x-.077)<.0001)
}))
assert(heaters.every(q=>q.obstacle>=0))
const returns=['C-40','C-42','C-44','C-46'].map(name=>{
 const [i]=schedule(to,name,'Bed')
 const [,,x,s,,d,sign,axis]=to[i]
 const a=Math.min(...data.cells[name].map(([s])=>s))
 return {name,vertices:data.cells[name].length,x,sign,axis,fore:round(s-d/2-a-.05)}
})

// Check that the handoff covers each source and destination row once.
// File membership is useful for staging. It does not prove that a new
// fixture and an old one are the same historical object.
const ascending=(a,b)=>a-b
assert.deepEqual(fittings.flatMap(q=>q.before).sort(ascending),old.map(q=>q.index))
assert.deepEqual(fittings.flatMap(q=>q.after).sort(ascending),to.map((q,i)=>i))
const references=(rows,ids)=>ids.map(index=>({index,row:rows[index],group:target(rows[index])}))
for(const group of fittings){
 group.before=references(from,group.before)
 group.after=references(to,group.after)
}
const pairs=fittings.filter(f=>f.status==='pair')
const stream=pairs.filter(({before:[a],after:[b]})=>a.group.split('.')[0]!==b.group.split('.')[0])
const sameStart=starts.filter(o=>!o.wrong&&!o.blocked)
const next=old.filter(o=>o.owner==='C-111'||o.owner==='C-118')
const bathEnd=data.cells['Centre bath behind casing'][1][0]
for(const o of next){
 const [,,x,s,w,d]=from[o.index]
 assert(Math.abs(x)+w/2<3.05)
 o.gap=round(s-d/2-bathEnd-.05)
 assert(o.gap>=0)
}
assert.equal(next.length,6)
assert.equal(heaters.length,2)
assert.equal(starts.length,79)
assert.equal(beds.length,79)
assert.equal(lights.length,83)
assert.equal(to.length,525)
assert.deepEqual(beds.filter(b=>b.door.axisChange).map(b=>b.owner),['C-39'])
assert.deepEqual(beds.filter(b=>b.door.openingChange).map(b=>b.owner).sort(),['C-105','C-107','C-114'])
const summary={
 oldEnvelope:count(old,'status'),groups:count(fittings,'status'),repack:stream.length,
 startsToReplace:starts.length-sameStart.length,heatersToReview:heaters.length,
 oldLower:beds.flatMap(b=>b.before.lower).length,newLower:beds.flatMap(b=>b.after.lower).length,
 oldUpper:count(beds.map(b=>b.before),'upper'),newUpper:count(beds.map(b=>b.after),'upper'),
 shiftedMounts:beds.filter(b=>b.mountShift>=1).length,rotatedMounts:beds.filter(b=>b.mountRotated).length,
 washstands:count(beds.map(b=>({qty:b.wash.after.length})),'qty'),
 oldTrim:lights.filter(l=>l.oldTrim).length,newTrim:lights.filter(l=>l.trimEnds).length
}
console.log(summary)
writeFileSync(root+'transfer358.json',JSON.stringify({summary,lights,steps,starts,beds,heaters,returns,old,fittings},null,2)+'\n')

// Reviewable snapshots. Ordinary checks only write under output/.
function snapshot(file,header,rows){
 const text=[header,...rows].map(row=>row.map(value=>{
   const s=String(value)
   return /[",\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s
 }).join(',')).join('\n')+'\n'
 const path='docs/spaces/'+file+'.csv'
 if(process.argv.includes('--write'))writeFileSync(path,text)
 else assert.equal(readFileSync(path,'utf8'),text,'Review and regenerate '+path)
}
snapshot('lights358',['side','s_m','old_owner','trial_owner','full_sill_margin_mm','fitted_margin_mm','old_trim','review'],
 lights.map(l=>[l.hand<0?'port':'starboard',l.s,l.was,l.owner,round(l.sill*1000),round(l.fitted*1000),l.oldTrim?'limited':'full',
 [l.lower?'low':'',l.hold?'locker':'',l.trimEnds?'trim':''].filter(Boolean).join('+')]))
const layout=(rows,ids)=>ids.map(i=>{
 const [,,,,w,d]=rows[i]
 return Math.round(1000*Math.max(w,d))+'x'+Math.round(1000*Math.min(w,d))
}).join('+')
beds.sort((a,b)=>+a.owner.slice(2)-b.owner.slice(2))
snapshot('berths358',['owner','entry','shift_m','old_lower_mm','old_upper','trial_lower_mm','trial_upper','mount_shift_m','hand_or_axis_changed','trial_basins','old_start'],
 beds.map(b=>{
   const start=starts.find(q=>q.owner===b.owner)
   return [b.owner,b.door.id,b.door.shift,layout(from,b.before.lower),b.before.upper??'',
           layout(to,b.after.lower),b.after.upper??'',b.mountShift??'',
           b.mountRotated===undefined?'':b.mountRotated?'yes':'no',b.wash.after.length,
           [start.wrong?'wrong room':'',start.blocked?'blocked':''].filter(Boolean).join('+')||'clear']
 }))
