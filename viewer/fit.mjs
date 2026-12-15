export function fit(p,residual){
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0)
let lambda=.01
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
return {p,r:residual(p),rms:Math.sqrt(dot(residual(p),residual(p))/(residual(p).length/2))}
}
