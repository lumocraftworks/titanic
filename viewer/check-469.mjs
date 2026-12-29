import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {verifyWatch} from './sightlines457.mjs'
import {marks469} from './marks469.mjs'

// Absolute x, vertical aim in mm, optional eye station shift in metres
// and target shift along the glass in millimetres.
const eyes={
 165:[5.28,-32,.02],168:[5.28,-31,.02],
 175:[5.40,-31,.07,-20],176:[5.40,-29],
 184:[5.40,-39],185:[5.40,-36],
 195:[5.25,-68],198:[5.25,-69],
 205:[6.1,42],214:[6.76,62,.01],221:[6.1,-54]
}
// Preserve the straight-bank trial as a dated comparison. Run the
// baggage rooms live, with eye 214 on the new port landing. Study 481 covers the eight replaced cuts.
const archive=readFileSync('docs/spaces/sightlines469.csv','utf8').trim().split('\n').slice(1)
assert.equal(archive.length,11)
for(const [i,[id,k,s,d,,,,rise]] of marks469.slice(0,8).entries()){
 const r=archive[i].split(','),[u,aim,dt=0,aft=0]=eyes[id]
 assert.deepEqual([+r[0],+r[2],r[3],r[4],+r[6],+r[7],+r[10],+r[11],+r[12],+r[13],+r[14]],
   [id,s,k<0?'G004':'G006','R36-'+[215,177,216,178,216,178,179,217][i],d,k*7.643,k*u,+(s+dt).toFixed(2),aft,aim,rise*1000])
 assert(+r[17]>=5&&(+r[18]>0)===(i<2))
}
await verifyWatch({
 archive:true,
 study:469,band:'G',scan:true,includeRise:true,extra:['well','fine-well','bridge','fine-bridge'],
 expected:[2,6,226,108,3],
 doorsAt:d=>d.s>0&&d.s<11&&/First-class baggage/.test(d.label),
 lowEyes:[205,214],seatedAims:{221:48},
 assignment(s,k,id){
   const [,,,,face,atlas,room,rise]=marks469.find(row=>row[0]===id)
   return [atlas,'R36-'+room,face,true,false,rise]
 },
 marks:marks469.slice(8).map(([id,k,s,d])=>[id,k,s,d,...eyes[id]])
})
