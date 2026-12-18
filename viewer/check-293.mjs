// White Star Line c.1912. Love L2021.003.002, second photograph, A Deck.
// The input columns and rows are local to the 1900 × 915 crop at 1970,670.
// Bow right, port above. Signed transverse model x increases to starboard.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
const read=f=>readFileSync(f,'utf8')
const nav=JSON.parse(read('dist/form/routes.json'))
const {rooms,walks,lights}=nav.house289
const court=read('docs/spaces/rooms286.csv').trim().split('\n').slice(1).map(r=>r.split(','))
// Observed wall strokes from the Love registration in check-286.
const walls=[
 [1793,1664,1543,1515,1387,1256,1225,1096,968,938,792,754,607,581,470],
 [1797,1671,1549,1522,1395,1263,1235,1102,976,946,800,761,615,587,478]
]
// Cabin, longitudinal band, upper and lower compartment edges in the image,
// centre of inboard numbered rectangle, centre of oval group, second bed if
// visible. Centres are approximate readings, not dimensioned coordinates.
const trace=[
 [2,-1,353,466,1742,444,1708,421],
 [4,0,114,308,1747,293,1677,222,1700,139],
 [6,1,210,308,1625,288,1561,238],
 [8,1,113,210,1626,192,1561,139],
 [10,3,207,307,1425,289,1499,238],
 [12,3,110,207,1425,192,1497,136],
 [14,4,207,307,1343,289,1267,237],
 [16,4,109,207,1342,192,1267,136],
 [18,6,205,306,1135,289,1208,236],
 [20,6,106,205,1134,190,1207,136],
 [22,7,205,306,1054,289,986,236],
 [24,7,104,205,1054,189,985,135],
 [26,9,203,305,835,289,924,231],
 [28,9,100,203,834,188,920,133],
 [30,11,201,304,712,286,626,256],
 [32,11,97,201,712,186,624,131],
 [34,13,95,252,518,235,567,163,537,115],
 [1,-1,466,585,1744,489,1708,521],
 [3,0,630,826,1748,650,1688,722,1713,804],
 [5,1,631,727,1633,652,1568,708],
 [7,1,727,827,1633,751,1569,804],
 [9,3,632,730,1435,652,1507,705],
 [11,3,730,828,1434,752,1507,806],
 [15,4,632,730,1351,652,1278,707],
 [17,4,730,830,1350,752,1279,806],
 [19,6,633,732,1144,652,1216,707],
 [21,6,732,832,1143,754,1216,808],
 [23,7,633,733,1063,653,994,708],
 [25,7,733,833,1063,755,994,809],
 [27,9,634,734,844,654,933,710],
 [29,9,734,835,844,755,933,812],
 [31,11,635,735,720,655,635,680],
 [33,11,735,836,720,756,635,811],
 [35,13,686,838,536,706,574,770,549,817]
]
// Dark-stroke pairs bracketing each numbered rectangle. Each side of
// the hand reading is searched separately. Some include a partition line.
// These are diagnostic only. They never set dimensions for the trial.
const edges=[
 [1697,1785],[1720,1780],[1663,1736],[1592,1661],[1590,1658],
 [1389,1464],[1386,1462],[1310,1388],[1307,1386],[1097,1175],
 [1096,1172],[1019,1097],[1018,1096],[798,878],[791,872],
 [679,755],[679,749],[473,562],[500,578],
 [1711,1786],[1721,1785],[1675,1751],[1602,1670],[1604,1672],
 [1396,1470],[1398,1471],[1317,1396],[1320,1393],[1104,1181],
 [1107,1183],[1029,1104],[1031,1101],[799,882],[806,884],
 [686,760],[688,761],[491,563],[509,586]
]
let number=0
const table=[['room','side','mark','interpretation','confidence','fore_col','aft_col','top_row','bottom_row','mark_col','mark_row',
 'alongside','raw_x_m','raw_station_m','trial_width_m','trial_length_m','trial_x_m','trial_station_m','shift_m','flags','clear_mark_trials_of_9','room_result','aft_stroke','fore_stroke','midpoint_delta_px']]
const f=n=>n.toFixed(3)
const rect=(x,s,w,h)=>[s-h/2,s+h/2,x-w/2,x+w/2]
const overlap=([a,b,l,r],[u,v,L,R])=>a<v&&b>u&&l<R&&r>L
const clamp=(x,a,b)=>a<=b?Math.max(a,Math.min(b,x)):(a+b)/2
const counts={},byRoom=new Map(),sensitivity=[]
const tally=label=>counts[label]=(counts[label]||0)+1
for(const [n,i,top,bottom,u,v,c,d,U,V] of trace){
 const name='A-'+n,side=n%2?'starboard':'port',sign=n%2?1:-1
 assert(!byRoom.has(name))
 const paper=court.find(r=>r[0]===name)
 assert.equal(paper[2],side)
 assert.equal(+paper[4],U?3:1)
 const [,a,b,l,r]=rooms.find(([room])=>room===name)
 const [fore,aft]=i<0?(n===2?[1793,1695]:[1797,1695]):walls[n%2].slice(i,i+2)
 const door=nav.leaves.find(t=>t.study===289&&t.label===name)
 const route=walks.find(([id])=>id===name)[1]
 const blockers=nav.obstacles.filter(([k])=>k==='A').map(([,u,v,L,R])=>[u,v,L,R])
 const items=[]
 byRoom.set(name,items)
 // A clear gap must remain between the lower bed and the moving leaf.
 // Sample its centreline every 10 mm and every degree, with a 100 mm
 // reserve including the 81 mm handle projection and sampling error.
 function swing(box){
   const hx=door.x-door.w*door.ux/2,hs=door.s-door.w*door.us/2
   for(let j=0;j<=90;j++){
     const angle=door.turn*Math.PI*j/180
     const dx=door.ux*Math.cos(angle)+door.us*Math.sin(angle)
     const ds=door.us*Math.cos(angle)-door.ux*Math.sin(angle)
     for(let k=0;k<=80;k++){
       const t=door.w*k/80
       if(overlap(box,rect(hx+t*dx,hs+t*ds,.20,.20)))return true
     }
   }
   return false
 }
 function probe(col,row,width,length,end=b){
   assert(col>aft&&col<fore&&row>top&&row<bottom)
   const x0=l+(row-top)*(r-l)/(bottom-top),s0=a+(fore-col)*(end-a)/(fore-aft)
   // Fit the symbol centre locally, never shrink a bed to pass.
   // The two centre rooms have a solid front and a reserve at the rear.
   const low=a+(a===22.1?.084:.042)+.02
   const high=end-(b===55.92?.084:n<=2?0:.042)-.02
   const x=clamp(x0,l+.062+width/2,r-.062-width/2)
   const s=clamp(s0,low+length/2,high-length/2)
   const box=rect(x,s,width,length),shift=Math.hypot(x-x0,s-s0)
   const flags=[]
   if(high-low<length||r-l-.124<width)flags.push('short envelope')
   if(end===b&&blockers.some(other=>overlap(box,other)))flags.push('wall')
   if(swing(box))flags.push('swing')
   const [[x1,s1],[x2,s2]]=route.slice(-2)
   if(overlap(box,rect((x1+x2)/2,(s1+s2)/2,Math.abs(x2-x1)+.42,Math.abs(s2-s1)+.42)))flags.push('entry path')
   if(shift>.20)flags.push('shift over 200 mm')
   if(lights.some(t=>overlap(box,rect(sign*9.40,t,.26,.76)))||
      [1.13,2.68,3.56,5.99,7.58].some(t=>overlap(box,rect(sign*t,22.22,.75,.24))))flags.push('sill elevation')
   return {box,flags,packed:[x0,s0,width,length,x,s,shift].map(f)}
 }
 function place(mark,kind,status,along,col,row,width,length){
   const trials=[]
   for(const dc of [0,-5,5])for(const dr of [0,-5,5])trials.push(probe(col+dc,row+dr,width,length))
   const {box,flags,packed}=trials[0]
   items.push({box,flags,trials,row:[name,side,mark,kind,status,fore,aft,top,bottom,col,row,along,...packed]})
 }
 const early=n===3||n===4,late=n===34||n===35
 place(early?'2+3':late?'1+2':'1','bed footprint',n<=2?'tight read':'numbered','inboard',u,v,.81,1.97)
 if(U)place(early?'1':'3','bed footprint',n===34?'faint digit':'numbered','outboard',U,V,.81,1.97)
 const weak=[1,2,30,31].includes(n)
 place('oval group',U?'possible paired basin':'possible basin',weak?'partly obscured':'comparative',
       c>(fore+aft)/2?'forward':'aft',c,d,U?1.10:.74,.52)
 // A nominal fit is insufficient. Compare each candidate against every
 // independently displaced neighbour. Sill height remains a separate hold.
 const fits=t=>t.flags.every(v=>v==='sill elevation')
 for(const item of items){
   item.clear=item.trials.filter(t=>fits(t)&&!items.some(o=>o!==item&&o.trials.some(v=>overlap(t.box,v.box)))).length
 }
 for(const item of items){
   if(items.some(o=>o!==item&&overlap(item.box,o.box)))item.flags.push('fixture overlap')
   for(const flag of item.flags)tally(flag)
 }
 const rank=items.some(o=>!fits(o))?'resolve footprint':
    items.some(o=>o.clear<9)?'sensitive':
    items.some(o=>o.trials.some(t=>t.flags.includes('sill elevation')))?'check elevation':'plan candidate'
 for(const item of items){
   const col=item.row[9]
   const [left,right]=item.row[3]==='bed footprint'?edges[number++]:[]
   if(left)for(const diff of [col-left,right-col])assert(diff>=27&&diff<=45)
   table.push([...item.row,item.flags.join(' | ')||'no plan clash',item.clear,rank,
     left,right,left?(left+right)/2-col:''])
 }
 // A-1 and A-2. Compare a rear wall at the court and Love local
 // transfers. Do not claim either position clears the adjoining bath.
 if(n<=2){
   const local14=22.10+(1604-1515)*33.82/(1604-246.5)
   const localLove=22.10+(fore-aft)*33.82/(fore-walls[n%2].at(-1))
   for(const end of [b,local14,localLove]){
     const bed=probe(u,v,.81,1.97,end),basin=probe(c,d,.74,.52,end)
     const flags=[...bed.flags,...basin.flags]
     if(overlap(bed.box,basin.box))flags.push('fixture overlap')
     sensitivity.push([name,f(end),f(end-a-.084-.04-1.97),flags.join(' | ')])
   }
 }
}
assert.equal(byRoom.size,34)
assert(rooms.every(([n])=>byRoom.has(n)))
assert.equal(table.length,73)
assert.equal(table.filter(r=>r[3]==='bed footprint').length,38)
assert.equal(table.filter(r=>r[2].includes('+')).length,4)
const free=[...byRoom].filter(([,items])=>items.every(o=>o.flags.every(v=>v==='sill elevation'))).map(([name])=>name)
assert.equal(number,edges.length)
assert.equal(free.length,18)
assert.deepEqual([counts.wall,counts.swing,counts['entry path'],counts['sill elevation']],[2,14,14,6])
assert.deepEqual(sensitivity.map(a=>a[2]),['-0.254','0.123','0.411','-0.254','0.123','0.521'])
const group=label=>[...new Set(table.filter(r=>r[21]===label).map(r=>+r[0].slice(2)))].sort((a,b)=>a-b)
assert.deepEqual(group('plan candidate'),[5,8,23,27])
assert.deepEqual(group('check elevation'),[7,25,29,33])
assert.equal(group('sensitive').length,10)
assert.equal(group('resolve footprint').length,16)
assert.deepEqual(table.filter(r=>Math.abs(r[24])>5).map(r=>r[0]),['A-14','A-15','A-17','A-35'])
console.log('34 rooms, 38 bed marks and 34 possible washstands')
console.log('Centre pair · rear limit, bed margin and unresolved conflicts',sensitivity)
for(const label of ['resolve footprint','sensitive','check elevation','plan candidate'])
 console.log(label,group(label))
const file='docs/spaces/furniture293.csv'
const body=table.map(r=>r.join(',')).join('\n')+'\n'
if(process.argv.includes('--write293'))writeFileSync(file,body)
else assert.equal(read(file),body,'Review the candidate bounds and refresh the 293 register')
