import assert from 'node:assert/strict'
import {nav,views,shortcuts,zone,clear} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const first=graph.findIndex(([x,s,k])=>k==='E'&&Math.hypot(x+57.8,s-1481)<6)
assert(first>=0)
const network=new Set([first])
for(const i of network)for(const j of graph[i].slice(4))network.add(j)
const reaches=(x,s,k)=>graph.some(([a,b,t],i)=>network.has(i)&&t===k&&Math.hypot(a/10-x,b/10-s)<.56)
assert.equal(nav.casing50.length,7)
for(const [name,h,a,b,l,r,s,ref] of nav.casing50){
 const [label,x,y,,,k]=views.find(v=>v[0]==='E Deck · '+name+' · inferred')
 assert(clear(x,y,k)&&zone(x,y,k)===label,name)
 const link=atlas.links.find(o=>o.name===name&&o.kind==='door'&&o.points[0][3]==='E')
 assert.equal(link.points[0][2],h*r)
 assert.equal(link.points[0][1],s)
 assert(reaches(x,-y,k),name+' disconnected from working passage')
 assert(reaches(h*(l+.99),s,k),name+' inner floor missing from graph')
}
for(const station of [121,123,125,129,136,139.55,143,145])assert(!clear(0,-station,'E'))
assert(!clear(-3.14,-139.55,'E'),'Inspection rail')
console.log('Seven E Deck destinations connected, casing void and inspection rail preserved')
