import {inRoom} from './returns427.mjs'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {nav,views,shortcuts,clear} from './walk.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const rows=name=>readFileSync('docs/spaces/'+name+'.csv','utf8').trim().split('\n').slice(1).map(l=>l.split(','))
const levels=new Map()
for(const [i,[x,s,k]] of graph.entries()){
 if(!levels.has(k))levels.set(k,[])
 levels.get(k).push([i,x/10,s/10])
}
function nearest([x,s,k]){
 let gap=Infinity,node
 for(const [i,u,v] of levels.get(k)||[]){
   const r=Math.hypot(x-u,s-v)
   if(r<gap){gap=r;node=i}
 }
 return [node,gap]
}
function tree(root,allowed){
 const path=new Map([[root,null]]),queue=[root]
 for(const i of queue)for(const j of graph[i].slice(4))if(!path.has(j)){
   if(allowed&&!allowed.includes(graph[j][2]))continue
   assert(graph[j].slice(4).includes(i))
   path.set(j,i)
   queue.push(j)
 }
 return path
}
function view(id){
 const [,x,y,,,k]=views[shortcuts.indexOf(id)]
 return [x,-y,k]
}
// Each endpoint must be an actual sample. Never connect across a bulkhead
// by adding a graph edge from a nearby camera or an escape illustration.
const anchors={
 Boat:[8.9,58.4,'T'],GrandA:[-.8,62.0,'A'],Reception:[.8,62.0,'d'],
 Port:[-11.9,35.9,'A'],Starboard:[11.9,35.9,'A'],Bow:[-.65,-30.85,'W'],
 Stern:[1.2,211,'P'],Scotland:[-5.8,17,'E'],Wash:[-5.8,145.4,'E'],Forward:[-.9,-11.3,'E'],Crew:[-.3,-11.3,'g'],
 Engine:[-1,139.6,'ER'],Shaft:[2.3,186.7,'ER'],After:[1.2,199.3,'ER'],
 'C-41':[-.6,20,'C'],'C-76':[-10.7,100.3,'C']
}
const csv=['from,to,start_x,start_s,start_level,end_x,end_s,end_level,edges,levels,scope']
const cache=new Map()
function journey(a,b,scope='survey'){
 const anchor=id=>{
   const point=anchors[id]??view(id)
   const [i,gap]=nearest(point)
   assert(gap<.08,id+' '+gap)
   return i
 }
 const start=anchor(a),end=anchor(b)
 const allowed=a==='Forward'?['E','f','g']:graph[start][2]===graph[end][2]?[graph[start][2]]:null
 const key=[start,allowed].join('/')
 if(!cache.has(key))cache.set(key,tree(start,allowed))
 const prev=cache.get(key)
 assert(prev.has(end),a+' to '+b)
 const steps=[]
 for(let i=end;i!==null;i=prev.get(i))steps.push(i)
 const levels=steps.reverse().map(i=>graph[i][2]).filter((k,i,all)=>!i||k!==all[i-1])
 const coords=i=>[graph[i][0]/10,graph[i][1]/10,graph[i][2]]
 csv.push([a,b,...coords(start),...coords(end),steps.length-1,levels.join(' '),scope].join(','))
}
for(const id of ['GrandA','WALL101','CPORT','Reception','G4','BERTH59'])journey('Boat',id)
for(const id of ['BGRAND','BPORT','BSTBD'])journey('WALL101',id)
for(const id of ['C-41','C-76','CSTBD'])journey('CPORT',id)
journey('Scotland','Wash')
journey('Forward','Crew')
journey('Scotland','Crew','via forward well · historical permissions unverified')
journey('Engine','Shaft')
journey('Shaft','After')
for(const side of ['Port','Starboard'])for(const end of ['Bow','Stern'])journey(side,end)
// The service stair reaches the stern too. Keep a passenger alternative
// through the aft Grand Staircase even if that working route is unavailable.
const portStart=nearest(anchors.Port)[0],sternEnd=nearest(anchors.Stern)[0]
assert(tree(portStart,['A',67,'7',66,'B',64,'6',63,'C',41,'P']).has(sternEnd))
assert(tree(portStart,['A',90,'B',89,'C',41,'P']).has(sternEnd))
for(let i=1;i<=6;i++)journey('BOILER'+i,'Boat','network only · X'+(313-3*i)+' escape unverified')
const local=new Set([...rows('returns97').map(r=>r[0]),...rows('branches93').map(r=>r[2])])
assert.equal(local.size,375)
for(const [id,,k,,a,b,l,r] of rows('rooms36')){
 assert(local.delete(id))
 const inside=inRoom(id,+a,+b,+l,+r)
 const paths=nav.lowerPaths.filter(p=>{
   const [x,s,z]=p.at(-1)
   return z===k&&inside(x,s)
 })
 const options=paths.map(p=>nearest(p.at(-1))).sort((a,b)=>a[1]-b[1])
 const [i,g]=options[0]
 const [x,s]=graph[i]
 assert(g<=.55&&inside(x/10,s/10),id+' '+g)
 anchors[id]=[x/10,s/10,k]
 journey('Boat',id,'survey and local return')
}
assert.equal(local.size,0)
for(const hand of [-1,1]){
 const doors=nav.leaves.filter(d=>['GrandLobby','LobbyLeaf'].includes(d.family)&&hand*d.x>0)
 assert.equal(doors.length,4)
 for(const s of [56.67,61.86]){
   const pair=doors.filter(d=>Math.abs(d.s-s)<.5)
   assert.equal(pair.length,2)
   assert(pair.every(d=>d.roundLight))
   assert(Math.abs(pair[0].s+pair[1].s-2*s)<.001)
 }
 for(let i=0;i<=27;i++)assert(!clear(hand*8.06,-57.8-i*.1,'B'))
}
const file='docs/spaces/journeys101.csv',data=csv.join('\n')+'\n'
if(process.argv.includes('--write101'))writeFileSync(file,data)
assert.equal(readFileSync(file,'utf8'),data)
console.log(csv.length-1,'bidirectional graph connections including 375 local returns and both B lobby walls checked')
