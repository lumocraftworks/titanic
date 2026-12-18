// Inboard cabin bank beside the second boiler casing. Sides of the
// printed plans are asymmetric. Offsets are fitted to the 309 grid.
export function casing352(p,{gate,items},start){
 const {cells}=p
 const outerEnd=82.5,innerEnd=81.65
 for(const hand of [-1,1]){
   const port=hand<0,prefix=port?'Port':'Starboard'
   const fit=(n,k,x,s,w,d,sign,axis)=>items.push([n,k,hand*x,s,w,d,sign,axis])
   const part=(name,u,v,x,y)=>cells[name]=[[u,hand*x],[v,hand*x],[v,hand*y],[u,hand*y]]
   const alley=cells[prefix+' suite alley']
   alley[1][0]=alley[2][0]=outerEnd
   const stations=Array.from({length:6},(_,i)=>66.0496+(innerEnd-66.0496)*i/5)
   for(let i=0;i<5;i++){
     const num=(port?104:95)+i*2,name='C-'+num
     const a=stations[i],b=stations[i+1],aft=[104,108,112,95,97,99].includes(num)
     const dir=aft?1:-1,edge=aft?b:a,other=aft?a:b
     const twin=num===97||num===103
     part(name,a,b,3.05,7.03)
     gate('X'+((port?589:636)+i),edge-dir*.62,hand*7.03,'x',.86,dir,-hand)
     fit(name,'Bed',6.51,other+dir*1.085,.84,1.97,-hand,0)
     fit(name,'Bed',3.57,other+dir*1.085,.84,1.97,hand,0)
     for(const x of [4.69,5.37])fit(name,'Basin',x,(twin?other:edge)+(twin?1:-1)*dir*.345,.63,.47,twin?-dir:dir,1)
     if(twin){
       fit(name,'Seat',4.72,(a+b)/2,.49,.49,dir,1)
       fit(name,'Desk',5.05,edge-dir*.349,.924,.48,dir,1)
       fit(name,'Press',3.50,edge-dir*.347,.57,.476,dir,1)
     }else{
       fit(name,'Sofa',5.035,other+dir*.374,1.63,.548,-dir,1)
       fit(name,'Oval',5.035,other+dir*1.143,.876,.552,dir,1)
       fit(name,'Desk',3.62,edge-dir*.346,.86,.447,dir,1)
     }
   }
   // The old C-59 and C-66 settees crossed the communicating door.
   const cabin=port?'C-68':'C-61'
   part(cabin,start,outerEnd,8.33,13.57)
   gate(port?'X500':'X553',outerEnd-.648,hand*8.33,'x',.86,-1,hand)
   gate(port?'T17':'T18',start,hand*10.028,'s',.79,-hand,1)
   fit(cabin,'Bed',8.905,start+1.085,.84,1.97,hand,0)
   fit(cabin,'Bed',12.975,start+1.085,.84,1.97,-hand,0)
   fit(cabin,'Desk',11.314,outerEnd-.367,.89,.46,1,1)
   fit(cabin,'Basin',12.133,outerEnd-.378,.73,.48,1,1)
   for(const [n,dir] of [[cabin,1],[port?'C-66':'C-59',-1]]){
      fit(n,'Seat',10.867,start+dir*1.421,.49,.49,-dir,1)
      fit(n,'Sofa',11.615,start+dir*.44,1.62,.66,-dir,1)
      fit(n,'Oval',11.63,start+dir*1.321,.876,.552,-dir,1)
   }
 }
 return {outerEnd,innerEnd}
}
