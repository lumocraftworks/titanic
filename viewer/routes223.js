// Follow the actual side opening, never the inferred X869/X870 door.
export function routes223(roundTrip){
 for(const hand of [-1,1]){
   const aisle=hand*4.27,landing=hand*3.08,flight=hand*.6371
   const access=[[aisle,hand<0?206.52:204.16,'N'],[aisle,205.10,'N'],
     [landing,205.10,'N'],[landing,203.04,'N']]
   roundTrip([...access,...(hand>0?[[-3.08,203.04,'N']]:[]),[-5.78,203.04,'E'],[-5.78,199.39,'E'],[-3.36,199.39,'E'],[-3.36,192,'E']])
   roundTrip([...access,[flight,203.04,'N'],[flight,207.7,'h'],[landing,207.7,'h'],
     [landing,203,'h'],[flight,203,'h'],[flight,207.7,'i']])
 }
}
