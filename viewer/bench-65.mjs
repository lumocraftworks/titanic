// Reproducible prefetch selection, independent of network and GPU timing.
import {Box3,Vector3} from 'three'
import assert from 'node:assert/strict'
import {lookAhead,roomDistance} from './stream.js'
import {clear,floor,travelSpeed} from './walk.js'
import {fine} from './sections.js'
let calls=0
class Counter extends Box3{
 distanceToPoint(p){calls++;return super.distanceToPoint(p)}
}
const rooms=Object.entries(fine).filter(([name])=>name.startsWith('room-')).map(([name,b])=>
 [name,b.map(([l,h])=>new Counter(new Vector3(...l),new Vector3(...h)))])
// Original room eligibility at 19bb2ef. Both methods evaluate cold requests.
function oldDistance(boxes,eye,projected){
 const distance=Math.min(...boxes.map(box=>Math.min(box.distanceToPoint(eye),box.distanceToPoint(projected))))
 const vertical=Math.min(...boxes.map(box=>Math.max(0,box.min.y-eye.y,eye.y-box.max.y)))
 return vertical<4?distance:Infinity
}
const speed=travelSpeed(6),fps=30,step=speed/fps
const lanes=[['C',-7.95,49,152],['A',-12,23,150],['E',-6.75,22,123]]
function run(compact,baseline){
 calls=0
 const first=new Map()
 let samples=0,peak=0
 for(const [level,x,a,b] of lanes)for(const sign of [1,-1]){
   for(let i=0;i*step<=b-a;i++){
     const s=sign===1?a+i*step:b-i*step
     assert(clear(x,-s,level),[level,x,s].join(' '))
     samples++
     const eye=new Vector3(x,floor(x,-s,level)+1.65,s)
     const projected=eye.clone()
     projected.z+=baseline?1.5*sign*speed:lookAhead(sign*speed,compact)
     let count=0
     for(const [name,boxes] of rooms){
       const distance=(baseline?oldDistance:roomDistance)(boxes,eye,projected,false)
       if(distance>=15)continue
       count++
       const key=[level,sign,name].join('/')
       if(!first.has(key))first.set(key,i)
     }
     peak=Math.max(count,peak)
   }
 }
 return {samples,calls,peak,first}
}
const old=run(false,true)
console.log('19bb2ef',old.samples,old.calls,old.peak,old.first.size)
for(const compact of [false,true]){
 const now=run(compact,false)
 const gains=[]
 for(const [key,frame] of old.first)if(now.first.has(key)&&frame>0)gains.push((frame-now.first.get(key))/fps)
 const mean=gains.reduce((a,b)=>a+b,0)/gains.length
 console.log(compact?'Compact':'Desktop',now.samples,now.calls,now.peak,now.first.size,
   'paired',gains.length,'mean seconds earlier',mean.toFixed(3),'range',Math.min(...gains),Math.max(...gains))
 assert(now.calls<old.calls&&gains.length>=5)
 if(compact)assert.deepEqual(now.first,old.first)
 else assert(mean>.5)
}
