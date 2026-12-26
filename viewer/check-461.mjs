import {verifyWatch} from './sightlines457.mjs'
import {marks461} from './marks461.mjs'

await verifyWatch({
 study:461,band:'E',level:'E',scan:true,extra:['well','fine-well'],
 expected:[0,84,1054,504,11],
 // The aft wall is 143 mm behind the last pair of centres.
 wallFactor:1.20,
 doorsAt:d=>d.s>=-4.21&&d.s<9.08&&/Seamen’s quarters|Crew washrooms|Forward lavatories/.test(d.label),
 seatedAims:{201:70,202:70,210:70,211:70},
 assignment(s,k,id){
   const [,,,,face,atlas,room]=marks461.find(row=>row[0]===id)
   return [atlas,'R36-'+room,face,true,s<0]
 },
 marks:marks461.map(([id,k,s,x,,,,ds=0,up=0])=>[id,k,s,300,x,up,ds])
})
