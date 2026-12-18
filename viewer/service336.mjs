// Service block between the first funnel and the forward Grand screen.
// Column and transverse controls are set out in docs/sprint336.md.
export function service336(p){
 const {links,cells,reserve}=p
 const panels={},items=[]
 const front=44.5612,turn=46.8472,back=47.7616,screen=49.5904
 const cell=(name,a,b,l,r)=>cells[name]=[[a,l],[b,l],[b,r],[a,r]]
 function gate(id,s,x,axis,width,hand,side){
   links[id]=[s,x,axis,width]
   reserve[id]=.11
   panels[id]={s,x,axis,w:width-.052,h:2.04,hand,side}
 }
 for(const key of ['Port steward','Starboard purser','Port service','Starboard forward pantry']){
   delete cells[key]
   delete p.protected[key]
 }
 // The transverse return is continuous past all four WCs on both
 // the passenger print and 14b. The print pairs basins on both sides.
 const lav='Ladies’ lavatory'
 cells[lav]=[[front,-2.8],[back,-2.8],[back,2.8],[front,2.8],
             [front,1.81],[46.56,1.81],[46.56,-1.81],[front,-1.81]]
 for(const [hand,prefix,label] of [[-1,'Port','Stewardess room'],[1,'Starboard','Purser room']]){
   const part=(name,a,b,l,r)=>cell(name,a,b,hand*l,hand*r)
   const fit=(name,k,x,s,w,d,sign,axis)=>items.push([name,k,hand*x,s,w,d,sign,axis])
   const port=hand<0,id=port?'P':'S'
   part(label,front,turn,2.8,5.15)
   part(prefix+' bath',back,screen,2.8,5.15)
   // Do not close the mouth of the transverse branch. Its floor is
   // continuous with the longitudinal alley at the outer end.
   part(prefix+' staff crossing',turn,back,2.8,5.15)
   gate('T'+id+'1',(turn+back)/2,hand*5.15,'x',.74,0,0)
   delete panels['T'+id+'1']
   gate(port?'X429':'X479',45.1912,hand*5.15,'x',.86,1,-hand)
   fit(label,'Desk',3.2,45.67,.56,1.14,hand,0)
   fit(label,'Seat',3.98,45.81,.49,.49,hand,0)
   fit(label,'Press',4.80,46.32,.51,.79,-hand,0)
   gate('T'+id+'2',back,hand*3.37,'s',.79,-hand,1)
   fit(prefix+' bath','Bath',4.63,48.676,.71,1.54,-hand,0)
   for(const x of [2.099,2.511])fit(lav,'Basin',x,45.002,.396,.55,-1,1)
   gate('T'+id+'3',(turn+back)/2,hand*2.8,'x',.72,1,-hand)
   for(let i=0;i<2;i++){
     const n=prefix+' WC '+(i+1),x=.905*(i+.5)
     part(n,front,46.56,.905*i,.905*(i+1))
     gate('T'+id+(4+i),46.56,hand*x,'s',.71,i?hand:-hand,-1)
     fit(n,'WC',x,45.082,.57,.76,1,1)
   }
 }
 cell('Telephone exchange',back,screen,-2.8,-1.325)
 cell('Port service',back,screen,-1.325,0)
 cell('Starboard forward pantry',back,screen,0,2.8)
 gate('X471',screen,-.66,'s',.78,1,-1)
 gate('T6',screen,-1.915,'s',.74,-1,-1)
 gate('X489',screen,.71,'s',.79,-1,-1)
 // Pantry opens aft into the cross passage. That passage needs access
 // from both forward alleys through the ends of the staff block.
 cell('Screen crossing',screen,50.5048,-5.15,5.15)
 for(const k of [-1,1])gate(k<0?'T7':'T8',50.0476,k*5.15,'x',.78,0,0)
 delete panels.T7
 delete panels.T8
 items.push(['Telephone exchange','Desk',-2.04,48.165,1.14,.56,-1,1],
            ['Starboard forward pantry','Press',2.443,48.41,.51,.79,-1,0],
            ['Starboard forward pantry','Desk',1.85,49.19,1.42,.56,-1,1])
 gate('T9',56.444,9.38,'x',.746,-1,-1)
 reserve.T9=.079
 return {panels,items,gate}
}
