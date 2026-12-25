// Dry trial only. Copy the exported reservation boxes and moving leaves, then
// test a linked alternative. Nothing in the live viewer is mutated.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,q} from './walk.js'
import {doorSystem} from './doors.js'
const ft=.3048, near=(a,b,t=.001)=>Math.abs(a-b)<t
const sides=[-1,1]
const [oldFront,oldEnd]=q.passenger.dining
const [,oldPantry,oldKitchen]=q.galley.bands
const marks=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1)
 .map(r=>r.split(',')).filter(r=>r[0]==='D'&&r[8]==='shell.Lights.glass')
const lights=marks.filter(r=>near(+r[2],107.55))
assert.equal(lights.length,4)
const nara=col=>q.passenger.restaurant[0]+(5005-col)*(156.30-18.12)/(9770-4204)
const frame=col=>q.frameZero+(3405.690-col)*3*ft/22.08461
const references=[nara(4826),nara(4822),frame(2235)]
const naraWall=nara(4645)
assert(naraWall>145&&naraWall<145.5)
assert(references.every(s=>s>140.4&&s<141))
// The larger pantry on the early B arrangement would overlap restaurant
// seats in the current fit. Do not move that wall in this trial.
const overlapSeats=nav.obstacles.filter(([k,a,b,l,r])=>k==='B'&&a>143&&a<naraWall&&b>naraWall&&l< -3&&r> -8)
assert(overlapSeats.length>=2)
const [gate,back]=[frame(4334),frame(4165)]
const well=nav.wells.find(([k])=>k==='d')
assert(near(gate,q.liftFront,.25)&&near(back,well[2],.31))
console.log('Spiral centres (B and C on a common B control, D frame fit)',references)
console.log('Early B pantry overlaps',overlapSeats.length,'table footprints.')

// Test whether the local screen constraints and the inquiry chain fit at
// the same time. The 54 ft service length is approximate in the report.
const margin=(s,half)=>Math.min(...marks.map(r=>Math.abs(r[2]-s)-r[7]/2-half))
function chain(s){
 return [[56,.05],[101,.05],[155,.06],[225,.06],[313,.05]]
   .map(([feet,half])=>margin(s+feet*ft,half))
}
const direct=chain(108.743)
assert(direct[2]<0&&direct[4]<0)
const candidates=[]
for(let mm=108040;mm<=109000;mm++){
 const end=mm/1000
 if(Math.min(...chain(end))>=.006)candidates.push(end)
}
console.log('Six millimetre shell clearances along five transverse boundaries',candidates[0],candidates.at(-1),candidates.length)

function trial(end,exact){
 const front=end-112*ft,wing=front-54*ft
 const pantry=end+56*ft,kitchen=pantry+45*ft
 const R=.88,axis=nav.spiral.x,path=nav.spiral.path,landing=kitchen+2*R
 const station=landing+.42
 const pass=exact?109.30:109.68,kitchenDoor=exact?141.30:141.58
 const gang=exact?56.4:56.95
 const [oldSecond,oldRear]=q.secondClass.saloon
 const second=exact?kitchen+54*ft:oldSecond
 const rear=exact?second+70*ft:oldRear
 const pads=.21,swing=.232
 const head=(.76+.12)/2
 assert(end-.05>107.55+head&&near(107.55-106.65-2*head,.020))
 assert(wing-.05>gang+1.133&&wing+.05<59.2-.525)
 const service=(second-kitchen)/ft
 if(exact)assert(near(service,54)&&Math.min(...chain(end))>.1)
 else assert(near(service,49.745,.01))
 // Compare the available transverse passage with the guard, 210 mm walking
 // radius and the open X375 leaf. Test both the current and proposed radius.
 const waiters=nav.leaves.find(d=>d.gate55==='X375')
 const tip=waiters.s-waiters.w
 if(!exact)assert(tip-(kitchen+2*nav.spiral.r)<pads+swing+.026)
 assert(kitchenDoor>landing+pads+.026&&kitchenDoor<tip-swing)
 assert(R-.09-path>pads&&R-path>pads+.082)
 // Check the shaft against the C cabin alley wall with its actual thickness.
 const cWall=nav.obstacles.find(([k,a,b,l,r])=>k==='C'&&a<kitchen&&b>landing&&near(r,-3.13))
 assert(cWall&&axis-R-.037>cWall[4])
 const error=Math.max(...references.map(s=>Math.abs(s-kitchen-R)))
 assert(error<(exact?.8:.40))
 for(const s of [pantry,kitchen])assert(margin(s,.05)>.1)
 // With 2 turns and 28 risers, the next turn remains over head height.
 const [taperStart,taperEnd]=q.diningTaper
 const z=q.levels.d+(q.levels.j-q.levels.d)*(kitchen+R-taperStart)/(taperEnd-taperStart)
 const steps=2*Math.ceil(-z/(2*q.maxRiser))
 assert.equal(steps,nav.spiral.steps)
 assert(-z/steps<=q.maxRiser&&-z/2-.052>2.1)
 console.log('Trial metres', {front,end,wing,pantry,kitchen,landing,second,rear,serviceFt:service,error})

 // Build a station lookup for the ends of existing wall and furniture boxes.
 // Door widths stay unchanged. Repeat original bench centring after resizing.
 const map=new Map()
 const key=s=>s.toFixed(4)
 function move(s,t,offsets=[0]){
  for(const offset of offsets){
    const k=key(s+offset)
    if(map.has(k))assert(near(map.get(k),t+offset),k)
    map.set(k,t+offset)
  }
 }
 move(oldFront,front,[-.05,.05])
 move(oldEnd,end,[-.05,0,.05])
 move(oldPantry,pantry,[-.05,0,.05])
 move(oldKitchen,kitchen,[-.05,-.045,0,.045,.05])
 move(59.75,wing,[-.05,0,.05,.96])
 move(56.95,gang,[-1.133,-1.125,-1.027,1.027,1.125,1.133])
 move(oldSecond,second,[-.045,0,.045])
 move(109,pass,[-.68,.68])
 move(112,112+pass-109,[-2.165,2.165])
 move(109.33,109.95,[-.05,0,.05,.18])
 move(109.09,109.90,[-.05,0,.05,.18])
 move(110.56,110.86,[-.46,.46])
 move(126.11,126.76,[-.47,.47])
 move(140.40,141.08,[-.47,.47])
 move(124.33,pantry-.18)
 move(139.90,141.25,[-.43,.43])
 // Study 288. The oven bank now follows the forward bakery partition.
 move(oldKitchen,kitchen,[.06,1.06])
 for(const [a,b,c,d] of [[oldPantry,129.3,pantry,129.3],[oldPantry,130,pantry,130],
  [134.8,oldKitchen,134.8,kitchen],[oldKitchen,147,kitchen,147]]){
  for(const h of sides)move((a+b+h*Math.min(3.04,b-a-.56))/2,(c+d+h*Math.min(3.04,d-c-.56))/2)
 }
 const D=nav.obstacles.filter(([k])=>k==='d')
 const seats=new Set(nav.dining25.filter(([,x])=>Math.abs(x)>4).map(([key,x,s,,,,places])=>{
  const a=s+Math.min(...places.map(p=>p[1]))-.275
  const u=x+Math.min(...places.map(p=>p[0]))-.275
  const row=D.find(([,lo,,l])=>near(a,lo)&&near(l,u))
  assert(row,key)
  return row
 }))
 assert.equal(seats.size,96)
 const dividers=D.filter(([,a,b,l,r])=>a>oldFront&&b<oldEnd&&
  (near(b-a,.29)&&near(r-l,3.92)||near(b-a,5.24)&&near(r-l,.16)))
 assert.equal(dividers.length,8)
 const slide=new Set([...seats,...dividers])
 const boxes=D.map(row=>{
  let [k,a,b,l,r]=row
  if(slide.has(row))return [k,a+end-oldEnd,b+end-oldEnd,l,r]
  if(near(a,oldKitchen-.05)&&near(r,axis-nav.spiral.r))r=axis-R
  return [k,map.get(key(a))??a,map.get(key(b))??b,l,r]
 })
 const B=nav.obstacles.filter(([k])=>k==='B')
 for(const [k,a,b,l,r] of B){
  if(near(a,oldKitchen)&&near(b,oldKitchen+2*nav.spiral.r))boxes.push([k,kitchen,landing,axis-R,axis+R])
  else if(near(l,-4.05)&&near(r,-3.95)&&near(b,140.03))boxes.push([k,a,kitchenDoor-.67,l,r])
  else if(near(l,-4.05)&&near(r,-3.95)&&near(a,141.37))boxes.push([k,kitchenDoor+.67,b,l,r])
  else boxes.push([k,a,b,l,r])
 }
 const J=nav.obstacles.filter(([k])=>k==='j')
 const wallJ=s=>{
  for(const edge of [oldSecond,oldRear])for(const offset of [-.06,0,.06])
    if(near(s,edge+offset))return (edge===oldSecond?second:rear)+offset
  return s
 }
 for(const [k,a,b,l,r] of J)boxes.push([k,wallJ(a),wallJ(b),l,r])
 for(const [k,a,b,l,r] of boxes)assert(b>a&&r>l,[k,a,b,l,r])
 // New collisions are reported separately from pre-existing overlaps.
 function overlap([k,a,b,l,r],[K,c,d,u,v]){
  return k===K&&Math.min(d,b)>Math.max(a,c)+.001&&Math.min(v,r)>Math.max(l,u)+.001
 }
 const old=[...D,...B,...J], contacts=[]
 for(let i=0;i<old.length;i++)for(let j=0;j<i;j++)if(overlap(boxes[i],boxes[j])&&!overlap(old[i],old[j]))
  contacts.push([boxes[i],boxes[j]])
 // Only the 176.90 m counterfactual cuts across both forward beds beside No. 4.
 assert.deepEqual(contacts,exact?[
  [['j',176.248,178.192,-9.647,-8.993],['j',176.84,176.96,-12.94,-.86]],
  [['j',176.248,178.192,8.993,9.647],['j',176.84,176.96,.86,12.94]]
 ]:[])
 const leaves=nav.leaves.filter(d=>['B','d','j'].includes(d.level)).map(d=>{
  const byID={X352:front,X355:front,X387:end,X388:end,X392:pantry,X393:pantry,X394:kitchen,X373:kitchenDoor,X382:second}
  const byName={'Wine steward':110.86,'Bakehouse and bakers’ shop':141.08,'Larder':126.76,'Pantry scullery':126.76}
  return {...d,s:byID[d.gate55]??(d.level==='d'&&d.s>107&&d.s<147?byName[d.label]:undefined)??d.s}
 })
 const system=doorSystem(leaves,[],boxes)
 const gates=['X352','X355','X387','X388','X390','X391','X392','X393','X394','X373','X374','X375','X382','X389']
 const selected=system.leaves.filter(d=>gates.includes(d.gate55)||d.level==='d'&&d.s>109&&d.s<147)
 for(const d of selected)system.set(d,true)
 let swingTests=0
 for(let i=0;i<20;i++){
  system.advance(1/60)
  for(const d of selected)for(let j=1;j<=24;j++){
    const x=d.hx+d.dx*d.w*j/24,s=d.hs+d.ds*d.w*j/24
    const hit=boxes.find(([k,a,b,l,r])=>k===d.level&&s>a-.018&&s<b+.018&&x>l-.018&&x<r+.018)
    assert(!hit,[d.label,i,j,x,s,hit])
    swingTests++
  }
 }
 let count=0
 function walk(k,points){
  for(let i=1;i<points.length;i++){
    const [u,a]=points[i-1],[v,b]=points[i]
    const n=Math.max(1,Math.ceil(Math.hypot(v-u,b-a)/.025))
    for(let j=0;j<=n;j++){
      const x=u+(v-u)*j/n,s=a+(b-a)*j/n
      const hit=boxes.find(([level,lo,hi,l,r])=>k===level&&s>lo-pads&&s<hi+pads&&x>l-pads&&x<r+pads)
      assert(!hit,[k,x,s,hit])
      assert(!system.blocks(x,s,k),[k,x,s,system.blockingLeaf(x,s,k)?.label])
      count++
    }
  }
 }
 for(const hand of sides){
  const p=hand<0?5.90:6.85
  const Dwalk=points=>walk('d',points.map(([x,s])=>[hand*x,s]))
  Dwalk([[6,gang],[9.4,gang],[9.4,61.4],[5,61.4],[5,104],[4.48,104],[4.48,pass],[9.51,pass],[9.51,109.32],[12.2,109.32]])
  Dwalk([[4.48,pass],[4.48,123.5],[p,123.5],[p,126.76],[9.75,126.76]])
  Dwalk([[p,126.76],[p,126.38],[0,126.38],[0,136.8],[2.71,136.8]])
  Dwalk([[9.51,pass],[9.51,123.55]])
 }
 walk('d',[[0,136.8],[axis-path,136.8],[axis-path,kitchen-.42]])
 walk('d',[[0,136.8],[-7.25,136.8],[-7.25,141.08],[-11.2,141.08]])
 walk('d',[[7.34,153.14],[7.34,140.25]])
 walk('B',[[axis-path,station],[axis-path,kitchenDoor],[-1.85,kitchenDoor],[-1.85,145]])
 walk('B',[[-7.45,145],[-7.45,kitchenDoor],[-.4,kitchenDoor],[-.4,140.7],[3.28,140.7]])
 walk('j',[[-1.8,151.8],[-1.8,second+.60],[4.2,second+.60],[4.2,163.1]])
 walk('j',[[0,165],[0,rear+.45]])
 console.log('Door sweep and route samples',swingTests,count)
}
trial(108.743,false)
trial(108.32,true)
