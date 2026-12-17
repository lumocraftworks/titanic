// A survey match is not a historic location claim or proof of class access.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {clear,move} from './walk.js'
import {routes81} from './routes81.js'
const read=f=>readFileSync('docs/spaces/'+f,'utf8')
const markers=new Map(read('markers35.csv').trim().split('\n').slice(1).map(v=>{
 const row=v.split(',')
 return [row[0]+'/'+row[1],row]
}))
const offsets=read('offsets81.csv').trim().split('\n').slice(1).map(line=>line.split(','))
const pending=new Set([...markers].filter(([,m])=>m[5]==='no').map(([key])=>key))
for(const [id,n,d,kind,k,x,s,gap] of offsets){
 const key=id+'/'+n
 assert(pending.delete(key),key)
 const [,,deck,station,u]=markers.get(key)
 assert.equal(d,deck)
 if(!gap)continue
 assert(Math.abs(Math.hypot(x-u,s-station)-Number(gap))<.002,key)
 if(kind==='Paired stair lanes')assert(['X052','X061'].includes(id))
 else assert.equal(kind,'Offset crossing in both directions')
}
assert.equal(pending.size,0)
for(const n of [905,906,907,908,914,919]){
 const [,,,s,x,near,k]=markers.get('X'+n+'/1')
 assert.equal(near,'yes')
 assert(clear(+x,-s,k),n)
 if(n<=908)assert(!clear(Math.sign(x)*7,-s,k))
 if(n===914)assert(!clear(-2.61,-s,k))
}
for(const id of ['A067','B034'])assert(read('access35.csv').includes(id+','+id[0]+',Main route group,'))
let walks=0
routes81(points=>{
 for(const path of [points,[...points].reverse()]){
   const [[u,v,level]]=path,pos={x:u,y:-v,level}
   for(const [x,s,k] of path){
     const dx=x-pos.x,dy=-s-pos.y,N=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.025))
     for(let i=0;i<N;i++)move(pos,dx/N,dy/N)
     assert.equal(pos.level,k)
     assert(Math.hypot(pos.x-x,pos.y+s)<1e-4)
   }
   walks++
 }
})
console.log(walks,'approach walks and',offsets.length,'unmatched marker records checked')
