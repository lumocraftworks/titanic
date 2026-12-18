// Survey links must join actual through walks on the same level.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {promenade} from './promenade.js'
import {routes239} from './routes239.js'
import {clear,travelSpeed,walk} from './walk.js'

function rows(file){
 return readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1)
   .map(row=>row.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/))
}
const main=[-1,1].map(side=>promenade(side,109.7,'stern'))
function connected([x,s,k]){
 return main.some(path=>path.some(([u,t,l],i)=>{
   if(!i||k!==l||path[i-1][2]!==k)return false
   const [a,b]=path[i-1]
   return Math.abs(Math.hypot(u-x,t-s)+Math.hypot(x-a,s-b)-Math.hypot(u-a,t-b))<1e-7
 }))
}
const visited=new Set()
const {spaces}=JSON.parse(readFileSync('docs/spaces/manifest.json'))
const levels={R:'Roof',S:'Roof',D:'Roof',Q:'Platform'}
const roofs=spaces.filter(({deck})=>deck==='Roof'||deck==='Platform')
for(const route of routes239){
 assert(connected(route[0]),JSON.stringify(route[0]))
 for(const speed of [1,3,6])for(const line of [route,[...route].reverse()]){
   const [x,s,level]=line[0],pos={x,y:-s,level}
   assert(clear(x,-s,level))
   for(const [u,t,k] of line.slice(1)){
     const dx=u-pos.x,dy=-t-pos.y,d=Math.hypot(dx,dy)
     const count=Math.ceil(d/(travelSpeed(speed)*.05))
     for(let j=0;j<count;j++){
       assert(!walk(pos,1,0,Math.atan2(dx,dy),d/count/travelSpeed(speed),speed))
       if(speed===1&&line===route&&levels[pos.level]){
         for(const {id,deck,box:[a,b,l,r]} of roofs)
           if(levels[pos.level]===deck&&pos.x>l+.15&&pos.x<r-.15&&-pos.y>a+.15&&-pos.y<b-.15)visited.add(id)
       }
     }
     assert(Math.hypot(pos.x-u,pos.y+t)<.001&&pos.level===k,JSON.stringify(pos))
   }
 }
}
assert.deepEqual([...visited].sort(),['Platform001','Roof003','Roof004','Roof005','Roof006','Roof007'])
const audit=rows('access239')
const status=new Map(rows('access35').map(([id,,survey])=>[id,survey]))
assert.equal(audit.length,67)
assert.equal(new Set(audit.map(([id])=>id)).size,67)
for(const [id,prior,review,task] of audit){
 assert(status.has(id)&&prior&&review&&task,id)
 if(visited.has(id)){
   assert.equal(prior,'Separate route sample',id)
   assert.equal(status.get(id),'Main route group',id)
 }
}

// A successful local walk still needs a return connection in the published atlas.
// Start from the forward Grand Staircase on E and follow only recorded edges.
const graph=JSON.parse(readFileSync('docs/spaces/paths37.json','utf8'))
const start=graph.findIndex(([x,s,k])=>x===0&&s===619&&k==='e')
assert(start>=0)
const reachable=new Set([start]),found=new Set()
for(const i of reachable){
 const [x,s,k,deck,...neighbours]=graph[i]
 for(const j of neighbours)reachable.add(j)
 if(levels[k]!==deck)continue
 for(const {id,deck:d,box:[a,b,l,r]} of roofs)
   if(deck===d&&x/10>l+.15&&x/10<r-.15&&s/10>a+.15&&s/10<b-.15)found.add(id)
}
assert.deepEqual(found,visited)
console.log('S239 ·',routes239.length*6,'return and outward trials ·',visited.size,'raised spaces connected ·',audit.length,'access reviews')
