// Forward service face of the transverse passage behind No. 2 casing.
// Keep the open alley junctions free of generated door trim.
import {sharedBath} from './suites344.mjs'
export function crossing356({cells},{gate,items},{outerEnd,innerEnd}){
 const front=84.55,aft=85.55,end=88.45
 const part=(name,a,b,l,r)=>cells[name]=[[a,l],[b,l],[b,r],[a,r]]
 const after=82.12,face=80.15
 const lav='Starboard ladies lavatory',desk='Stewardess station',bath='Port bath service',linen='Linen by the cross passage'
 for(let i=0;i<5;i++){
   const name=i?'Starboard ladies WC '+i:'Ladies WC by the bath'
   const l=+(-1.25+i*.86).toFixed(2),x=l+.43
   part(name,face,after,l,+(l+.86).toFixed(2))
   gate(i?'X'+(1461+i):'T19',after,x,'s',.71,i<3?-1:1,-1)
   items.push([name,'WC',x,80.68,.57,.76,-1,1])
 }
 part(lav,after,front,-1.25,3.05)
 gate('X622',front,1.11,'s',.86,1,-1)
 for(const x of [-.652,.038,2.555])items.push([lav,'Basin',x,84.176,.613,.473,1,1])
 part(bath,face,83.068,-3.05,-1.25)
 gate('X621',82.325,-3.05,'x',.78,1,1)
 part(linen,83.068,front,-3.05,-1.25)
 gate('T20',front,-2.355,'s',.836,-1,-1)
 part(desk,innerEnd,front,-7.03,-3.98)
 gate('X594',front,-5.79,'s',.86,-1,-1)
 items.push([bath,'Bath',-1.701,81.976,.71,1.54,-1,0],
            [bath,'Basin',-2.514,80.534,.73,.49,-1,1],
            [linen,'Press',-1.614,83.596,.51,.79,-1,0],
            [linen,'Shelf',-2.343,83.37,.971,.37,-1,1],
            [desk,'Desk',-5.381,82.063,1.427,.58,-1,1],
            [desk,'Seat',-5.338,82.826,.49,.49,1,1],
            [desk,'Press',-6.66,82.298,.51,.79,1,0])
 // The print marks 1 and 3 here, like C-103. Use narrower fitted
 // openings in all three 2.9 m bays to keep the beds against the sides.
 part('C-105',innerEnd,front,3.05,7.03)
 gate('X641',82.12,7.03,'x',.71,-1,-1)
 items.push(['C-105','Bed',6.51,83.465,.84,1.97,-1,0],
            ['C-105','Bed',3.57,83.465,.84,1.97,1,0],
            ['C-105','Desk',5.05,81.999,.924,.48,-1,1],
            ['C-105','Press',3.50,81.997,.57,.476,-1,1],
            ['C-105','Seat',4.72,83.1,.49,.49,-1,1])
 for(const x of [4.69,5.37])items.push(['C-105','Basin',x,84.205,.63,.47,1,1])
 for(const hand of [-1,1]){
   const port=hand<0,q=port?'Port':'Starboard',room=port?68:61
   const alley=cells[q+' suite alley']
   alley[1][0]=alley[2][0]=end
   const area=(name,u,v,x,y)=>part(name,u,v,hand*x,hand*y)
   const fit=(n,k,x,s,w,d,sign,axis)=>items.push([n,k,x*hand,s,w,d,sign,axis])
   const door=(id,s,x,axis,w,h,side)=>gate('X'+id,s,x*hand,axis,w,h,side)
   sharedBath({cells,q,hand,room,part:area,fit,door},[outerEnd,83.4,83.775,85.05],
              port?[532,531,536,535,527,528]:[533,534,537,538,576,577],.735)
   const n=port?'C-70':'C-63'
   area(n,85.05,end,8.33,13.57)
   door(port?501:554,85.686,8.33,'x',.86,1,hand)
   fit(n,'Bed',8.905,end-1.085,.84,1.97,hand,0)
   fit(n,'Bed',11.105,end-1.073,.84,1.97,-hand,0)
   fit(n,'Sofa',12.388,end-.416,1.72,.614,1,1)
   fit(n,'Table',12.08,87.076,.68,.68,-1,1)
   fit(n,'Basin',11.769,85.393,.73,.48,-1,1)
   fit(n,'Desk',12.686,85.408,.89,.46,-1,1)
   fit(n,'Seat',12.63,86.466,.49,.49,-1,1)
 }
 // Three tubs open on the passage in the passenger print. The
 // court drawing carries the centreline through the middle bath.
 const bathBack=88.08
 for(const [id,label,l,r,k] of [['X620','Port bath by C-114',-3.05,-1.015,-1],
                              ['T22','Centre bath behind casing',-1.015,1.015,-1],
                              ['X635','Starboard bath by C-107',1.015,3.05,1]]){
    part(label,aft,bathBack,l,r)
    const mid=(l+r)/2
    gate(id,aft,mid-k*.42,'s',.786,-k,1)
    items.push([label,'Bath',mid+k*.55,86.947,.71,1.54,-k,0],
               [label,'Basin',mid-k*.448,87.717,.73,.47,1,1])
 }
 for(const hand of [-1,1]){
   const n=hand<0?'C-114':'C-107'
   part(n,aft,end,hand*3.05,hand*7.03)
   gate(hand<0?'X596':'X643',87.98,hand*7.03,'x',.71,1,-hand)
   items.push([n,'Bed',hand*6.51,86.635,.84,1.97,-hand,0],
              [n,'Bed',hand*3.57,87.365,.84,1.97,hand,0],
              [n,'Desk',hand*4.424,88.105,.695,.48,1,1],
              [n,'Press',hand*3.522,85.884,.643,.456,-1,1],
              [n,'Seat',hand*4.49,86.985,.49,.49,hand,0])
   for(const x of [4.69,5.37])items.push([n,'Basin',hand*x,85.895,.63,.47,-1,1])
 }
 return {end,face,front,aft,bathBack,innerEnd}
}
export function crossingEdges356({cells,links},{front,aft,innerEnd}){
 cells['First-class cross passage']=[[front,-7.03],[aft,-7.03],[aft,7.03],[front,7.03]]
 cells['Port bath approach']=[[innerEnd,-3.98],[front,-3.98],[front,-3.05],[innerEnd,-3.05]]
 const mid=(front+aft)/2
 links.X595=[mid,-7.03,'x',aft-front]
 links.X642=[mid,7.03,'x',aft-front]
 links.T21=[front,-3.515,'s',.78]
}
