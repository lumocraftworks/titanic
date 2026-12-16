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
