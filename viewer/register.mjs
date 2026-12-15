// File:RMS Titanic 3.jpg, uncropped reference downsampled to 1000 x 735.
// Fit one pinhole camera. Do not move the hull to force agreement.
import {Vector3,PerspectiveCamera} from 'three'
import q from '../exterior/controls.json' with {type:'json'}
import {sheer} from './walk.js'
const mast=q.water+205*.3048
// File:Titanic leaving Southampton.png at 1000 x 600, port bow.
const port=process.argv.includes('--port')
const half=port?300:367.5
const marks=[
 ['Stem',0,1.56,-38.1,933,402],
 ['Waterline',0,q.water,-36.65,921,536],
 ['Counter',0,sheer(230.96),230.96,20,449],
 ['Foremast',0,mast,-3.55+mast*q.mastRake,689,8],
 ['Mainmast',0,mast,q.mainmast+mast*q.mastRake,138,190],
 ...q.funnels.map((s,i)=>{
   const h=q.keel+(i===0||i===3?163+8/12:165+2/12)*.3048-3.7338/Math.sqrt(37)
   return ['Uptake '+(i+1),0,h,s+(h-8.25-sheer(s))/6,...[[527,226],[401,249],[298,269],[212,288]][i]]
 }),
 ['Wing',13.22,5.6388+sheer(22)+2.49-.07,22,488,352],
]
if(port){
 const pixels=[[250,334],[255,503],[831,402],[460,4],[769,209],
               [560,205],[634,233],[690,255],[732,274],[612,318]]
 marks.at(-1)[1]*=-1
 marks.forEach((row,i)=>row.splice(4,2,...pixels[i]))
}
const camera=new PerspectiveCamera(50,500/half,.03,3500)
function residual([yaw,range,s,h,f,roll]){
 const pitch=Math.asin((q.water+4-h)/range)
 camera.position.set(range*Math.cos(yaw)*Math.cos(pitch),h+range*Math.sin(pitch),s-range*Math.sin(yaw)*Math.cos(pitch))
 camera.lookAt(0,h,s)
 camera.rotateZ(roll)
 camera.fov=2*Math.atan(half/f)*180/Math.PI
 camera.updateProjectionMatrix()
 camera.updateMatrixWorld()
 return marks.flatMap(([,x,y,z,u,v])=>{
   const p=new Vector3(x,y,z).project(camera)
   return [500*(1+p.x)-u,half*(1-p.y)-v]
 })
}
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0)
let p=[port?2.65:.85,240,56,7,1180,0],lambda=.01
for(let k=0;k<80;k++){
 const r=residual(p)
 const J=p.map((x,i)=>residual(p.map((y,j)=>y+(i===j?1e-6:0))).map((v,j)=>(v-r[j])*1e6))
 const M=J.map((a,i)=>[...J.map((b,j)=>dot(a,b)*(1+(i===j?lambda:0))),-dot(a,r)])
 for(let i=0;i<M.length;i++){
   const denom=M[i][i]
   M[i]=M[i].map(v=>v/denom)
   for(let j=0;j<M.length;j++)if(j!==i)M[j]=M[j].map((v,t)=>v-M[j][i]*M[i][t])
 }
 const next=p.map((x,i)=>x+M[i].at(-1)),e=residual(next)
 if(dot(e,e)<dot(r,r)){p=next;lambda*=.4}else lambda*=4
}
const r=residual(p)
p.splice(1,0,Math.asin((q.water+4-p[3])/p[1]))
console.log(p.map(x=>+x.toFixed(6)),Math.sqrt(dot(r,r)/marks.length),'px RMS')
marks.forEach(([name],i)=>console.log(name,...r.slice(i*2,i*2+2).map(v=>v.toFixed(1))))
