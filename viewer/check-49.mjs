import assert from 'node:assert/strict'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {nav,views,shortcuts,clear} from './walk.js'

const start=graph.findIndex(([x,s,k])=>k==='E'&&Math.hypot(x+57.8,s-1481)<6)
assert(start>=0)
const connected=new Set([start])
for(const i of connected)for(const j of graph[i].slice(4))connected.add(j)
function reaches(x,s,k,name){
 assert(graph.some(([u,v,l],i)=>l===k&&connected.has(i)&&Math.hypot(u/10-x,v/10-s)<.57),name)
}
for(const key of ['WORKSHOP','OILSTORE','SHOPSTAIR','OILSTAIR','BAGS','FPERM']){
 const [name,x,y,,,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k),key)
 reaches(x,-y,k,name)
}
for(const [k,a,b,l,r,label] of nav.lowerRooms){
 if((k==='f'&&a>=22.17&&b<=38.64&&l>0)||(k==='g'&&label.includes('baggage')&&l>0))
  assert(graph.some(([x,s,t],i)=>connected.has(i)&&t===k&&x/10>l&&x/10<r&&s/10>a&&s/10<b),label)
}
for(const id of ['X194','X283','X890','X1499','X1500']){
 const link=atlas.links.find(l=>l.id===id)
 assert(link.grade.includes('inferred'))
 for(const [,s,x,k] of link.points)reaches(x,s,k,id)
}
assert(!clear(0,-25,'f'))
assert(!clear(4.43,-22.1764,'f'))
console.log('Both G workshops, baggage, starboard berths and five access records joined to E')

// Verify exported inspection inventory independently of the provenance notes.
// Bores and strokes are nominal inches, positions and footprints are metres.
const counts={}
for(const [i,[name,x,s,w,h,d]] of nav.aux49.entries()){
 counts[name]=(counts[name]??0)+1
 assert(!clear(x,-s,'ER'),name+' can be walked through')
 for(const [other,u,v,W,H] of nav.aux49.slice(i+1)){
   assert(Math.abs(x-u)>=(w+W)/2||Math.abs(s-v)>=(h+H)/2,name+' overlaps '+other)
 }
 if(name==='Circulator')assert.deepEqual(d,{impeller:63,bore:29,stroke:15,bilge:18})
 if(name==='DualAir')assert.deepEqual(d,{bore:36,stroke:21})
 if(name==='MainFeed')assert.deepEqual(d,{bore:14,stroke:28,steam:19})
 if(name==='Hotwell')assert.deepEqual(d,{bore:14,stroke:24,steam:14})
}
assert.deepEqual(counts,{MainFeed:8,Hotwell:4,FeedFilter:4,ControlTank:2,FeedTank:2,
 Circulator:4,DualAir:4,BallastBilge:5,Bilge:3,AshEjector:10})
for(const side of [-1,1]){
 for(const label of ['DualAir','Circulator'])
   assert.equal(nav.aux49.filter(([n,x])=>n===label&&Math.sign(x)===side).length,2)
}
for(const [n,a,b] of nav.boilerBanks)
 assert.equal(nav.aux49.filter(([name,,s])=>name==='AshEjector'&&(n===4?a-1.07<s&&s<a:b<s&&s<b+1.07)).length,n===1?0:2)
for(const key of ['CIRCULATOR','AIRPUMP','FEEDPUMP','ASH','ASH588']){
 const [,x,y,,,k]=views[shortcuts.indexOf(key)]
 assert(clear(x,y,k),key)
 reaches(x,-y,k,key)
}
console.log('46 auxiliary equipment positions and five inspection viewpoints passed')
