// Aperture centres on Love 006 and an independent clearance audit
// along the tapered faces. Reuse the full streamed GLB ray scene.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {cast,name} from './check-250.mjs'
import {floor,nav} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const near=(x,y,e=.001)=>assert(Math.abs(x-y)<e,[x,y,e])
const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const marks=csv('d291'),furniture=csv('d332')
const profiles=[
 // key, fore station, maximum beam station, after station, half breadths
 ['3',24,27.685,32.2,12.72,12.90],
 ['2',32.2,35.935,40.45,13.145,13.29]
]
// Full photo columns and clear rows at green-channel threshold 90.
// The scan at each row includes five pixels on each side of the column.
const gaps={'D-16':[2842,1288,1312],'D-17':[2841,2733,2761],
            'D-24':[2347,1245,1288],'D-25':[2348,2748,2780]}
let samples=0,margin=Infinity,corner=Infinity,swings=0
const errors=[]
for(const [n,fore,door,end,start,stop] of profiles)for(const k of [-1,1]){
 const key=(k<0?'P':'S')+n
 const radius=t=>start+(stop-start)*Math.min(1,Math.max(0,(t-fore)/(door-fore)))
 const rooms=nav.tandem331.filter(o=>o[1]===key&&o[9])
 assert.equal(rooms.length,2)
 for(const [id,,a,b,l,r,s,x,w,,hinge] of rooms){
   const row=marks.find(r=>r[0]===id),mark=furniture.find(r=>r[0]===id)
   const room=atlas.spaces.find(o=>o.deck==='D'&&o.name===id)
   for(const [t,L,R] of room.strip)near(k<0?-L:R,radius(t),.0001)
   const pieces=nav.fit332.filter(f=>f[0]===id)
   assert.equal(pieces.length,9)
   const [U,T,V,B]=row.slice(3,7).map(Number)
   for(const [i,label] of ['Berths 1 and 2','Berth 3','Dressing table','Washstand'].entries()){
     const [,,X,S]=pieces.find(o=>o[1]===label)
     const u=+mark[2*i+1],v=+mark[2*i+2]
     const L=k<0?-radius(S):l,R=k>0?radius(S):r
     assert(Math.hypot(X-L-(v-V)*(R-L)/(B-V),S-b+(u-U)*(b-a)/(T-U))<(i===3?.35:.28),[id,label])
   }
   for(const [,,X,S,W,D] of pieces){
     const gap=radius(S-D/2)-Math.abs(X)-W/2
     corner=Math.min(corner,gap)
     assert(gap>.019,[id,X,S,gap])
   }
   if(s<door+.001){
     const [col,u,v]=gaps[id]
     near(+row[7],col);near(+row[8],(u+v)/2,.51)
     const projection=Math.abs((row[8]-2015)/(k<0?60.40:60.66))
     const before=Math.abs(projection-(start-1.21)),after=Math.abs(projection-k*x)
     assert(after<.29&&before-after>.23,[id,before,after])
     errors.push([id,Math.round(1000*before),Math.round(1000*after)])
     near(w,.8);near(x,k*(stop-1.12));near(hinge,k)
     // Sweep the operating leaf and both handles at each degree.
     // Also test retaining the outboard hinge at the new centre.
     function clearance(hand){
       let best=Infinity
       for(let degree=0;degree<=90;degree++){
         const a=degree*Math.PI/180
         for(let i=0;i<=80;i++){
           const d=w*i/80,X=x+hand*(d*Math.cos(a)-w/2),S=s-d*Math.sin(a)
           const pad=d>=.585&&d<=.736?.096:.04
           for(const [,,u,t,W,D] of pieces){
             const gap=Math.hypot(Math.max(0,Math.abs(X-u)-W/2),Math.max(0,Math.abs(S-t)-D/2))
             best=Math.min(best,gap-pad)
           }
         }
       }
       return best
     }
     const current=clearance(hinge),opposite=clearance(-hinge)
     assert(current>.03&&opposite<0,[id,current,opposite])
     swings++
   }
 }
 for(let i=0;i<166;i++){
   const s=fore+(end-fore)*(i+.5)/166
   const width=radius(s),x=k*width,h=floor(x,-s,'d')
   const p=(offset,y)=>new Vector3(x+k*offset,h+y,s)
   const shell=cast(p(0,-.12),p(1,-.12)).find(h=>name(h)==='Hull | station loft')
   assert(shell&&shell.distance>.045,[key,s,'shell',shell?.distance])
   margin=Math.min(margin,shell.distance)
   const slab=cast(p(-.012,.1),p(-.012,-.24)).filter(h=>name(h)==='shell.deck')
   assert(slab.length>=2,[key,s,'floor'])
   near(slab[0].distance,.10,.003);near(slab.at(-1).distance,.22,.003)
   const top=cast(p(-.012,2.5),p(-.012,3.2)).find(h=>name(h)==='shell.deck')
   assert(top&&top.distance>.21,[key,s,'ceiling'])
   if(Math.abs(s-door)>.051&&Math.abs(s-door-.83)>.051&&s>fore+.051&&s<end-.051){
     const side=cast(p(-.04,.246),p(.04,.246)).find(h=>name(h)==='shell.chalk')
     assert(side,[key,s,'lining']);near(side.distance,.04,.001)
   }
   samples++
 }
}
assert.equal(swings,4)
console.log('345 · door offsets mm before and after',errors)
console.log(samples,'lining sections · minimum hull margin',margin.toFixed(3),'m · furniture',corner.toFixed(3),'m')
