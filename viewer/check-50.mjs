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
 // Study 184. In the two four-berth rooms the walk turns between the stacks.
 const aisle=name.startsWith('Third-class cabin')?(a+b)/2:s
 assert(reaches(h*(l+.99),aisle,k),name+' inner floor missing from graph')
}
for(const station of [121,123,125,129,136,139.55,143,145])assert(!clear(0,-station,'E'))
assert(clear(-3.14,-139.55,'E'),'Guarded ladder opening')
for(const s of [138.79,140.47])assert(!clear(-3.14,-s,'E'),'Inspection rail')
console.log('Seven E Deck destinations connected, casing void and inspection rail preserved')

const counts={}
for(const [name,x,s,w,length,z,spec] of nav.aux50){
 counts[name]=(counts[name]??0)+1
 if(name==='AuxCondenser')assert(x>0&&spec.surface_ft2===3600)
 if(name==='AuxAir')assert.deepEqual(spec,{bore:17,stroke:15,steam:10})
 if(name==='AuxCirculator')assert.deepEqual(spec,{inlet:12,steam:8,stroke:9})
 if(name==='Quiggin')assert(x>0&&s>156&&spec.tons_per_day===60)
}
assert.deepEqual(counts,{AuxCondenser:1,AuxAir:1,AuxCirculator:1,SurfaceHeater:1,
 ContactHeater:1,Quiggin:3,EvaporatorFeed:1,OilCooler:2,CoolerPump:1})
// Compare nominal bases only. The heaters hang over the filters and entrance.
const bases=[...nav.aux49.map(([n,x,s,w,l,,z])=>[n,x,s,w,l,z]),
 ...nav.aux50.filter(v=>v[5]<2.1)].filter(v=>v[2]>120)
for(const [i,[name,x,s,w,l,z]] of bases.entries()){
 for(const [other,u,t,a,b] of bases.slice(i+1))
  assert(Math.abs(u-x)>=(w+a)/2||Math.abs(t-s)>=(l+b)/2,name+' overlaps '+other)
 if(s+l/2>137.84&&s-l/2<158.422&&Math.abs(x)-w/2<5.89&&Math.abs(x)+w/2>4.64)
  assert(z>=1.17,name+' fouls a wing shaft bearing')
}
for(const code of ['AUXCOND','HEATERS','EVAP','COOLERS']){
 const [,x,y,,,k]=views[shortcuts.indexOf(code)]
 assert(clear(x,y,k)&&reaches(x,-y,k),code)
}
console.log('12 plant assemblies, engine room base clearances and four connected viewpoints passed')
