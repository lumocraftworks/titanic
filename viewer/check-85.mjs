import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {clear,move} from './walk.js'
import {routes85} from './routes85.js'
const read=name=>readFileSync('docs/spaces/'+name+'.csv','utf8')
const markers=new Map(read('markers35').trim().split('\n').slice(1).map(row=>{
 const [id,i,,,x,near,k,d]=row.split(',')
 return [id+'/'+i,{near,k,d:+d}]
}))
for(const n of [1017,1022,1023,1025,1026,1027,1028,1039,1129,1130,1131,1138,1139,1140,1141,1142,1145,1146,1179,1180,1181,1182,1183,1184,1185,1186]){
 const {near,d}=markers.get('X'+n+'/1')
 assert(near==='yes'&&d<=.35,n)
}
for(const id of ['Boat001','Boat055','A001','A076'])assert(read('access35').includes(id+','+id.replace(/\d/g,'')+',Main route group,'))
let count=0
routes85(path=>{
 for(const points of [path,path.slice().reverse()]){
   const [u,v,level]=points[0],p={x:u,y:-v,level}
   for(const [x,s] of points){
     const dx=x-p.x,dy=-s-p.y,n=Math.ceil(Math.hypot(dx,dy)/.025)
     for(let i=0;i<n;i++)move(p,dx/n,dy/n)
     assert(p.level===level&&Math.hypot(p.x-x,p.y+s)<.001)
   }
   count++
 }
})
for(const level of ['T','B','C','j','k','l']){
 for(const x of [-1.03,-.84,0,.84,1.03])assert(!clear(x,-161.6,level),level)
 for(const x of [-1.85,1.85])assert(clear(x,-162.6,level),level)
}
console.log(count,'directed walks, 26 markers and six lift gates passed')
