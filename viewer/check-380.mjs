// Study 380. D Deck third-class comparison. No trial changes the ship.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Vector3} from 'three'
import {cast,hull} from './check-335.mjs'
import {nav,floor} from './walk.js'

const round=n=>n.toFixed(3)
function edge(k,s,h){
 let x=k*4.40
 for(let i=0;i<8;i++){
   const y=floor(x,-s,'V')+h
   const hit=cast(new Vector3(0,y,s),new Vector3(k*16,y,s)).find(hull)
   assert(hit,'Missing shell at '+[k,s,h])
   if(Math.abs(x-hit.p.x)<1e-4)return Math.abs(hit.p.x)
   x=hit.p.x
 }
 assert.fail('Unstable section at '+[k,s,h])
}
// Local columns on the 13,000 px comparative D sheet, 450,310 crop.
// Treat equal scales and the registered beam as separate hypotheses.
const scale=401/7.79,beam=(1594-259)/(92.5*.3048)
const station=c=>198.96+(1225-c)/scale
const walls=[525,432,334].map(station)
const projected=[scale,beam].map(p=>({inboard:(668-524)/(2*p),divider:(742-445)/(2*p)}))
console.log('380 stations',walls.map(round),'projected half breadths',projected)
assert(walls[2]-walls[0]<2*1.95+.16)
const split=projected[1].divider
const t=.04, L=1.95,W=.64
const outer=[],tail=[]
let places=0
for(const k of [-1,1]){
 const side=r=>Math.sign(r[3])===k
 const inner=nav.rooms374.filter(side)
 const stern=nav.rooms370.filter(side)
 assert.equal(inner.length,2)
 assert.equal(stern.length,2)
 const passage=stern[0][1]-walls[2]-2*t
 assert(passage>.64&&passage<.66)
 for(const [i,[,a,b]] of inner.entries()){
   assert(walls[i]-a>.43&&walls[i+1]-b<.53)
   assert(walls[i+1]-walls[i]-2*t<L)
 }
 for(const p of projected)assert(p.divider-p.inboard-2*t<L)
 const records=([name],fits)=>fits.filter(r=>r[0]===name&&r[1]==='Berth')
 for(const room of inner){
   const [,a,b,x,y]=room
   const beds=records(room,nav.fit374)
   places+=beds.length*2
   assert.equal(beds.length,1)
   assert.deepEqual(beds[0].slice(4),[L,W])
   assert(Math.max(Math.abs(x),Math.abs(y))===4.40)
   assert(Math.abs(beds[0][2])+L/2>split)
   const samples=sections(k,a,b)
   outer.push({k,a,b,samples})
   const minima=[1,2,3].map(j=>Math.min(...samples.map(r=>r[j])))
   const clear=b-a-2*t
   // Axis-aligned stacks on two transverse rows plus one along the ship.
   // Also test the 6 x 2 ft sensitivity. No credit for an inaccessible stack.
   for(const [l,w] of [[L,W],[6*.3048,2*.3048]]){
     assert(clear<l&&clear<3*w)
     assert(clear<Math.max(l,2*w+.70))
   }
   const extra=minima[0]-split-t-(L+W)
   assert(extra>0) // Enough breadth for the U, insufficient station length.
   console.log('380',k,a,'minimum hull x',minima.map(round),'U width surplus',round(extra))
 }
 const beds=records(stern[0],nav.fit370)
 assert.equal(beds.length,2)
 places+=beds.length*2
 const [,a,step]=stern[0], [, ,b,x,y]=stern[1]
 const core=Math.min(Math.abs(x),Math.abs(y)),lining=Math.max(Math.abs(x),Math.abs(y))
 const thirdStart=b-t-W,thirdLeft=core+t
 const change=thirdLeft+L+t-lining
 const basin=nav.fit370.find(r=>r[0]===stern[0][0]&&r[1]==='BasinMirror')
 assert(Math.abs(change-.09)<1e-6)
 assert(beds.every(r=>r[3]+r[5]/2<thirdStart))
 assert(thirdStart>step)
 assert(basin[3]-basin[5]/2>thirdStart&&Math.abs(basin[2])+basin[4]/2<thirdLeft+L)
 assert(Math.abs(basin[2])-basin[4]/2>thirdLeft&&basin[3]+basin[5]/2<=b-t)
 const samples=sections(k,a,b)
 const reserve=Math.min(...samples.filter(r=>r[0]>=step).map(r=>r[1]))-(lining+change+t)
 assert(reserve>.15)
 const length=b-a-2*t
 const front=length-L-W-basin[5]
 assert(Math.abs(front+.15)<1e-6)
 console.log('380 stern',k,'widen by',round(change),'lateral slab margin',round(reserve),'front basin slack',round(front))
 tail.push({k,samples,beds,basin,thirdLeft,thirdStart})
}
function sections(k,a,b){
 const n=Math.ceil((b-a)/.025)
 return Array.from({length:n+1},(_,i)=>{
  const s=a+(b-a)*i/n
  const [slab,low,high]=[-.115,.33,1.23].map(h=>edge(k,s,h))
  assert(slab<low&&low<high)
  return [s,slab,low,high]
 })
}
const table=4*2+7*6
assert.deepEqual([places,places+outer.length*6,places+outer.length*6+tail.length*2,table],[16,40,44,50])
// Port, bow right. Geometric comparison only. The red trial is never exported.
const ink='#163044',blue='#1d6587',amber='#ac641b',red='#b33c34'
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="822" viewBox="0 0 1100 822" font-family="Arial, sans-serif">\n<rect width="1100" height="822" fill="#faf8f2"/>\n'
function label(x,y,s,size=16,color=ink){
 svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'">'+s+'</text>\n'
}
label(32,43,'380    /    D Deck     •     Third-class accommodation at the stern',27)
label(32,76,'Port side     ·     Bow to the right     ·     Metres from the centreline     ·     Each panel has its own scale')
function plot(right,from,scale){
 const X=s=>Math.round(right-(s-from)*scale),Y=x=>Math.round(648-x*scale)
 function line(points,c,dash=''){
  svg+='<polyline fill="none" stroke="'+c+'" stroke-width="2.5" '+(dash?'stroke-dasharray="'+dash+'" ':'')+'points="'+points.map(([s,x])=>[X(s),Y(x)].join(',')).join(' ')+'"/>\n'
 }
 function box(a,b,x,y,c,fill,dash=''){
  svg+='<rect x="'+X(b)+'" y="'+Y(y)+'" width="'+(X(a)-X(b))+'" height="'+(Y(x)-Y(y))+'" fill="'+fill+'" stroke="'+c+'" stroke-width="2" '+(dash?'stroke-dasharray="'+dash+'" ':'')+'/>\n'
 }
 function axis(n){
  for(let i=0;i<=n;i++){
   line([[from,i],[from+3.5,i]],'#e2e3df')
   label(right+6,Y(i)+5,String(i),14)
  }
 }
 return {X,Y,line,box,axis}
}
const left=plot(410,212.1,59)
label(32,124,'01    /    Outer rooms',21)
left.axis(8)
for(const {a,b,samples} of outer.filter(r=>r.k<0)){
 left.box(a,b,1.78,4.40,ink,'#dee6e8')
 left.line(samples.map(([s,x])=>[s,x]),blue)
 left.line(samples.map(([s,,x])=>[s,x]),blue,'3 5')
}
for(const [,kind,x,s,w,d] of nav.fit374.filter(r=>r[2]<0&&r[1]==='Berth'))
 left.box(s-d/2,s+d/2,-x-w/2,-x+w/2,ink,'#a3bcca')
for(const a of walls)left.line([[a,projected[1].inboard],[a,5.4]],amber,'6 5')
for(const x of [projected[1].inboard,split])left.line([[walls[0],x],[walls[2],x]],amber,'6 5')
label(32,185,'Lower frame',16,blue)
label(32,241,'Slab underside',16,blue)
label(32,388,'Built boundary')
label(32,460,'Plate divider',16,amber)
label(32,535,'Inner pairs')
label(32,612,'Passage')
label(166,675,'216.27')
label(369,675,'212.10')
const right=plot(1018,217,118)
right.axis(4)
label(527,124,'02    /    Stern cabin',21)
const {beds,samples,basin,thirdStart,thirdLeft}=tail[0]
right.line(samples.map(([s,x])=>[s,x]).filter(([,x])=>x<4.18),blue)
right.line([[217,1.90],[217,1.08],[220,1.08],[220,3.02],[219.3,3.02],[219.3,3.56],[217,3.56],[217,2.68]],ink)
for(const [,kind,x,s,w,d] of beds)
 right.box(s-d/2,s+d/2,-x-w/2,-x+w/2,ink,'#a3bcca')
right.box(thirdStart,thirdStart+W,thirdLeft,thirdLeft+L,red,'#f8ddd7','5 4')
const [,,x,s,w,d]=basin
right.box(s-d/2,s+d/2,-x-w/2,-x+w/2,amber,'#edd4a8')
label(531,219,'Slab edge',16,blue)
label(530,295,'Trial pair',16,red)
label(530,384,'Washstand',16,amber)
label(806,385,'Aisle')
label(816,594,'Ladder screen')
label(640,675,'220.00')
label(973,675,'217.00')
label(32,722,'The projected divider cuts the existing beds.',17)
label(32,751,'The hull widens above the deck. Floor space',16,blue)
label(32,775,'remains limited at the lower blue line.',16,blue)
label(527,722,'The trial needs another 90 mm at the outer wall.',17)
label(527,751,'It also occupies the entire washstand footprint.',16,red)
label(527,775,'The trial leaves the door and two existing pairs in place.',16)
svg+='</svg>\n'
const file='docs/plan-380.svg'
if(process.argv.includes('--write'))writeFileSync(file,svg)
else assert.equal(readFileSync(file,'utf8'),svg)
