// Group registered components only where studies or paired meshes establish a link.
// Never merge two levels by station alone. The same station may carry several lights.
import assert from 'node:assert/strict'
export function windows233(rows){
 const lights=rows.map(([band,side,S,X,Z,w,h,,mesh,type,tests],i)=>({
   id:i+1,band,side,s:+S,x:+X,z:+Z,w:+w,h:+h,mesh,type,tests
 }))
 const primary=new Map(),links=new Map()
 for(const a of lights){
   function attach(filter){
     const candidates=lights.filter(b=>a!==b&&a.side===b.side&&filter(b))
     assert.equal(candidates.length,1,'Ambiguous window '+a.id)
     const b=candidates[0]
     primary.set(a.id,b.id)
     return b
   }
   const at=b=>a.s===b.s
   if(a.type==='A inner'){
     const b=attach(b=>at(b)&&/^shell\.(Saloon|Reading|Lounge)\.glass$/.test(b.mesh))
     assert(a.h===b.h&&a.w===b.w&&Math.abs(a.z-b.z)<.002,a.id)
   }else if(a.type==='A paired face'){
     const b=attach(b=>a.mesh===b.mesh&&Math.abs(Math.hypot(a.x-b.x,a.s-b.s)-.064)<.002)
     primary.set(a.id,Math.min(a.id,b.id))
   }else if(a.type==='B inner'||a.mesh==='shell.InnerLight.glass'){
     attach(b=>at(b)&&b.type==='B bay')
   }else if(a.type==='single aligned'){
     attach(b=>at(b)&&b.type==='surface'&&Math.abs(a.z-b.z)<.002)
   }else if(a.type==='stacked pair'){
     const pair=lights.filter(b=>b.side===a.side&&b.type==='surface'&&Math.abs(a.s-b.s)<.062&&Math.abs(a.z-b.z)<.65)
     assert.equal(pair.length,2,a.id)
     links.set(a.id,pair.map(b=>b.id))
   }
 }
 const grouped=new Map()
 for(const a of lights){
   const id=primary.get(a.id)??a.id
   if(!grouped.has(id))grouped.set(id,[])
   grouped.get(id).push(a)
 }
 const screened=new Set([...links.values()].flat())
 const data=new Map()
 for(const [id,members] of grouped){
   const a=lights[id-1]
   let status='Component review'
   if(a.type==='surface')status=screened.has(id)||members.length>1?'Screened through port':'Hull cut pending'
   else if(a.type==='through'||a.mesh==='shell.B.Window.pane')status='Through opening tested'
   else if(a.type==='A paired face'||a.mesh==='shell.Verandah.glass'||a.mesh==='shell.Sash.pane'||a.type==='A bevel or flat')status='Sightline tested'
   else if(members.some(b=>b.type==='A inner'))status='Frame alignment tested'
   else if(a.type==='B bay'&&members.some(b=>b.mesh==='shell.InnerLight.glass'))status='Partition conflict'
   else if(a.mesh==='shell.Saloon.glass'&&a.side==='port'&&a.s<70)status='Service backing'
   else if(a.type==='open frame'||a.type==='suppressed'||a.type==='counter recess')status=a.type
   else if(links.has(id))status='Shared inner screen'
   else if(a.tests)status='Partial probes'
   const record={id,status,members:members.map(b=>b.id),links:links.get(id)??[]}
   for(const b of members)data.set(b.id,record)
 }
 return data
}
