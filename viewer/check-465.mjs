import {verifyWatch} from './sightlines457.mjs'
import {marks465} from './marks465.mjs'

// Eye distance from centreline, vertical aim (mm), optional eye station
// offset (m) and target shift aft from the pane centre (mm).
const eyes={
 164:[6.2,-50],169:[6.2,-42],
 174:[5.55,-52,.07,-20],177:[5.55,-46,.07,-20],
 190:[5.55,-66],191:[5.55,-60],
 194:[5.40,-76],196:[5.55,-76],
 204:[6.5,-26],206:[6.5,-24],
 222:[6.5,-32],229:[6.5,-38],239:[6.5,-44],
 281:[6.5,0,.07,-40],294:[7,-38]
}
await verifyWatch({
 study:465,band:'F',scan:true,extra:['well','fine-well','bridge','fine-bridge'],
 expected:[0,180,1130,540,10],
 doorsAt:d=>d.s>0&&d.s<22.18&&/Forward third-class cabin|Third-class forward berths/.test(d.label),
 seatedAims:{204:50,206:46,222:56,229:56,239:60},
 assignment(s,k,id){
   const [,,,,face,atlas,room]=marks465.find(row=>row[0]===id)
   return [atlas,room?'R36-'+room:'',face,room!==null]
 },
 marks:marks465.map(([id,k,s,d])=>[id,k,s,d,...eyes[id]])
})
