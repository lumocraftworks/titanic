// Group registered components only where studies or paired meshes establish a link.
// Never merge two levels by station alone. The same station may carry several lights.
import assert from 'node:assert/strict'
import survey from '../exterior/ports244.json' with {type:'json'}
import de from '../exterior/ports245.json' with {type:'json'}
import fg from '../exterior/ports246.json' with {type:'json'}
import ends from '../exterior/ports247.json' with {type:'json'}
import de250 from '../exterior/ports250.json' with {type:'json'}
import e259 from '../exterior/ports259.json' with {type:'json'}
import fg260 from '../exterior/ports260.json' with {type:'json'}
import e263 from '../exterior/ports263.json' with {type:'json'}
import fg264 from '../exterior/ports264.json' with {type:'json'}
import fg255 from '../exterior/ports255.json' with {type:'json'}
import fg251 from '../exterior/ports251.json' with {type:'json'}
import controls from '../exterior/controls.json' with {type:'json'}
function disposition(note){
 if(note==='clear'||note==='lining13.463')return 'Recessed through port'
 if(note==='waterline')return 'Draft conflict'
 if(note.includes('UpperSide'))return 'Upper plating pending'
 if(note.includes('shell.chalk'))return 'Lining conflict'
 assert.equal(note,'stern.Scuttles.port')
 return 'Stern frame review'
}
export function windows233(rows){
 const pending=new Map(survey.map(([side,s,z,,band,note])=>[[side,s,z,band].join(),z<controls.water?'Draft conflict':disposition(note)]))
 for(const [side,s,z,,band] of [...de,...fg,...de250,...fg251,...fg255,...e259,...fg260,...e263,...fg264,...ends]){
   const key=[side,s,z,band].join()
   const old=pending.get(key)
   assert(['Lining conflict','Upper plating pending','Stern frame review'].includes(old),key)
   pending.set(key,old==='Lining conflict'?'Lining opened':old==='Upper plating pending'?'Upper plate opened':'Stern port opened')
 }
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
   if(a.type==='profile mark'){
     // The measured ring is centred at 92.06 m. Keep its original survey ID.
     const ring=a.mesh==='shell.LoadMark.chalk'
     assert.equal(a.s,ring?92.06:140.35)
     const key=[Math.sign(a.x),ring?91.5:140.35,ring?-13.946:-14.267,a.band].join()
     assert.equal(pending.get(key),'Draft conflict')
     pending.delete(key)
     status=ring?'Load line':'Unidentified hull mark'
   }
   else if(a.type==='surface'){
     status='Screened through port'
     if(!screened.has(id)&&members.length===1){
       const key=[Math.sign(a.x),a.s,a.z,a.band].join()
       status=pending.get(key)
       assert(pending.delete(key),key)
     }
   }
   else if(a.type==='through'||a.mesh==='shell.B.Window.pane')status='Through opening tested'
   else if(a.mesh==='shell.GrandEntrance.glass'||a.type==='A paired face'||a.mesh==='shell.Verandah.glass'||a.mesh==='shell.Sash.pane'||a.type==='A bevel or flat')status='Sightline tested'
   else if(members.some(b=>b.type==='A inner'))status='Frame alignment tested'
   else if(a.type==='B bay'&&members.some(b=>b.mesh==='shell.InnerLight.glass'))status='Partition conflict'
   else if(a.mesh==='shell.Saloon.glass'&&a.side==='port'&&a.s<70)status='Service backing'
   else if(a.type==='open frame'||a.type==='suppressed'||a.type==='counter recess')status=a.type
   else if(links.has(id))status='Shared inner screen'
   else if(a.tests)status='Partial probes'
   const record={id,status,members:members.map(b=>b.id),links:links.get(id)??[]}
   for(const b of members)data.set(b.id,record)
 }
 assert.equal(pending.size,0)
 return data
}
