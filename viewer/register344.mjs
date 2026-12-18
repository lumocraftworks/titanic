// Read-only comparison of the C trial against the current explorer.
// Requires the regular navigation export plus viewer/study323.mjs.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {walk323} from './walk323.js'
import {nav} from './walk.js'

const root='output/c-deck-323/'
const json=p=>JSON.parse(readFileSync(p,'utf8'))
const trial=json(root+'trial.json'),atlas=json('docs/spaces/manifest.json')
const links=new Map(atlas.links.map(l=>[l.id,l]))
const names=new Map(atlas.spaces.map(q=>[q.id,q.name]))
const {room,clear,doors,set}=walk323(trial)
for(const d of Object.values(doors))set(d,1)
const moved=[],added=[]
for(const [id,[s,x,axis,width]] of Object.entries(trial.links)){
 const dx=axis==='x'?.17:0,ds=axis==='s'?.17:0
 const next=[room(x-dx,s-ds),room(x+dx,s+ds)]
 assert(next[0]&&next[1]&&next[0]!==next[1],id+' must connect distinct spaces')
 const link=links.get(id)
 const proposal={id,s,x,width,axis,leaf:!!doors[id],next}
 if(!link){
   assert(id.startsWith('T'))
   added.push(proposal)
   continue
 }
 const [[deck,a,b]]=link.points
 assert.equal(deck,'C')
 assert.equal(link.points.length,1)
 const shift=+Math.hypot(s-a,x-b).toFixed(4)
 const before=link.spaces.map(id=>names.get(id))
 moved.push({...proposal,source:link.spaces,before,was:[a,b,link.width],shift})
}
// Other atlas links can touch a trial wall without being part of the
// drawing. A lift centre or a shell face is not a walk destination.
const others=atlas.links.filter(l=>{
 const [deck,s]=l.points[0]
 return deck==='C'&&s>=15.24&&s<88.45&&!trial.links[l.id]
}).map(({id,name,kind,points:[[deck,s,x]]})=>({
 id,name,kind,s,x,at:room(x,s)??null,clear:clear(x,s)
}))
const selected=n=>Object.hasOwn(trial.cells,n)
const replacements=new Map(trial.starts.map(([n,...v])=>[n,v]))
const starts=nav.cabinStarts.filter(([name])=>selected(name)).map(([name,x,s])=>({
 name,x,s,at:room(x,s)??null,clear:clear(x,s),replacement:replacements.get(name)
}))
const misplaced=nav.fit28.filter(([name])=>selected(name)).filter(([name,k,x,s])=>room(x,s)!==name)
// On the comparison, crossing locations move together with both
// adjoining spaces. Retain the currently valid live X1140 until cutover.
for(const id of ['X338','X339','X1140','X1234','X595','X642']){
 const {s,x,leaf,was}=moved.find(q=>q.id===id)
 assert(!leaf&&clear(x,s),id+' must be an open crossing')
 if(['X1140','X1234'].includes(id))assert(!clear(was[1],was[0]),id+' old edge requires review')
}
// The bath and station doors change neighbours as well as position.
// Keep them separate from the two open ends of the cross passage.
for(const [id,first,second] of [
 ['X620','First-class cross passage','Port bath by C-114'],
 ['X635','First-class cross passage','Starboard bath by C-107'],
 ['X621','Port bath approach','Port bath service'],
 ['X594','Stewardess station','First-class cross passage'],
 ['X622','Starboard ladies lavatory','First-class cross passage']
]){
 const match=moved.find(q=>q.id===id)
 assert(match.leaf)
 assert.deepEqual(match.next,[first,second],id)
}
assert.deepEqual(others.map(q=>q.id).sort(),['X055','X056','X057','X1014','X132','X136','X140','X980'])
// Standing points for checking the stair and lift bank. These are
// beside the structures, not replacement coordinates for the flights.
for(const q of others.filter(q=>['flight','lift'].includes(q.kind))){
 const x=q.kind==='lift'||q.id==='X055'?q.x:Math.sign(q.x)*4
 const s=q.kind==='lift'?52.69:q.s
 assert(clear(x,s)&&room(x,s)==='Forward Grand and lifts',q.id)
 q.inspection=[x,s]
}
for(const id of ['X980','X1014']){
 const {s,x}=others.find(q=>q.id===id)
 const end=trial.fronts.find(([,a,b,u])=>s>a&&s<b&&u*x>0)
 assert(end&&Math.abs(x)>=Math.abs(end[3]),id+' expected near a closed branch end')
}
for(const {name,replacement} of starts){
 const [x,s]=replacement
 assert(clear(x,s)&&room(x,s)===name,'Invalid replacement start '+name)
}
const result={moved,added,others,starts,misplaced}
writeFileSync(root+'register344.json',JSON.stringify(result,null,2)+'\n')
console.log(moved.length,'mapped links,',added.length,'trial openings,',others.length,'additional links in the C register interval')
console.log(moved.filter(q=>q.shift>.001).length,'centres move more than 1 mm,',moved.filter(q=>q.shift>=1).length,'at least 1 m')
console.log(starts.length,'existing cabin starts,',starts.filter(q=>q.at!==q.name).length,'in a different space,',starts.filter(q=>!q.clear).length,'blocked even with doors open')
console.log(misplaced.length,'of',nav.fit28.filter(([n])=>selected(n)).length,'production fitting centres outside their named trial spaces')
