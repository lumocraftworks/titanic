// Standalone C Deck candidate, metres starboard and aft.
export function pose323({s,x,w,hand,side,axis},fraction){
 const us=axis==='s'?0:1,ux=1-us,angle=fraction*Math.PI/2
 const c=Math.cos(angle),t=Math.sin(angle)
 const ds=side*ux*t-hand*us*c,dx=side*us*t-hand*ux*c
 const S=s+us*hand*w/2+side*ux*.044*(1-c)-hand*us*.044*t
 const X=x+ux*hand*w/2+side*us*.044*(1-c)-hand*ux*.044*t
 return {x:X+w*dx/2,s:S+w*ds/2,angle:Math.atan2(hand*ds,-hand*dx),line:[S,X,S+w*ds,X+w*dx,.049]}
}

function near(s,x,[a,b,c,d,r],pad){
 if(!r)return Math.hypot(Math.max(a-s,s-c,0),Math.max(b-x,x-d,0))<pad
 const u=c-a,v=d-b,k=Math.max(0,Math.min(1,((s-a)*u+(x-b)*v)/(u*u+v*v)))
 return Math.hypot(s-a-k*u,x-b-k*v)<r+pad
}

export function passage323(id,data){
 const [s,x,axis]=data.links[id]
 const d=data.doors[id]
 // The two locker openings leave less room beside an open handle.
 const offset=d?.w<.7?-d.hand*.065:0
 return [s+(axis==='x'?offset:0),x+(axis==='s'?offset:0),axis]
}

export function walk323(data){
 const pad=.26,map=new Map(),key=(x,s)=>100*Math.floor(s)+Math.floor(x)
 function insert(a,b,c,d,check){
   for(let i=Math.floor(Math.min(a,c)-.4);i<=Math.floor(Math.max(a,c)+.4);i++)
   for(let j=Math.floor(Math.min(b,d)-.4);j<=Math.floor(Math.max(b,d)+.4);j++){
    const n=key(j,i)
    if(!map.has(n))map.set(n,[])
    map.get(n).push(check)
   }
 }
 for(const row of data.walls)insert(...row.slice(0,4),(s,x)=>near(s,x,row,pad))
 for(const [,k,x,s,w,d] of data.fixtures){
   const row=[s-d/2,x-w/2,s+d/2,x+w/2]
   insert(...row,(s,x)=>near(s,x,row,pad))
 }
 const doors=Object.fromEntries(Object.entries(data.doors).map(([id,d])=>{
   const value={...d,id,f:0,target:0,pose:pose323(d,0)}
   insert(d.s-1.6,d.x-1.6,d.s+1.6,d.x+1.6,(s,x)=>near(s,x,value.pose.line,pad))
   return [id,value]
 }))
 const cells=Object.entries(data.cells)
 function room(x,s){
    return cells.find(([,poly])=>{
      let inRoom=false
      for(let i=0;i<poly.length;i++){
        const [a,b]=poly[i],[c,d]=poly[(i+1)%poly.length]
        if((b>x)!==(d>x)&&s<a+(x-b)*(c-a)/(d-b))inRoom=!inRoom
      }
      return inRoom
    })?.[0]
 }
 function clear(x,s){
    for(const [u,v] of [[0,0],[0,pad],[0,-pad],[pad,0],[-pad,0]]){
      if(!data.floor.some(([a,b,c,d])=>s+v>=a&&s+v<=c&&x+u>=b&&x+u<=d))return false
    }
    return !map.get(key(x,s))?.some(check=>check(s,x))
 }
 function advance(p,dx,ds){
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,ds)/.025))
    for(let i=0;i<steps;i++){
       if(clear(p.x+dx/steps,p.s))p.x+=dx/steps
       if(clear(p.x,p.s+ds/steps))p.s+=ds/steps
    }
 }
 function set(d,f){
   d.f=f
   d.pose=pose323(d,f)
 }
 function tick(p,dt){
   for(const d of Object.values(doors))if(d.target!==d.f){
      const delta=Math.sign(d.target-d.f)*Math.min(Math.abs(d.target-d.f),2.2*dt)
      const n=Math.ceil(Math.abs(delta)*45)
      for(let i=0;i<n;i++){
         const f=d.f+delta/n
         if(near(p.s,p.x,pose323(d,f).line,pad))break
         set(d,Math.abs(d.target-f)<1e-6?d.target:f)
      }
   }
 }
 return {doors,clear,room,advance,tick,set}
}
