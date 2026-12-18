// Follow the two breadth changes already used by the study 27 lining and
// the study floor. Apply after the wall and furniture generation. Extra
// polygon vertices describe the lining within one room.
export const steps359=[[34.25,12.65,13.24],[59.75,13.24,13.57]]
export function lining359({cells,walls},triangle,base){
 for(const hand of [-1,1])for(const [s,a,b] of steps359){
   // The narrower band ends with a 60 mm cap. Butt the adjoining
   // return to the cap and the new inside face, clear of the old trim.
   const [l,r]=[hand*(a+.01),hand*(b-.05)].sort((u,v)=>u-v)
   const points=[0,2.565].flatMap(h=>[[s-.06,l],[s-.06,r],[s,r],[s,l]].map(([v,x])=>[x,-v,base(v,x)+h-.015]))
   for(const [i,j,k,m] of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]){
     triangle('lining',points[i],points[j],points[k])
     triangle('lining',points[i],points[k],points[m])
   }
   walls.push([s-.06,l,s,r])
 }
 // These seven boundaries are rectangular in the original study.
 // The two lockers keep their front, floor area and step in the
 // physical model. Extend only the nominal outer bound to the lining.
 for(const [n,step] of [['C-20',0],['C-21',0],['Port light locker 18',0],['Starboard light locker 19',0],
                        ['C-42',1],['Starboard Purser office',1],['Starboard Enquiry office',1]]){
   const [s,a,b]=steps359[step]
   const [[lo,x],[hi],[,y]]=cells[n],hand=Math.sign(y)
   if(cells[n].length!==4||hi<=s||Math.abs(y)!==(n==='C-42'?b:a))throw Error('Review side edge '+n)
   const edge=lo<s?[[s,hand*b],[s,hand*a],[lo,hand*a]]:[[lo,hand*b]]
   cells[n]=[[lo,x],[hi,x],[hi,hand*b],...edge]
 }
}

// Aim level at the middle of the return from a reached grid point.
export const stepsViews359=[
 ['C-20',-10.35,34.4,0],['C-21',10.35,34.4,0],
 ['C-42',-11.9,60.15,1],['Starboard Purser office',11.9,60.15,1]
].map(([name,x,s,index])=>{
 const [end,a,b]=steps359[index]
 const yaw=Math.atan2(Math.sign(x)*(a+b)/2-x,s-end)
 return {name,x,s,yaw,end,label:name+' · lining step'}
})
