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
 return deck==='C'&&s>=15.24&&s<=79.3&&!trial.links[l.id]
}).map(({id,name,kind,points:[[deck,s,x]]})=>({
 id,name,kind,s,x,at:room(x,s)??null,clear:clear(x,s)
}))
const selected=n=>Object.hasOwn(trial.cells,n)
const starts=nav.cabinStarts.filter(([name])=>selected(name)).map(([name,x,s])=>({
 name,x,s,at:room(x,s)??null,clear:clear(x,s)
}))
const misplaced=nav.fit28.filter(([name])=>selected(name)).filter(([name,k,x,s])=>room(x,s)!==name)
const result={moved,added,others,starts,misplaced}
writeFileSync(root+'register344.json',JSON.stringify(result,null,2)+'\n')
console.log(moved.length,'mapped links,',added.length,'trial openings,',others.length,'additional links in the C register interval')
console.log(moved.filter(q=>q.shift>.001).length,'centres move more than 1 mm,',moved.filter(q=>q.shift>=1).length,'at least 1 m')
console.log(starts.length,'existing cabin starts,',starts.filter(q=>q.at!==q.name).length,'in a different space,',starts.filter(q=>!q.clear).length,'blocked even with doors open')
console.log(misplaced.length,'of',nav.fit28.filter(([n])=>selected(n)).length,'production fitting centres outside their named trial spaces')
