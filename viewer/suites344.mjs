// Continue the two suite alleys beyond frame 21F. Both the passenger
// print and exhibit 14b put the WC forward of the longer bath.
export function suites344(p,{gate,items}){
 const {cells}=p,front=73.3648,a=74.2792,b=74.7364,back=76.108,end=79.3
 for(const hand of [-1,1]){
   const port=hand<0,q=port?'Port':'Starboard',room=port?64:57
   const near='C-'+room,far='C-'+(room+2),suite=q+' suite alley'
   const part=(name,u,v,x,y)=>cells[name]=[[u,hand*x],[v,hand*x],[v,hand*y],[u,hand*y]]
   const fit=(n,k,x,s,w,d,sign,axis)=>items.push([n,k,x*hand,s,w,d,sign,axis])
   const door=(id,s,x,axis,w,h,side)=>gate('X'+id,s,x*hand,axis,w,h,side)
   cells[suite][1][0]=cells[suite][2][0]=end
   sharedBath({cells,q,hand,room,part,fit,door},[front,a,b,back],
              port?[518,517,522,521,525,526]:[519,520,523,524,574,575])
   part(far,back,end,8.33,13.57)
   door(port?499:552,76.74,8.33,'x',.86,1,hand)
   // The 1 and 3 berths are fore and aft, opposite one another.
   // Keep the existing 1.97 × 0.84 m lower beds on both sides.
   // Sitting-room furniture on the passenger plan. Preserve the working
   // path behind the chairs to the bedroom beside the mantel.
   const sitting=port?'C-62':'C-55'
   delete p.protected[sitting]
   p.links[port?'X495':'X496'][1]=hand*10.965
   fit(sitting,'Sofa',9.49,66.53,1.81,.68,-1,1)
   fit(sitting,'Sofa',13.05,67.92,.72,1.85,-hand,0)
   fit(sitting,'Mantel',9.345,69.414,1.45,.415,1,1)
   fit(sitting,'Table',11.125,67.748,1.047,1.047,1,1)
   for(const k of [-1,1]){
      fit(sitting,'Seat',11.125+k*.891,67.748,.49,.49,-k*hand,0)
      fit(sitting,'Seat',11.125,67.748+k*.895,.49,.49,k,1)
   }
   delete p.protected[near]
   for(const [n,s] of [[near,70.7922],[far,end-1.085]]){
     fit(n,'Bed',8.905,s,.84,1.97,hand,0)
     fit(n,'Bed',12.975,s,.84,1.97,-hand,0)
   }
   fit(near,'Desk',11.88,72.987,.89,.46,1,1)
   fit(near,'Basin',11.92,70.082,.73,.48,-1,1)
   fit(near,'Seat',11.98,72.177,.49,.49,-1,1)
   fit(far,'Desk',11.314,76.475,.89,.46,-1,1)
   fit(far,'Basin',12.133,76.486,.73,.48,-1,1)
 }
 return end
}

export function sharedBath({cells,q,hand,room,part,fit,door},[front,a,b,back],ids,aftOpening=.79){
   const wardrobe=q+' wardrobe '+room,pass=q+' bath lobby '+room
   const wc=q+' WC '+room,bath=q+' bath '+room
   part(wardrobe+' fore',front,b,8.33,9.885)
   part(wardrobe+' aft',b,back,8.33,9.885)
   cells[pass]=[[front,hand*9.885],[back,hand*9.885],[back,hand*10.88],
                [a,hand*10.88],[a,hand*11.82],[front,hand*11.82]]
   part(wc,front,a,11.82,13.57)
   part(bath,a,back,10.88,13.57)
   door(ids[0],front,9.32,'s',.79,hand,1)
   door(ids[1],front,10.38,'s',.79,hand,-1)
   door(ids[2],back,9.32,'s',.79,hand,-1)
   door(ids[3],back,10.38,'s',aftOpening,hand,1)
   door(ids[4],(front+a)/2,11.82,'x',.74,-1,hand)
   door(ids[5],a,11.38,'s',.77,-hand,1)
   fit(wardrobe+' fore','Press',8.59,(front+b)/2,.32,.68,hand,0)
   fit(wardrobe+' aft','Press',8.59,(back+b)/2,.32,.68,hand,0)
   fit(wc,'WC',13.08,(front+a)/2,.76,.57,-hand,0)
   fit(bath,'Bath',13.046,(a+back)/2,.73,Math.min(1.55,back-a-.16),-hand,0)
   fit(bath,'Basin',11.55,back-.364,.73,.48,1,1)
}
