// Approach the inboard half to climb and the outboard half to descend.
// Resample by distance so the sloping trunk and landing approaches retain pace.
export const crewLevels=['Pipe','g','f','E','U']
export function crewTrip(q,pos,dx,dy,floor){
 const c=q.crew37
 const gap=pos.y+c.s-c.radius
 if(gap<0||gap>.23||dy>-.65)return
 const i=crewLevels.indexOf(pos.level),hand=Math.sign(pos.x)
 const up=Math.abs(pos.x)<c.x
 const level=crewLevels[i+(up?1:-1)]
 if(i<0||!level)return
 const offset=c.path*Math.sin(c.gate)
 const x=hand*(c.x+(up?-offset:offset))
 if(Math.abs(pos.x-x)>.21)return
 const to={level,x:2*hand*c.x-x,y:-c.landing}
 const lo=up?pos.level:level,hi=up?level:pos.level
 const turns=lo==='Pipe'?3:1
 let length=0
 const points=[]
 function push(x,h,s){
   const prev=points.at(-1)
   if(prev)length+=Math.hypot(x-prev.x,h-prev.h,s-prev.s)
   points.push({x,h,s,length})
 }
 push(pos.x,floor(pos.x,pos.y,pos.level),-pos.y)
 for(let j=0;j<=128*turns;j++){
   const t=up?j/(128*turns):1-j/(128*turns)
   const a=c.gate+(2*Math.PI*turns-2*c.gate)*t
   const X=hand*(c.x-c.path*Math.sin(a)),S=c.s-c.path*Math.cos(a)
   const z=q.levels[lo]+t*(q.levels[hi]-q.levels[lo])
   const rise=floor(X,-S,hi)-q.levels[hi]
   push(X,z+rise*Math.min(1,Math.max(0,(z+17)/3.3)),S)
 }
 push(to.x,floor(to.x,to.y,level),c.landing)
 function at(t){
   const d=t*length
   let l=0,r=points.length-1
   while(r>l+1){
     const m=(l+r)>>1
     if(points[m].length<d)l=m
     else r=m
   }
   const a=points[l],b=points[r],u=(d-a.length)/(b.length-a.length)
   return [a.x+(b.x-a.x)*u,a.h+(b.h-a.h)*u,a.s+(b.s-a.s)*u]
 }
 return {at,length,to,t:0,crew:true}
}
