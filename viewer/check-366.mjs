// D006. Test exported metalwork at both hatches and every landing.
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {cast,name} from './check-250.mjs'
import {nav,floor,clear,views,shortcuts,walk,travelSpeed,q} from './walk.js'

const point=(x,s,h)=>new Vector3(x,floor(x,-s,'U')+h,s)
let rays=0,walks=0
function hit(part,a,b){
 const hits=cast(point(...a),point(...b)).map(name)
 assert(hits.some(n=>n.includes(part)),[part,a,hits].join(' '))
 rays++
}
for(const code of ['HATCH366','RAILS366']){
 const [,x,y,,,level]=views[shortcuts.indexOf(code)]
 assert(level==='U'&&clear(x,y,level))
}
for(const k of [-1,1]){
 for(const s of [2.69,9.3])for(const h of [.09,.173,2.52])
   hit((s===2.69?'DHatch607':'DHatch610')+(h<.3?'.iron':'.chalk'),[k*3.35,s,h],[k*3.02,s,h])
 for(const i of [1,4,7]){
   const s=.47+1.8288*i,x=k*8.66
   hit('Guard366',[x,s,1.75],[x,s,2.29])
   hit('Circuit366',[x,s,2.29],[x,s,2.35])
 }
 for(const h of [.05,.48,.96]){
   const c=k*6.34
   hit('LadderGuard366',[c,13.68,h],[c,13.18,h])
   for(const sign of [-1,1])
     hit('LadderGuard366',[c+sign*1.45,11.98,h],[c+sign*1.05,11.98,h])
 }
 for(const x of [k*3.85,k*8.31])for(let j=0;j<=150;j++){
   const s=j/10
   assert(clear(x,-s,'U'),[x,s])
   assert.equal(cast(point(x,s,.13),point(x,s,1.91)).length,0,[x,s])
   rays++
 }
}
const flights=nav.stairs.filter(([n,a,b])=>(a==='U'||b==='U')&&['Fore third','Third class to E'].includes(n))
assert.equal(flights.length,10)
for(const [,bottom,top,x,a,b,width] of flights){
 assert.equal(width,4*.3048)
 const d=Math.sign(b-a)
 for(const speed of [1,3,6])for(const up of [true,false]){
   const direction=up?d:-d,pos={x,y:-(up?a:b)+direction*.5,level:up?bottom:top}
   const length=Math.abs(b-a)+1,steps=Math.ceil(length/(travelSpeed(speed)*.05))
   for(let i=0;i<steps;i++)walk(pos,1,0,direction>0?Math.PI:0,length/steps/travelSpeed(speed),speed)
   assert(pos.level===(up?top:bottom)&&Math.abs(pos.y+(up?b:a)+direction*.5)<.005,JSON.stringify({a,b,x,up,pos}))
   walks++
 }
}
console.log(rays,'D promenade fitting and clearance probes,',walks,'directed ladder walks')
