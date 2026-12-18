// Generate trial-only jump positions on the same grid used by check-323.
// Reject the full sweep of every door, not just its two end poses.
import {walk323,pose323} from './walk323.js'

export function starts352(data){
 const swept=Object.values(data.doors).flatMap(d=>
   Array.from({length:46},(_,i)=>pose323(d,i/45).line))
 const fixed=walk323({...data,walls:[...data.walls,...swept],doors:{}})
 const {doors,clear,set}=walk323(data)
 for(const d of Object.values(doors))set(d,1)
 const reached=new Set(),seen=new Set(),queue=[[0,416]]
 while(queue.length){
   const [u,v]=queue.pop(),k=u+1000*v
   if(seen.has(k))continue
   seen.add(k)
   if(!clear(u/20,v/20))continue
   reached.add(k)
   queue.push([u+1,v],[u-1,v],[u,v+1],[u,v-1])
 }
 const centres=[]
 for(const [name,poly] of Object.entries(data.cells)){
   if(!/^C-\d+$/.test(name))continue
   const xs=poly.map(q=>q[1]),ss=poly.map(q=>q[0])
   const l=Math.min(...xs),r=Math.max(...xs),a=Math.min(...ss),b=Math.max(...ss)
   let best=-Infinity,start
   for(let u=Math.ceil(l*20);u<=r*20;u++)for(let v=Math.ceil(a*20);v<=b*20;v++){
     const x=u/20,s=v/20
     if(!reached.has(u+1000*v)||!fixed.clear(x,s)||fixed.room(x,s)!==name)continue
     const dx=(l+r)/2-x,ds=(a+b)/2-s
     let margin=0
     for(const m of [.05,.10,.15,.2,.25,.3,.35,.4]){
       if(!fixed.clear(x+m,s)||!fixed.clear(x-m,s)||!fixed.clear(x,s+m)||!fixed.clear(x,s-m))break
       margin=m
     }
     // Back away from the centre to look into the room. Clearance wins.
     const score=margin+.016*Math.hypot(dx,ds)
     if(score>best){
       best=score
       start=[name,x,s,Math.atan2(dx,-ds)]
     }
   }
   if(!start)throw Error('No sweep-safe cabin start for '+name)
   centres.push(start)
 }
 return centres.sort(([a],[b])=>Number(a.slice(2))-Number(b.slice(2)))
}
