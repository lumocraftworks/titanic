// Do not equate traversals beside a fixture with a surveyed centre point.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {ladder,spiralTrip} from './walk.js'
const read=file=>readFileSync('docs/spaces/'+file,'utf8')
const {links}=JSON.parse(read('manifest.json'))
const graph=JSON.parse(read('paths37.json'))
const markers=new Map(read('markers35.csv').trim().split('\n').slice(1).map(line=>{
 const [id,n,,,x,near,level,dist]=line.split(',')
 return [id+'/'+n,{near,level,dist}]
}))
// Match Python round() in paths37.py on exact half cells such as −9.35 m.
function cell(m){
 const v=m*10,a=Math.floor(v)
 return v-a===.5?a+Math.abs(a%2):Math.round(v)
}
const at=([d,s,x,k])=>graph.findIndex(([u,v,l])=>cell(x)===u&&cell(s)===v&&k===l)
for(const link of links){
 const {id,points}=link,n=Number(id.slice(1))
 if(n===55||n===58){
   assert.deepEqual(points.map(p=>p[2]),[-.79,-.79,.79,.79],id)
   assert.deepEqual(points.map(p=>p[3]),n===55?['C','3','C','3']:['B','4','B','4'],id)
 }
 if(!((n>=49&&n<=69)||(n>=105&&n<=110)||(n>=237&&n<=241)||(n>=250&&n<=254)||n===688))continue
 for(const [i,[deck,s,x,k]] of points.entries()){
   const key=id+'/'+(i+1),m=markers.get(key)
   if(n===61||deck==='Orlop'){
     assert.equal(m.near,'no',key)
     continue
   }
   assert.equal(m.near,'yes',key)
   if(k)assert.equal(m.level,k,key)
   assert(+m.dist<=.35,key)
 }
 if(![106,107,109,110,688].includes(n))continue
 for(const [i,[,s,x,level]] of points.entries()){
   const pos={x,y:-s,level},other=points[1-i]
   const end=n===688?spiralTrip(pos).to:ladder(pos)
   assert(end&&end.level===other[3]&&Math.hypot(end.x-other[2],end.y+other[1])<1e-6,id)
   const a=at(points[i]),b=at(other)
   assert(a>=0&&b>=0&&graph[a].slice(4).includes(b),id+' graph edge')
 }
}
for(const id of ['Roof001','Roof002']){
 assert(read('access35.csv').includes(id+',Roof,Main route group,'),id)
}
console.log('Half-landings, paired crew approaches, four exterior ladder links and pantry spiral passed')
