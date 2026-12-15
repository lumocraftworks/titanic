// Browne, Titanic leaving Cobh. 900 x 670 uncropped. Heights relative to B.
import {Vector3,PerspectiveCamera} from 'three'
import {fit} from './fit.mjs'
import {q,sheer} from './walk.js'
const mast=q.water+205*.3048
const marks=[
 ['Stem',1.56,-38.1,639,214],
 ['Bow at water',q.water,-36.65,637,253],
 ['Counter',sheer(230.96),230.96,60,200],
 ['Foremast',mast,-3.55+mast*q.mastRake,575,96],
 ['Mainmast',mast,q.mainmast+mast*q.mastRake,197,55],
 ...q.funnels.map((s,i)=>{
   const h=q.keel+(i===0||i===3?163+8/12:165+2/12)*.3048-3.7338/Math.sqrt(37)
   return ['Funnel '+(i+1),h,s+(h-8.25-sheer(s))/6,...[[518,148],[454,141],[381,134],[300,128]][i]]
 })
]
const cam=new PerspectiveCamera(45,900/670,.03,3500)
function view([angle,dist,s,h,f,roll]){
 const pitch=Math.asin((q.water+2.4-h)/dist)
 cam.position.set(dist*Math.cos(angle)*Math.cos(pitch),h+dist*Math.sin(pitch),s-dist*Math.sin(angle)*Math.cos(pitch))
 cam.lookAt(0,h,s)
 cam.rotateZ(roll)
 cam.fov=2*Math.atan(335/f)*180/Math.PI
 cam.updateProjectionMatrix()
 cam.updateMatrixWorld()
 return marks.flatMap(([,y,z,u,v])=>{
   const p=new Vector3(0,y,z).project(cam)
   return [450*(1+p.x)-u,335*(1-p.y)-v]
 })
}
const {p,rms,r}=fit([-.6,420,78,-42,1100,0],view)
p.splice(1,0,Math.asin((q.water+2.4-p[3])/p[1]))
console.log(p.map(x=>+x.toFixed(6)),rms,'px RMS')
marks.forEach(([name],i)=>console.log(name,...r.slice(2*i,2*i+2).map(d=>d.toFixed(1))))
