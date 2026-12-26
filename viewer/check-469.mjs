import {verifyWatch} from './sightlines457.mjs'
import {marks469} from './marks469.mjs'

// Absolute x, vertical aim in mm, optional eye station shift in metres
// and target shift along the glass in millimetres.
const eyes={
 165:[5.28,-32,.02],168:[5.28,-31,.02],
 175:[5.40,-31,.07,-20],176:[5.40,-29],
 184:[5.40,-39],185:[5.40,-36],
 195:[5.25,-68],198:[5.25,-69],
 205:[6.1,42],214:[6.1,45],221:[6.1,-54]
}
await verifyWatch({
 study:469,band:'G',scan:true,includeRise:true,extra:['well','fine-well','bridge','fine-bridge'],
 expected:[2,88,828,396,11],
 doorsAt:d=>d.s>0&&d.s<11&&/Forward third-class cabin|First-class baggage/.test(d.label),
 lowEyes:[205,214],seatedAims:{165:71,168:70,221:48},
 assignment(s,k,id){
   const [,,,,face,atlas,room,rise]=marks469.find(row=>row[0]===id)
   return [atlas,'R36-'+room,face,true,false,rise]
 },
 marks:marks469.map(([id,k,s,d])=>[id,k,s,d,...eyes[id]])
})
