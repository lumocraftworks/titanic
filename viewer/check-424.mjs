// E Deck starboard. Refit the twenty marks before assigning the next cabins.
// --write updates only the study drawing and comparison ledger.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {nav as current} from './walk.js'
import nav from './branch420-baseline.json' with {type:'json'}
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const near=(a,b,t=.0001)=>assert(Math.abs(a-b)<t,[a,b])
const mean=a=>a.reduce((n,v)=>n+v,0)/a.length
const mm=n=>Math.round(1000*n)
const overlap=(a,b,c,d)=>Math.max(0,Math.min(b,d)-Math.max(a,c))
const json=name=>JSON.parse(readFileSync('exterior/'+name+'.json','utf8'))
const ports=json('openings').starboard.ports.filter(([s,h])=>s>15&&s<70&&h> -8&&h< -6)
const stations=ports.map(([s])=>s)
// White Star L2021.003.002, 004. Full-resolution x, counting from the left.
const marks=[3713,3630.5,3557.5,3475.5,3443,
             3381,3292.5,3229.5,3142,3110,
             3018,2958,2896,2809,2770,
             2690.5,2622,2539,2473.5,2429]
const pairs=(a,gap)=>a.flatMap((x,i)=>i&&Math.abs(x-a[i-1])<gap?[i]:[])
const photographed=pairs(marks,50)
assert.deepEqual(photographed,[4,9,14,19])
function fit(start,hold=-1){
 const y=stations.slice(start,start+marks.length)
 assert.equal(y.length,marks.length)
 const keep=marks.map((_,i)=>i).filter(i=>Math.floor(i/5)!==hold)
 const cx=mean(keep.map(i=>marks[i])),cs=mean(keep.map(i=>y[i]))
 const slope=mean(keep.map(i=>(marks[i]-cx)*(y[i]-cs)))/mean(keep.map(i=>(marks[i]-cx)**2))
 const station=x=>cs+(x-cx)*slope
 const errors=marks.map((x,i)=>station(x)-y[i])
 const rms=Math.sqrt(mean(errors.map(e=>e*e)))
 const matched=pairs(y,1.1).filter(i=>photographed.includes(i)).length
 return {station,y,errors,rms,slope,matched}
}
const runs=Array.from({length:7},(_,i)=>fit(i))
const best=runs.reduce((a,b)=>a.rms<b.rms?a:b)
assert.equal(runs.indexOf(best),1)
assert.deepEqual(runs.map(r=>mm(r.rms)),[385,155,407,445,457,385,229])
assert.equal(runs[0].matched,0)
assert.equal(best.matched,4)
near(best.slope,-.024340404,.000000001)
const held=marks.map((x,i)=>fit(1,Math.floor(i/5)).station(x))
assert.deepEqual(held.slice(0,5).map(mm),[18060,20059,21828,23815,24603])
assert(held.every((s,i)=>Math.abs(s-best.y[i])<.4))
// A single 3 px reading change must not change the choice of starting mark.
for(const [i,x] of marks.entries())for(const delta of [-3,3]){
 marks[i]=x+delta
 const trial=runs.map((_,offset)=>fit(offset).rms)
 assert.equal(trial.indexOf(Math.min(...trial)),1)
 marks[i]=x
}
const [axis,front,back]=nav.eBranch413
near(axis,18.18);near(back-front,.71)
const [a,b,c,d,e,f,g,hull8,j,k]=best.y
const firstSplit=(d+e)/2,nextSplit=(j+k)/2
near(firstSplit,24);near(nextSplit,32.225)
const photos=[3748,3624.5,3458,3286,3124].map(best.station)
// Comparative E plate, 26,000 px wide, both stair ends from study 405.
const plate=[20428,20123,19720,19327,18916].map(x=>13.36+(20680-x)*2.88/270)
assert.deepEqual(plate.map(mm),[16048,19301,23600,27792,32176])
assert.deepEqual(photos.map(mm),[17101,20107,24160,28347,32290])
const room=id=>atlas.spaces.find(o=>o.id===id)
const live=Object.values(nav.lowerRooms).slice(0,5)
const [level,start,end,left,right]=live[0]
near(current.eBranch413[0],b);near(current.eBranch428[0],g)
assert.deepEqual(room('E042').box.slice(0,2),current.eBranch428.slice(1))
assert.deepEqual(room('E090').box.slice(0,2),current.eBranch413.slice(1,3))
assert.equal(level,'E')
assert.equal(start,21.62)
assert.equal(room('E100').box[0],nextSplit)
const openings=nav.leaves.filter(o=>o.level==='E'&&o.family==='LowerLeaf'&&Math.abs(o.x-left)<.001&&o.s>=start&&o.s<live[4][1])
assert.equal(openings.length,4)
near(openings[0].s,23.27)
near(openings.at(-1).s,32.1625)
assert(Math.abs(openings.at(-1).s-nextSplit)<openings.at(-1).w/2)
const obstacles=nav.obstacles.filter(([q,u,v,x,y])=>q==='E'&&x>=left&&y<=right&&u>=21.58&&v<=end+.038)
const transverse=obstacles.find(([,u,v,x,y])=>u<start&&v>start&&x===left&&y===right)
const shift=b-axis
const endBeds=nav.fit416.filter(([id,,,s])=>['E-3','E-4'].includes(id)&&s>20)
assert.equal(endBeds.length,2)
for(const [,,x,s,w,h] of endBeds){
 const [,u,v,l,r]=transverse
 near(overlap(u,v,s+shift-h/2,s+shift+h/2),.074)
 near(overlap(l,r,x-w/2,x+w/2),w)
}
const [,,x,s,w,h]=endBeds.find(([id])=>id==='E-4')
const [,T,t,W,H]=nav.fittings63.find(([q,,t,,,n])=>q==='E'&&n==='bunk'&&t>start&&t<23)
const [,U,u,L,V]=nav.fittings63.find(([q,,t,,,n])=>q==='E'&&n==='wash'&&t>start&&t<end)
near(overlap(s+shift-h/2,s+shift+h/2,t-H/2,t+H/2),.64)
near(overlap(s+shift-h/2,s+shift+h/2,u-V/2,u+V/2),.314)
assert(json('ports259').some(([side,z])=>side===1&&z===c))
const rows=json('ports245')
for(const z of [d,e,f,g,hull8,j,k])assert(rows.some(([side,s,,,q])=>side===1&&q==='E'&&s===z))
console.log({rms_mm:runs.map(r=>mm(r.rms)),matches:runs.map(r=>r.matched),shift,firstSplit,nextSplit})
near(overlap(x-w/2,x+w/2,T-W/2,T+W/2),w)
near(overlap(x-w/2,x+w/2,U-L/2,U+L/2),.419)
const output=(file,value)=>{
 if(process.argv.includes('--write'))writeFileSync(file,value)
 else assert.equal(readFileSync(file,'utf8'),value)
}
const role=['E-2','E-1 to E-4 branch','E-4','E-3 tandem','E-5 tandem',
 'E-6','E-5 to E-8 branch','E-8','E-7 tandem','E-9 tandem']
const data=['mark,love004_x_px,spacing,old_start_series_m,revised_series_m,fitted_m,residual_mm,held_out_m,live_outboard_bay_420,proposed_use,status']
function liveID(s){
 for(const i of [320,319,322,321,127,128,129,130,131]){
   const [,u,v]=nav.lowerRooms[i]
   if(s>=u&&s<=v)return 'R36-'+(i+1)
 }
 if(s>=front&&s<=back)return 'E090'
 return 'outside study'
}
for(const [i,p] of marks.entries()){
 const pair=photographed.includes(i)?'second':photographed.includes(i+1)?'first':'single'
 data.push([i+1,p,pair,runs[0].y[i].toFixed(2),best.y[i].toFixed(2),best.station(p).toFixed(3),
   mm(best.errors[i]),held[i].toFixed(3),liveID(best.y[i]),role[i]??'control only',
   i<10?'inferred assignment':'registration only'].join(','))
}
output('docs/spaces/registration424.csv',data.join('\n')+'\n')

const ink='#19384d',sea='#00665f',brown='#98401f',paper='#faf9f2',grey='#e4e5de',mint='#c6e6dc'
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="810" viewBox="0 0 1160 810" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">Starboard E Deck from the forward gangway</title>\n'+
 '<desc id="desc">Four paired lights match the longer White Star plan fit. The first branch moves from 18.18 to 19.90 metres in the proposed layout only. A second branch would replace four direct entries.</desc>\n'+
 '<rect width="1160" height="810" fill="'+paper+'"/><g font-family="Arial,sans-serif">\n'
function text(x,y,label,size=16,color=ink,bold=false,anchor='start'){
 svg+='<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+color+'" font-weight="'+(bold?700:400)+'">'+label+'</text>\n'
}
function rect(x,y,w,h,fill){
 svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'"/>\n'
}
function line(x,y,z,v,color,size=1,dash='none'){
 svg+='<line x1="'+x+'" y1="'+y+'" x2="'+z+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+size+'" stroke-dasharray="'+dash+'"/>\n'
}
text(44,49,'E Deck    /    One opening farther aft',31,ink,true)
text(44,86,'Starboard side     ·     Bow to the left     ·     Stations in metres aft of the forecastle break',18,sea)
text(44,137,'Where the four pairs land',21,ink,true)
text(1110,136,'Dark green marks identify close pairs',16,sea,false,'end')
const P=s=>230+(s-15)*25.2
for(const [i,[label,series]] of [
 ['Hull register',stations.slice(0,21)],['White Star fit',marks.map(best.station)],['Earlier start',marks.map(runs[0].station)]
].entries()){
 const y=183+i*47
 text(44,y+5,label,17,i===2?brown:ink,true)
 line(P(15),y,P(50),y,grey,4)
 for(const [j,s] of series.entries()){
   const close=i?photographed:pairs(series,1.1)
   const pair=close.includes(j)||close.includes(j+1)
   rect(P(s)-2,y-(pair?13:8),4,pair?26:16,pair?(i===2?brown:sea):'#82929a')
 }
}
for(const i of photographed){
 const x=P((best.y[i]+best.y[i-1])/2)
 line(x,162,x,248,sea,1,'3 3')
 text(x,164,((best.y[i]+best.y[i-1])/2).toFixed(2),14,sea,true,'middle')
}
text(44,325,'The earlier starting mark misses all four pairs. Both fits above use the same twenty marks.',17,brown)
text(44,378,'What has to move together',21,ink,true)
text(1110,378,'Longitudinal extents only    /    No transverse scale',15,ink,false,'end')
const X=s=>159+(s-15)*44
function band(u,v,y,label,color){
 rect(X(u),y,X(v)-X(u)-2,54,color)
 text((X(u)+X(v))/2,y+33,label,16,ink,true,'middle')
}
const split=nav.lowerRooms[319][1]
text(44,457,'Live model',17,ink,true)
band(split,front,424,'E-1/2',grey)
band(front,back,424,'',sea)
band(back,start,424,'E-3/4',grey)
for(const [i,[,u,v]] of live.entries())band(u,v,424,'R36-'+(128+i),i===4?grey:'#f2d8c5')
for(const o of openings)line(X(o.s),424,X(o.s),411,brown,5)
text(44,574,'Trial only',17,sea,true)
band(photos[0],b-.4,541,'E-1/2',mint)
band(b-.4,b+.4,541,'',sea)
band(b+.4,firstSplit,541,'E-3/4',mint)
band(firstSplit,g-.4,541,'E-5/6',mint)
band(g-.4,g+.4,541,'',sea)
band(g+.4,nextSplit,541,'E-7/8',mint)
band(nextSplit,live[4][2],541,'Next group',grey)
for(const [s,label] of [[axis,'18.18'],[b,'19.90'],[firstSplit,'24.00'],[g,'28.10'],[nextSplit,'32.225']]){
 const live=s===axis
 line(X(s),live?478:524,X(s),live?491:541,ink,1)
 text(X(s),live?507:519,label,15,live?ink:sea,true,'middle')
}
for(const s of stations.filter(s=>s<36.46)){
 line(X(s),599,X(s),612,s===16.25?brown:ink,3)
 text(X(s),631,s.toFixed(2),13,s===16.25?brown:ink,false,'middle')
}
text(44,629,'Side lights',16,ink,true)
text(44,683,'The short brown ticks mark four existing alley doors. The trial groups those rooms around one branch.',17,ink)
text(44,715,'The 16.25 m light remains unassigned. A possible opening between E-3 and E-5 still needs confirmation.',17,brown)
text(44,768,'424    /    Love collection L2021.003.002    ·    Photograph 004    ·    Comparative E plate    ·    Starboard opening register',15,sea,true)
svg+='</g></svg>\n'
output('docs/plan-424.svg',svg)
