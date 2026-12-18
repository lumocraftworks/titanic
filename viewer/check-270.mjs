// Research-only D Deck registration. Every alternative uses copies of the
// exported collision data. No changes to the viewer's routes or geometry.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {nav,q,clear} from './walk.js'
import {doorSystem} from './doors.js'

const near=(a,b,t=.001)=>Math.abs(a-b)<t
const mean=a=>a.reduce((v,x)=>v+x,0)/a.length
const ft=.3048
// D plate, 6600 px. Signed frame numbers positive forward on this plot.
const marks=[[-24,2887],[-20,2973],[-16,3065],[-12,3154],
 [12,3658],[16,3746],[20,3834],[24,3927],[28,4012],[32,4103],[40,4279],[44,4366],[48,4455]]
function fit(offset){
 const x=marks.map(([f])=>f-offset*Math.sign(f)),u=marks.map(([,col])=>col)
 const a=mean(x),b=mean(u)
 const pitch=mean(x.map((v,i)=>(v-a)*(u[i]-b)))/mean(x.map(v=>(v-a)**2))
 const centre=b-a*pitch
 const rms=Math.sqrt(mean(u.map((v,i)=>(v-centre-pitch*x[i])**2)))
 return {pitch,centre,rms,station:col=>q.frameZero+(centre-col)*3*ft/pitch}
}
const {pitch,centre,rms,station}=fit(.5)
assert(near(pitch,22.085)&&near(centre,3405.690))
assert(rms<1.64&&fit(0).rms>5.34)
const frames=station(3000)
const [front,aft]=q.passenger.dining
const wing=nav.passenger.find(r=>r[4]==='Reception side')[1]
const planGate=station(4334)
const gateDelta=planGate-q.liftFront
const courtScale=(9770-4204)/(156.30-18.12)
const court=u=>18.12+(9770-u)/courtScale
const grandEnd=q.publicA.forward[0]
const well=nav.wells.find(([k])=>k==='d')
const [x,s]=q.passenger.grandPiano
const piano=nav.obstacles.find(([k,a,b,l,r])=>k==='d'&&near((l+r)/2,x)&&a<s&&b>s&&b-a>2)
assert(Math.abs(planGate-court(8379))<1)
assert(Math.abs(station(4034)-court(7879))<1)
assert(near(station(4034)-planGate,court(7879)-court(8379),.02))
assert(near(station(4342),53.198,.10))
assert(near(station(3834)-station(4232),54*ft,.04))
// Preserve the original fit as a historical comparison. Its projected
// square section hit the old piano and the former 59.75 m A return.
const oldGate=49.14,oldToe=56.17,oldCorner=oldToe-.44+planGate-oldGate
assert(near(station(4165)-planGate,oldToe-oldGate,.05))
assert(oldCorner>59.495+.7&&oldCorner<61.6405&&3.05-2.73>.31)
assert(oldToe+planGate-oldGate>59.802&&51.08+planGate-oldGate<59.698)
assert(near(wing,59.75)&&station(4034)-station(4232)>8&&frames-aft<1.5)
assert(near(grandEnd,court(7879),1)&&Math.abs(gateDelta)<.25)
assert(Math.abs(well[2]-station(4165))<.31&&grandEnd>well[2]+4)
const stool=nav.obstacles.find(([k,a,b,l,r])=>k==='d'&&near((l+r)/2,x)&&near((a+b)/2,s-.86))
assert(stool[1]>well[2]+1.14+.21&&piano[4]<5-.21)
assert(piano[1]>stool[2]&&piano[2]<q.passenger.uptake[0]-.0785)
console.log('D frame fit', {pitch,centre,rms,frames,planGate,oldCorner,gateDelta})

// Independent of the frame fit, hold the inquiry length between the two
// drawn partitions and tie to Read's two side doors as in study 258.
const door=q.frameZero+(6121-mean([7579,7723]))*.0254
const local=door+(4342-3000)*112*ft/(3834-3000)
const windows=readFileSync('docs/spaces/windows28.csv','utf8').trim().split('\n').slice(1)
 .map(r=>r.split(',')).filter(r=>r[0]==='D')
const held=windows.filter(r=>r[8]==='shell.Lights.glass'&&near(+r[2],107.55))
const screens=windows.filter(r=>r[8]==='shell.SaloonLights.glass'&&+r[2]>front)
assert(held.length===4&&held.every(r=>r[9]==='surface')&&screens.length===42)
const pair=+held[0][2]
const last=Math.max(...screens.map(r=>+r[2]))
const width=pair-last-.14
const head=(width+.12)/2
assert(near(width,.76)&&near(pair-last-2*head,.020))
assert(screens.filter(r=>near(+r[2],last)&&near(+r[5],.93)).length===2)
assert(pair-last-head-(.93+.12)/2<-.064)

const obstacles=nav.obstacles.filter(([k])=>k==='d')
const sides=[-1,1]
// Check the two exposed edge constraints independently. The folded leaf
// projects past the gangway jamb. The first screen has room for a full head.
const gang=nav.passenger.find(r=>r[4]==='D entrance')
const gangEnd=gang[1]+gang[3]/2
const folded=obstacles.filter(([,a,b,l,r])=>near(b-a,.106)&&near(r-l,gang[3]/2)&&near(b,gangEnd,.01))
assert.equal(folded.length,2)
const wingLow=Math.max(...folded.map(r=>r[2]))+.05
const wingHigh=59.20-(.93+.12)/2-.05
assert(windows.filter(r=>r[8]==='shell.Lights.glass'&&near(+r[2],59.20)).length===4)
assert(near(wingLow,58.133)&&near(wingHigh,58.625))
assert(station(4232)<wingLow&&local-166*ft<wingLow&&wing>wingHigh)
assert(local-166*ft>wingLow-.65)

const passes=sides.map(side=>{
 const x=side*q.galley.width
 const partitions=obstacles.filter(([,a,b,l,r])=>l<x&&x<r&&near(r-l,.10))
 const start=partitions.find(([,a])=>near(a,aft))[2]
 const end=partitions.find(([,a])=>a>start)[1]
 const shop=nav.pantryRooms.find(([hand,num])=>side===hand&&num<=74)[3]
 const table=obstacles.find(([,a,b,l,r])=>near((l+r)/2,side*7.64)&&a>start&&a<110)
 assert(near(end-start,1.36)&&near(table[1]-end,.155))
 return {start,end,shop,side}
})
const lower=pair+head+.05,upper=Math.min(...passes.map(p=>p.start-.05))
assert(near(lower,108.04)&&near(upper,108.27))
assert(aft<lower&&local>lower&&local<upper&&frames>upper&&108.32>upper)
assert(passes.every(p=>p.shop-frames-.1<.42&&p.shop-local-.1>.85))
assert(near(nav.spiral.s-nav.spiral.r,q.galley.bands[2]))
for(const end of [local,108.32,frames]){
 const partition=end+(56+45)*ft
 assert(Math.abs(partition-nav.spiral.s)<nav.spiral.r)
}
console.log('Head / serving constraints', {lower,upper,local})

// Reconstruct dining collision boxes from the actual seat schedule. The
// casings, sideboards, pillars and the seventeen central groups stay fixed.
const boxes=nav.dining25.map(([key,x,s,,,,chairs])=>{
 const offset=(axis,op)=>op(...chairs.map(p=>p[axis]))
 const shape=[s+offset(1,Math.min)-.275,s+offset(1,Math.max)+.275,
              x+offset(0,Math.min)-.275,x+offset(0,Math.max)+.275]
 const box=obstacles.find(row=>shape.every((v,i)=>near(v,row[i+1])))
 assert(box,key)
 return {key,box,outer:Math.abs(x)>4}
})
assert.equal(new Set(boxes.map(o=>o.box)).size,113)
const moved=boxes.filter(o=>o.outer).map(o=>o.box)
assert.equal(moved.length,96)
const casing=obstacles.find(([,a,b,l,r])=>near(a,q.passenger.aftUptake)&&l<0&&r>0)
const centreTable=boxes.find(o=>o.key==='C-01').box
assert(centreTable[2]+frames-aft>casing[1])
const dividers=obstacles.filter(([,a,b,l,r])=>near(b-a,.29)&&near(r-l,3.92)&&a>front&&b<aft)
assert.equal(dividers.length,4)
const screenMargin=end=>Math.min(...dividers.flatMap(([,a,b,l])=>screens
 .filter(r=>Math.sign(r[3])===Math.sign(l)).map(r=>Math.abs((a+b)/2+end-aft-r[2])-(b-a)/2-r[5]/2-.06)))
assert(screenMargin(aft)<0&&screenMargin(local)>.05)

const pad=.21
function trial(end,wingEnd){
 const delta=end-aft
 const slide=new Set(moved)
 for(const row of obstacles){
   const [,a,b,l,r]=row
   const s=(a+b)/2
   const partition=near(b-a,.10)&&(near(s,front)||near(s,aft))
   const folded=near(a,front)&&near(b-a,1.19)
   const divider=dividers.includes(row)||(near(b-a,5.24)&&near(r-l,.16)&&a>front&&b<aft)
   if(partition||folded||divider)slide.add(row)
 }
 const fixed=obstacles.filter(row=>!slide.has(row))
 const translated=Array.from(slide,([k,a,b,l,r])=>[k,a+delta,b+delta,l,r])
 const overlaps=([,a,b,l,r],[,c,d,u,v])=>a<d&&b>c&&l<v&&r>u
 // Skip the lining itself and obstacles outside the dining interval.
 for(const box of translated.slice(0,moved.length)){
   for(const other of fixed)if(other[2]>front&&other[1]<end)
     assert(!overlaps(box,other),[box,other])
 }
 const revised=fixed.map(([k,a,b,l,r])=>{
   if(near(a,aft))a=end
   if(near(b,aft))b=end
   if(near((a+b)/2,wing)&&near(b-a,.1)){
     a=wingEnd-.05
     b=wingEnd+.05
   }else if(near(a,wing)&&near(b-a,.96)){
     a=wingEnd
     b=wingEnd+.96
   }else if(near(a,gangEnd)&&near(b,wing))b=wingEnd
   assert(a<b)
   return [k,a,b,l,r]
 }).concat(translated)
 const gates=['X352','X355','X387','X388']
 const parked=revised.filter(([,a,b,l,r])=>near(a,front+delta)&&near(b-a,1.19)&&near(r-l,.106))
 const contacts=new Set()
 const leaves=nav.leaves.filter(d=>d.level==='d').map(d=>gates.includes(d.gate55)?{...d,s:d.s+delta}:d)
 const sys=doorSystem(leaves,[],revised)
 for(const gate of gates){
   const pair=sys.leaves.filter(o=>o.gate55===gate)
   assert.equal(pair.length,2)
   const x=mean(pair.map(o=>o.x)),s=pair[0].s
   assert(sys.blocks(x,s,'d'))
   sys.set(pair[0],true)
   for(let i=0;i<20;i++){
     sys.advance(1/60)
     for(const leaf of pair)for(let j=0;j<=24;j++){
       const u=leaf.hx+leaf.dx*leaf.w*j/24
       const v=leaf.hs+leaf.ds*leaf.w*j/24
       for(const row of revised){
         const [,a,b,l,r]=row
         if(v<=a-.02||v>=b+.02||u<=l-.02||u>=r+.02)continue
         // Study 25's fixed folded leaves survive at the hinges of the
         // working pairs added by study 55. Keep these contacts visible.
         assert(parked.includes(row)&&leaf.w*j/24<.065,[gate,i,j,u,v,row])
         contacts.add(row)
       }
     }
   }
   assert(!sys.blocks(x,s,'d'))
 }
 assert.equal(contacts.size,parked.length)
 console.log('Folded leaf contacts at hinges',contacts.size)
 let count=0
 for(const {start,side,end:back,shop} of passes){
   const turn=(start+back)/2,returnS=(shop+end)/2
   const points=[[6,gang[1]],[9.4,gang[1]],[9.4,61.4],[5,61.4],[5,104],
                 [4.48,104],[4.48,turn],[9.51,turn],[9.51,returnS],[12.2,returnS]]
   for(let i=1;i<points.length;i++){
     const [u,a]=points[i-1],[v,b]=points[i]
     const n=Math.ceil(Math.hypot(v-u,b-a)/.025)
     for(let j=0;j<=n;j++){
       const x=side*(u+(v-u)*j/n),s=a+(b-a)*j/n
       if(!delta)assert(clear(x,-s,'d'))
       assert(!sys.blocks(x,s,'d'))
       const hit=revised.find(([,lo,hi,l,r])=>s>lo-pad&&s<hi+pad&&x>l-pad&&x<r+pad)
       assert(!hit,[x,s,hit])
       count++
     }
   }
 }
 return count
}
console.log('D pantry approaches, baseline and local trial',trial(aft,wing),trial(local,58.32),'samples')
