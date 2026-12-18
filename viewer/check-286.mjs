// Forward A house. Replay a registration independently of the modeled frames.
// This is a comparison, not a certificate that an opening or cabin exists.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
const read=file=>readFileSync(file,'utf8')
const q=JSON.parse(read('exterior/controls.json'))
const near=(a,b,e=.0001)=>assert(Math.abs(a-b)<e,[a,b])
const f=n=>q.frameZero-(n-.5)*.9144
const sideNames=['port','starboard']
// Court 14b, from the top left of a 1640 x 1360 crop at 8050,5650.
const strokes=[
 [1604,1487,1355,1321,1189,1058,1019,890,762,730,572,531,390,357,248],
 [1604,1482,1350,1318,1189,1061,1018,890,757,727,569,525,386,354,245]
]
const span=198.9582
const transforms={
 B:x=>(10515-(1.0010065*(8050+x)-21.673))*span/(10515-2505),
 C:x=>(10507-(.9991461*(8050+x)-13.889))*span/(10507-2510),
 local:x=>22.10+(1604-x)*(55.92-22.1)/(1604-246.5)
}
// Keep 5 short passages or strips. Fit longitudinal walls before consulting
// the elevation. Keep the wider 26..33 banks free to span 5 pitches.
const gaps=[2,5,8,10,12],options=[]
function enumerate(walls){
 const here=walls.at(-1),j=walls.length-1
 if(j===14){
   if(here===40)options.push(walls)
   return
 }
 for(const n of gaps.includes(j)?[1]:[9,11].includes(j)?[3,4,5]:[3,4]){
   if(here-n>=40)enumerate([...walls,here-n])
 }
}
enumerate([77])
const best=Object.entries(transforms).map(([label,station])=>{
 const trials=options.map(bounds=>{
   const errors=strokes.flatMap(bank=>bank.map((x,i)=>f(bounds[i])-station(x)))
   return {bounds,rms:Math.sqrt(errors.reduce((v,x)=>v+x*x,0)/errors.length),max:Math.max(...errors.map(Math.abs))}
 }).sort((a,b)=>a.rms-b.rms)
 const fit=trials[0]
 console.log(label,options.length,'fits, best and next RMS (m)',fit.rms,trials[1].rms,'max',fit.max,fit.bounds.join('/'))
 assert(fit.rms<.35&&fit.max<.56)
 return fit.bounds
})
const [B,C,local]=best
// Study 289. White Star Line, Love L2021.003.002, photograph 2.
// From a 1900 × 915 region at (1970,670). Calibrate each bank between
// its own end walls. Treat both sources equally despite the blur.
const love=[
 [1793,1664,1543,1515,1387,1256,1225,1096,968,938,792,754,607,581,470],
 [1797,1671,1549,1522,1395,1263,1235,1102,976,946,800,761,615,587,478]
]
const rms=a=>Math.sqrt(a.reduce((n,x)=>n+x*x,0)/a.length)
const joint=options.map(frame=>{
 const paper=love.flatMap(row=>row.map((x,i)=>f(frame[i])-22.10-(row[0]-x)*33.82/(row[0]-row.at(-1))))
 const court=strokes.flatMap(row=>row.map((x,i)=>f(frame[i])-transforms.local(x)))
 return {frame,paper:rms(paper),both:rms([...paper,...court])}
}).sort((a,b)=>a.both-b.both)
assert.equal(joint.length,245)
assert.deepEqual(joint[0].frame,local)
near(joint[0].both,.20211)
near(joint[1].both,.21260)
const independent=[...joint].sort((a,b)=>a.paper-b.paper)
assert.deepEqual(independent[0].frame,local.map((n,i)=>i===1?73:n))
near(independent[0].paper,.19513)
console.log('Love and 14b · joint RMS',joint[0].both,'runner-up',joint[1].both)
assert.deepEqual(B,[77,74,71,70,66,63,62,58,55,54,49,48,44,43,40])
assert.deepEqual(C,[77,74,71,70,66,63,62,58,54,53,49,48,44,43,40])
assert.deepEqual(local,[77,74,70,69,66,62,61,58,54,53,49,48,44,43,40])
// Bob Read, sheet 6. Frame 40F at x 2657.4, pitch 18 PDF points.
// The first symbol forward is dashed inside the external stair enclosure.
const columns=[3224.4,3188.46,3170.46,3134.46,3098.46,3062.46,3044.46,3026.46,2990.46,
 2954.46,2918.46,2900.46,2882.46,2846.46,2774.46,2738.46,2720.46,2684.46]
const lights=columns.map(x=>f(40+(x-2657.4)/18))
const windows=read('docs/spaces/windows28.csv').trim().split('\n').slice(1).map(r=>r.split(','))
const index=(a,s)=>a.findIndex(n=>f(n)>s)-1
const names=[
 ['A-4','A-8','L1','A-12','A-16','L2','A-20','A-24','L3','A-28','strip','A-32','L4','A-34'],
 ['A-3','A-7','L1','A-11','A-17','L2','A-21','A-25','L3','A-29','strip','A-33','L4','A-35']
]
const inboard=[
 ['A-2','A-6',null,'A-10','A-14',null,'A-18','A-22',null,'A-26',null,'A-30'],
 ['A-1','A-5',null,'A-9','A-15',null,'A-19','A-23',null,'A-27',null,'A-31']
]
const cabins=[...names,...inboard].flat().filter(v=>v?.startsWith('A-')).map(n=>+n.slice(2)).sort((a,b)=>a-b)
assert.deepEqual(cabins,Array.from({length:35},(_,i)=>i+1).filter(n=>n!==13))
const triples=[3,4,34,35]
assert.equal(cabins.reduce((sum,n)=>sum+(triples.includes(n)?3:1),0),42)
const lines=['side,profile_x_pt,station_m,symbol,via_B,via_C,local,agreement']
for(const [side,labels] of names.entries()){
 let stable=0
 for(const [i,t] of lights.entries()){
   const owners=best.map(b=>{
     const j=index(b,t)
     // Clearance on the candidate partition centres with 84 mm walls,
     // 640 mm openings and 60 mm projection each end of the stool.
     assert(Math.min(t-f(b[j]),f(b[j+1])-t)>.042+.32+.06)
     return labels[j]
   })
   const agree=new Set(owners).size===1
   if(agree)stable++
   lines.push([sideNames[side],columns[i].toFixed(2),t.toFixed(3),i?'solid':'dashed',...owners,agree?'same in three trials':'varies'].join(','))
 }
 console.log(sideNames[side],stable,'of',lights.length,'same trial owner or bay')
 // Replay the old 286 schedule, then verify the 289 local fit against the same columns.
 const sideRows=windows.filter(r=>r[0]==='A'&&r[1]===sideNames[side]&&r[8]==='shell.Cabin.pane')
 const front=windows.filter(r=>r[0]==='A'&&r[1]===sideNames[side]&&r[8]==='shell.A.Front.pane')
 assert.equal(sideRows.length,18)
 assert.equal(front.length,5)
 const moved=sideRows.map(r=>+r[2]).sort((a,b)=>a-b)
 assert(moved.every((t,i)=>Math.abs(lights[i]-t)<.004))
 const existing=[28.75,29.65,31.5,33.33,35.16,36.1,37,38.83,40.65,42.48,43.4,44.31,46.14,47.97]
 assert(existing.slice(0,13).every((t,i)=>Math.abs(lights[i+1]-t)<.24))
 near(existing[13],47.97)
 assert(Math.abs(existing[13]-q.expansion[0])<.32)
 assert(!lights.some(t=>Math.abs(t-q.expansion[0])<.42))
}
// The B cabin window work ends at the after Grand. Keep the separate
// restaurant group visible as its own issue.
const bays=windows.filter(r=>r[8]==='shell.B.Window.glass'||r[8]==='shell.B.Window.pane')
const before=bays.filter(r=>+r[2]<136.2),beyond=bays.filter(r=>+r[2]>=136.2)
assert.equal(before.length,87)
assert(before.every(r=>r[8]==='shell.B.Window.pane'))
assert.equal(beyond.length,24)
console.log('87 B window panes before 136.20,',beyond.length,'later marks for restaurant and service review')
const file='docs/spaces/first286.csv',csv=lines.join('\n')+'\n'
if(process.argv.includes('--write286'))writeFileSync(file,csv)
assert.equal(read(file),csv)

// A continuous reading of the room plan. Keep this separate from all three
// snapped trial banks. Do not use these centres as modeled door thresholds.
const roomLines=['space,atlas_context,side,role,berths,fore_col,aft_col,via_B_fore_m,via_B_aft_m,via_C_fore_m,via_C_aft_m,access_reading']
function room(name,side,role,count,x,y,access){
 const atlas=/^A0/.test(name)?name:role==='centre pair'?'A030':side==='port'?'A028':'A029'
 const row=[name,atlas,side,role,count,x+8050,y+8050]
 assert(x>y)
 for(const t of [transforms.B,transforms.C])row.push(t(x).toFixed(3),t(y).toFixed(3))
 assert(![...row,access].some(s=>String(s).includes(',')))
 roomLines.push([...row,access].join(','))
}
for(const [j,side] of sideNames.entries()){
 const edge=strokes[j]
 room(j?'A027':'A026',side,'longitudinal alley','',edge[0],473,'baize symbol to Grand')
 for(const [i,n] of names[j].entries()){
   const access=i===0?'main alley':i===10?'short return from main alley':
     gaps.includes(i)?'unresolved closure at end of spur':
     [1,4,7,11].includes(i)?'aft wall from spur':'forward wall from spur'
   if(gaps.includes(i)){
     room(n,side,i===10?'unlettered strip':'spur and L mark','',edge[i],edge[i+1],access)
     continue
   }
   const k=+n.slice(2)
   room(n,side,'outboard',triples.includes(k)?3:1,edge[i],edge[i+1],access)
   if(inboard[j][i])room(inboard[j][i],side,i?'inboard':'centre pair',1,edge[i],i?edge[i+1]:1515,access)
 }
}
for(const [name,a,b,role,entry] of [
 ['A030',1515,1427,'three bath marks and pantry','thresholds unclear'],
 ['A030',1427,1390,'forward cross passage','between alleys'],
 ['A030',1390,1283,'gentlemen’s lavatory and service','lavatory symbol to port alley'],
 ['A031',1283,1204,'vent and fan trunk','mechanical reserve'],
 ['A031',1204,800,'boiler casing','mechanical reserve'],
 ['A031',800,703,'vent and fan trunk','mechanical reserve'],
 ['A032',703,572,'stewardess and ladies’ lavatory','lavatory symbol on aft wall'],
 ['A032',572,538,'aft cross passage','between alleys'],
 ['A032',538,452,'three bath marks','thresholds unclear']
])room(name,'centre',role,'',a,b,entry)
assert.equal(roomLines.length,1+34+2+10+9)
const rooms='docs/spaces/rooms286.csv',body=roomLines.join('\n')+'\n'
if(process.argv.includes('--write286'))writeFileSync(rooms,body)
assert.equal(read(rooms),body)
