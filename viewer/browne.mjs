// Father Browne, port A Deck, 980 x 729 reference. Fit to post centres
// at coping and overhead only. Use wire eyes as independent checks.
import {PerspectiveCamera,Vector3} from 'three'
import {q,floor} from './walk.js'
import {fit} from './fit.mjs'
const camera=new PerspectiveCamera(45,980/729,.04,500)
const controls=[
 [824,389,39,174],[676,374,121,220],[595,366,162,244],
 [544,361,195,263],[507,358,220,276],[479,355,234,282],
 [458,353,247,288],[441,350,257,293],[427,349,264,297]
]
const pitch=(165.4-87.9616)/q.promenadeBays
const first=87.9616+3*pitch
function project([x,s,eye,yaw,tilt,roll,f],wire){
 camera.position.set(x,floor(x,-s,'A')+eye,s)
 camera.rotation.set(tilt,-yaw,roll,'YXZ')
 camera.fov=2*Math.atan(364.5/f)*180/Math.PI
 camera.updateProjectionMatrix()
 camera.updateMatrixWorld()
 return controls.flatMap(([u,b,t,w],i)=>{
   const station=first+i*pitch
   return (wire?[[wire,w]]:[[1.059,b],[2.64,t]]).flatMap(([z,v])=>{
     const point=new Vector3(-13.06,floor(-13.06,-station,'A')+z,station).project(camera)
     return [490*(1+point.x)-u,364.5*(1-point.y)-v]
   })
 })
}
const {p,rms}=fit([-10.9,first-4,1.45,Math.PI+.17,-.04,0,1000],a=>project(a))
const wireError=h=>project(p,h).filter((_,i)=>i%2)
const result=fit([1.712],([h])=>wireError(h))
console.log('camera',p,'RMS',rms,'first',first)
for(const h of [1.712,result.p[0]])console.log(h,wireError(h).map(Math.round))
// Intersect nominal pipe-height plane with the photograph at row 100.
for(const u of [130,199,257,418]){
 const dir=new Vector3(u/490-1,1-100/364.5,0).unproject(camera).sub(camera.position)
 const t=(floor(-11,-95,'A')+2.546-camera.position.y)/dir.y
 console.log('inboard',u,13.12+p[0]+t*dir.x)
}
// Guard the saved preset against changes in the model or landmark register.
const errors=wireError(q.wireHeight)
if(rms>3||Math.max(...errors.map(Math.abs))>4||p.some((v,i)=>Math.abs(v-q.browne[i])>.0001))
 throw Error('Review Browne preset and surveyed heights')
