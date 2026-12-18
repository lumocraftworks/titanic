import {routes331} from './routes331.js'

// From the tested 331 threshold destination to each working face.
// The extra dogleg behind the basin reaches the outer dressing recess.
export function routes332(nav){
 const entries=routes331(nav)
 return nav.fit332.filter(r=>r[1]!=='Return').map(([name,kind,x,s,w,d])=>{
   const i=nav.tandem331.findIndex(r=>r[0]===name)
   const [,key,a,b,l,r,t,door,,outer]=nav.tandem331[i]
   const k=Math.sign(x),j=t<a?1:-1,start=j>0?a:b,edge=Math.min(Math.abs(l),Math.abs(r))
   const u=Math.abs(x)-edge,v=(s-start)*j,length=b-a,beam=r-l
   const path=[entries[i].at(-1)]
   function move(U,V){
     const X=k*(edge+U),S=start+j*V
     if(Math.hypot(X-path.at(-1)[0],S-path.at(-1)[1])>1e-6)path.push([X,S,'d'])
   }
   function along(U,V){
     move(U,1.05)
     move(U,V)
   }
   const compact=length<3.1
   if(kind==='Berths 1 and 2')along(1.12,v)
   else if(kind==='Berth 3')along(u-w/2-.35,v)
   else if(kind==='Washstand')along(u,v-d/2-.35)
   else if(!outer)along(1.10,v)
   else if(kind==='Dressing table')along(u,.81)
   else if(kind==='Drawers'&&compact){
     along(1.1,length-.232)
     move(beam-.92,length-.232)
   }
   else if(kind==='Wardrobe'&&u>beam/2){
     const [, ,X,,W]=nav.fit332.find(r=>r[0]===name&&r[1]==='Washstand')
     along(v<1?beam-1.18:(Math.abs(X)-edge+W/2+beam-.782)/2,v)
   }else if(compact)along(1.03,v)
   else{
     const [, ,X,,W]=nav.fit332.find(r=>r[0]===name&&r[1]==='Washstand')
     const right=Math.max(...nav.fit332.filter(r=>r[0]===name&&r[1]==='Wardrobe'&&Math.abs(r[2])-edge<1).map(r=>Math.abs(r[2])-edge+r[4]/2))
     along((Math.abs(X)-edge-W/2+right)/2,length-.43)
     move(kind==='Drawers'?u-w/2-.355:u,length-.43)
   }
   return path
 })
}
