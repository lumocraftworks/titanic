// Check all four new entrances against Love 006 and the complete swept leaf.
// check-331 separately walks each approach and casts rays through the four lights.
import assert from 'node:assert/strict'
import {nav,clear,useDoorCollision,walk,travelSpeed,shortcuts,views} from './walk.js'
import {doorSystem} from './doors.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
import {readFileSync} from 'node:fs'
const rows=readFileSync('docs/spaces/d291.csv','utf8').trim().split('\n').map(line=>line.split(','))
const sys=doorSystem(nav.leaves,[],nav.obstacles)
useDoorCollision(sys.blocks)
function gap(x,s,[,,X,S,w,d]){
 return Math.hypot(Math.max(0,Math.abs(x-X)-w/2),Math.max(0,Math.abs(s-S)-d/2))
}
const near=(x,s)=>graph.flatMap(([u,v,k],i)=>k==='d'&&Math.hypot(x-u/10,s-v/10)<.26?[i]:[])
const reached=new Set(near(-6.125,19.90))
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
let margin=Infinity,walks=0
assert.equal(nav.rooms360.length,4)
for(const [name,key,a,b,l,r,wall,x,width,outer,k] of nav.rooms360){
 const row=rows.find(([id])=>id===name)
 assert.equal(row[9],'1+2+3')
 const error=Math.abs((row[8]-2015)/(k<0?60.40:60.66)-x)
 assert(error<.23,[name,error])
 const leaf=sys.leaves.find(d=>d.study===360&&d.label===name)
 const items=nav.fit360.filter(f=>f[0]===name)
 assert.equal(items.length,outer?8:5)
 const edge=Math.min(Math.abs(l),Math.abs(r))
 for(const [i,piece] of items.entries()){
   const [,label,X,S,w,d]=piece
   assert(X-w/2>l&&X+w/2<r&&S-d/2>a&&S+d/2<b,[name,label])
   assert(!clear(X,-S,'d'))
   if(label.startsWith('Berth'))assert(d>=1.95)
   for(const [,,u,v,W,D] of items.slice(0,i))assert(Math.abs(X-u)>(W+w)/2||Math.abs(S-v)>(D+d)/2,[name,label])
   for(let i=0;i<=90;i++)for(let j=0;j<=80;j++){
     const angle=i*Math.PI/180,t=width*j/80
     const u=x+k*(t*Math.cos(angle)-width/2),s=wall+t*Math.sin(angle)
     const reserve=t>=width-.21&&t<=width-.064?.096:.04
     const m=gap(u,s,piece)-reserve
     assert(m>0,[name,label,i,m])
     margin=Math.min(m,margin)
   }
 }
 sys.set(leaf,true)
 sys.advance(1)
 const [,X,Y]=views[shortcuts.indexOf(name.replace('-',''))]
 for(const speed of [1,3,6])for(const side of [-1,1]){
   const p={x:X,y:Y,level:'d'}
   const line=[[k*(edge+1.18),-21.465],[k*(edge+1.18),-22.19]]
   // Turn through the gap beside the paired wardrobes to the aft light.
   if(outer)line.push([k*(edge+1.025),-22.19],[k*(edge+1.025),-23.55],[k*(edge+1.63),-23.55])
   for(const [u,v] of [...line,...line.slice(0,-1).reverse(),[X,Y]]){
     const dx=u-p.x,dy=v-p.y,time=Math.hypot(dx,dy)/travelSpeed(speed)
     const steps=Math.ceil(time*20)
     for(let j=0;j<steps;j++)walk(p,side,0,Math.atan2(side*dx,side*dy),time/steps,speed)
     assert(Math.hypot(p.x-u,p.y-v)<.001,[name,p.x,p.y,u,v])
   }
   walks++
 }
 sys.set(leaf,false)
 sys.advance(1)
 assert(near(X,-Y).some(i=>reached.has(i)),name)
}
useDoorCollision(null)
console.log('D-9 to D-12 ·',walks,'aisle returns · minimum swing reserve',margin.toFixed(3),'m')

// The end of the forward beam is close to the curved hull. Check the
// underside of the floor as well as the line of the cabin windows.
import {Vector3} from 'three'
import {cast,name as meshName} from './check-250.mjs'
import {floor} from './walk.js'
let hullGap=Infinity
for(const k of [-1,1])for(let i=0;i<180;i++){
 const s=20.365+(24-20.365)*(i+.5)/180,x=k*12.35,h=floor(x,-s,'d')
 const p=(u,y)=>new Vector3(x+k*u,h+y,s)
 const hull=cast(p(0,-.12),p(1,-.12)).find(hit=>meshName(hit)==='Hull | station loft')
 assert(hull&&hull.distance>.045,[k,s,hull?.distance])
 hullGap=Math.min(hullGap,hull.distance)
 const slab=cast(p(-.012,.1),p(-.012,-.24)).filter(hit=>meshName(hit)==='shell.deck')
 assert(slab.length>=2&&Math.abs(slab[0].distance-.10)<.003&&Math.abs(slab.at(-1).distance-.22)<.003,[k,s,slab.length])
}
console.log('360 lining sections · minimum hull margin',hullGap.toFixed(3),'m')
