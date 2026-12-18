// The centre of the wash crossing has no division. The passage into
// the men's lavatory starts to port of centre between the baths.
export function wash348(p,{gate,panels,items}){
 const {cells}=p
 const start=23.9872,front=24.9016,turn=26.7304,back=30.388
 const part=(name,a,b,l,r)=>cells[name]=[[a,l],[b,l],[b,r],[a,r]]
 const lav='Gentlemen’s lavatory',linen='Starboard linen'
 for(const side of ['Port','Starboard']){
   delete cells[side+' wash passage']
   delete cells[side+' lavatory']
   delete p.protected[side+' lavatory']
 }
 part('Wash crossing',start,front,-5.15,5.15)
 part('Lavatory approach',front,turn,-1.06,-.14)
 gate('T16',front,-.6,'s',.76,0,0)
 delete panels.T16
 gate('X469',turn,-.6,'s',.76,-1,1)
 const baths=[['T10',-2.8,-1.06],['X470',-.14,1.62],['T11',1.62,3.38]]
 for(const [i,[id,l,r]] of baths.entries()){
   const name='Forward bath '+(i+1),hand=i===1?-1:1
   part(name,front,turn,l,r)
   gate(id,front,(l+r)/2+.326*hand,'s',.74,hand,1)
   items.push([name,'Bath',(l+r)/2-.41*hand,25.816,.71,1.54,hand,0])
 }
 cells[lav]=[[turn,-2.8],[back,-2.8],[back,-.64],[28.5592,-.64],[28.5592,2.8],[turn,2.8]]
 for(let i=0;i<4;i++){
   const name='Forward WC '+(i+1),x=+(-.64+i*.86).toFixed(2)
   part(name,28.5592,back,x,+((x+.86).toFixed(2)))
   gate('T'+(12+i),28.5592,x+.43,'s',.71,i<2?-1:1,1)
   items.push([name,'WC',x+.43,29.86,.57,.76,1,1])
 }
 for(const x of [-2.34,-1.72,-1.10])items.push([lav,'Basin',x,29.98,.59,.5,1,1])
 // The linen room is shorter than C-50 and notched around the third tub.
 cells[linen]=[[front,3.38],[turn,3.38],[turn,2.8],[27.6448,2.8],[27.6448,5.15],[front,5.15]]
 p.protected[linen][0][1]=[27.187,3.148,.395,.255]
 p.protected[linen][1][1]=[25.659,3.675,.59,.185]
 gate('X473',26.59,5.15,'x',.79,1,-1)
 gate('X423',25.534,-5.15,'x',.86,-1,1)
 cells['C-45'][0][0]=cells['C-45'][3][0]=27.6448
 gate('X474',28.275,5.15,'x',.86,-1,-1)
 return {start,front,back}
}

// Register open edges after the wall builder. An atlas boundary here
// must not introduce a jamb, lintel or threshold in the walking model.
export function edges348({cells,links},{start,front}){
 const mid=(start+front)/2
 delete cells['Wash crossing']
 for(const side of [-1,1]){
   const name=(side<0?'Port':'Starboard')+' wash passage'
   cells[name]=[[start,0],[front,0],[front,side*5.15],[start,side*5.15]]
 }
 links.X1234=[mid,0,'x',.78]
 // The old seam lies inside the bath. Resume it at the branch mouth.
 const r=cells['Starboard Grand return']
 r[0][1]=r[1][1]=6.45
 const hall=cells['Forward Grand and lifts']
 hall.splice(-2,1,[64.6,6.45],[56.9056,6.45],[56.9056,5.15])
 links.X1140=[57.3628,6.45,'x',.78]
 for(const [id,sign] of [['X338',-1],['X339',1]])links[id]=[66.0496,sign*7.68,'s',1.3]
}
