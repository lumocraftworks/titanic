import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,floor,nav,q,shortcuts,views,zone} from './walk.js'
const p=q.publicA
assert.equal(nav.publicA.length,10)
const manifest=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const rooms=new Map(manifest.spaces.map(o=>[o.id,o]))
for(const [level,s,x,width,name,axis] of nav.publicA){
 const link=manifest.links.find(l=>l.name===name&&l.kind==='threshold'&&l.points[0][0]===level)
 assert.deepEqual(link.points,[[level,s,x]])
 assert.equal(link.width,width)
 assert.equal(link.spaces.length,2)
 for(const id of link.spaces)assert(['R','P'].includes(rooms.get(id).kind))
 for(const t of [-1,0,1]){
   const u=t*(width/2-.38)
   assert(clear(x+(axis==='s'?u:0),-s+(axis==='x'?u:0),level),name)
 }
}
const cage=manifest.spaces.find(o=>o.deck==='A'&&o.name.startsWith('Verandah')&&o.name.endsWith('starboard'))
assert(cage)
assert(!manifest.links.some(l=>l.spaces.includes(cage.id)&&l.spaces.some(id=>/smoking room/i.test(rooms.get(id).name))))
for(const [x,s] of [[5.6,q.court[0]],[-6,p.forward[4]],[4.12,109.9],[0,p.ventEnd-.5],[0,p.bookcase+.5]])
 assert(!clear(x,-s,'A'))
assert(Math.abs(floor(-6,-78,'A')-floor(6,-78,'A')-p.alcoveStep)<1e-6)
for(const [kind,x,s] of nav.salon)assert(!clear(x,-s,'A'),kind+' at '+x+','+s)
// Verify walk access to each start on a 10 cm lattice restricted to the
// house. An exterior detour cannot mask an isolated lounge or landing.
const queue=[[41,582]],seen=new Set(),reachable=new Set()
for(let i=0;i<queue.length;i++){
 const [u,v]=queue[i],x=u/10,s=v/10
 if(v<565||v>1620||Math.abs(u)>78||(v>=597&&v<881&&u>50)||(v>=1059&&v<1290&&u< -48)||seen.has(u+':'+v))continue
 seen.add(u+':'+v)
 if(!clear(x,-s,'A'))continue
 reachable.add(u+':'+v)
 queue.push([u+1,v],[u-1,v],[u,v+1],[u,v-1])
}
for(let i=1;i<=10;i++){
 const [name,x,y,,,level]=views[shortcuts.indexOf('A'+i)]
 assert.equal(level,'A')
 assert(clear(x,y,level)&&zone(x,y,level).includes('A Deck'),name)
 assert(reachable.has(Math.round(x*10)+':'+Math.round(-y*10)),name)
}
console.log('Both Grand approaches, ten thresholds and viewpoints,',nav.salon.length,'furnishings and columns passed')
