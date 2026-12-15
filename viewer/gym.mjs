// Browne, outdoor gym, 340 x 257. Five unoccluded arched windows.
// Test both possible alignments within the six-bay elevation.
import {Vector3,PerspectiveCamera} from 'three'
import {fit} from './fit.mjs'
import {q,floor} from './walk.js'
const picks=[[32,71,177],[78,84,153],[112,94,146],[136,101,140],[155,106,136]]
const camera=new PerspectiveCamera(45,340/257,.03,3500)
for(const skip of [0,1]){
 function residual([x,s,h,angle,tilt,f]){
   camera.position.set(x,floor(x,-s,'T')+h,s)
   camera.rotation.set(tilt,angle,0,'YXZ')
   camera.fov=2*Math.atan(128.5/f)*180/Math.PI
   camera.updateProjectionMatrix()
   camera.updateMatrixWorld()
   return picks.flatMap(([u,a,b],i)=>{
     const y=q.expansion[0]+(909-[149,196,243,290,337,384][skip+i])*.9144/23.57
     return [[2.23,a],[.61,b]].flatMap(([z,v])=>{
       const p=new Vector3(8.51,floor(8.46,-y,'T')+z,y).project(camera)
       return [170*(1+p.x)-u,128.5*(1-p.y)-v]
     })
   })
 }
 const {p,rms}=fit([11,81-skip*1.82,1.4,-.08,-.018,285],residual)
 const [x,s,h,a,t,f]=p
 const y=floor(x,-s,'T')+h
 const view=[x,y,s,x-10*Math.sin(a)*Math.cos(t),y+10*Math.sin(t),s-10*Math.cos(a)*Math.cos(t),2*Math.atan(128.5/f)*180/Math.PI]
 console.log(skip,p.map(x=>+x.toFixed(4)),rms,view.map(x=>+x.toFixed(5)))
}
