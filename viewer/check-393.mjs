// E Deck after port · local registration and two reversible paper layouts.
// Run from repository root. The test never mutates the navigation schedule.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {nav,clear,walk,travelSpeed,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const overlap=(a,b,c,d)=>Math.max(0,Math.min(b,d)-Math.max(a,c))
const near=(a,b)=>assert(Math.abs(a-b)<1e-4,[a,b])
const round=x=>+x.toFixed(3)
// 13,000 px E comparison. Full sheet coordinates. u = port distance, s = station aft.
const {M,N}=atlas.bulkheads, scale=(3347-2420)/(N-M)
const aft=x=>M+(3347-x)/scale, port=y=>(803-y)/scale
const [fore,first,centre,last,aftEnd]=[2938,2799,2776,2753,2609].map(aft)
const [front,axis,stop,back]=[576,530,490,445].map(port)
const bank=nav.lowerRooms.filter(([k,a,b,l,r])=>k==='E'&&r===-4.5&&a>=165&&b<=176)
assert.equal(bank.length,4)
const [[,start],[,a,cut],[,,b],[,,end]]=bank
near(start,165.26);near(a,167.89);near(cut,170.52);near(b,173.15);near(end,175.78)
const projected=bank.map(([,u,v])=>round(overlap(u,v,fore,aftEnd)))
assert.deepEqual(projected,[.996,2.63,2.63,.559])
const [,, ,left,right]=nav.areas.find(([k,u,v,l,r])=>k==='E'&&u<fore&&v>aftEnd&&l<-3.7&&r>-3.7)
const liveLane=-(left+right)/2
near(liveLane,3.70)
near(overlap(-right,-left,front,back),0)
assert(front+right>1.6)
// Retain the pre-543 paper comparisons and reproducible historical
// diagram at their study 393 positions. Test live walks separately.
const inner=4.86,outer=6.70,lane=5.78
near(lane,5.78)
near(overlap(inner,outer,front,back),1.84)
// Vary centreline and side independently. The clearest result is still
// too narrow to carry the viewer around either side of the printed room.
let slack=0
for(const dy of [-5,5])for(const dc of [-5,5]){
 const offset=(dc-dy)/scale
 slack=Math.max(slack,front+offset-inner,outer-back-offset)
}
assert(slack<.05)
console.log('Best residual beside a printed cabin, m',round(slack))
const doorSet=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=doorSet.leaves.filter(d=>d.level==='E'&&d.x <0&&d.s>start&&d.s<end)
assert.equal(leaves.length,5)
const linen=leaves.find(d=>d.label.endsWith('After linen room'))
near(linen.x,right);near(linen.s,170)
const current=[]
for(const [,u,v,l,r] of bank){
 const inside=([k,x,s])=>k==='E'&&x>l&&x<r&&s>u&&s<v
 const beds=nav.thirdBerths59.filter(inside).map(([,x,s,w,h])=>[-x,s,w,h])
 assert.equal(beds.length,2)
 const basin=nav.thirdWash59.filter(inside)
 assert.equal(basin.length,1)
 const d=leaves.find(d=>inside(['E',d.x-.01,d.s]))
 near(d.s,(u+v)/2);near(d.x,r)
 current.push({beds,wash:[-basin[0][1]-.15,basin[0][2],.5,.654],d})
}
let returns=0
useDoorCollision(doorSet.blocks)
try{
 for(const speed of [1,3,6])for(const d of leaves){
   const p={x:-liveLane,y:-d.s,level:'E'}
   const move=(x,s)=>{
     const dx=x-p.x,dy=-s-p.y,t=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(t*30)
     for(let i=0;i<n;i++)walk(p,1,0,Math.atan2(dx,dy),t/n,speed)
     assert(p.level==='E'&&clear(p.x,p.y,'E'))
     near(p.x,x);near(-p.y,s)
   }
   assert(!clear(d.x,-d.s,'E'))
   doorSet.set(d,true);doorSet.advance(1)
   move(d.x+(d===linen ? .9 : -1.4),d.s)
   move(-liveLane,d.s)
   doorSet.set(d,false);doorSet.advance(1)
   move(-liveLane,start);move(-liveLane,end)
   returns++
 }
}finally{useDoorCollision(null)}
// Moving the printed rooms across the present alley also moves the recess.
// Its doors face each other across the return. Test the axes with working leaves.
const gap=([x,s,w,d],[X,S,W,D])=>Math.hypot(Math.max(0,Math.abs(X-x)-(W+w)/2),Math.max(0,Math.abs(S-s)-(D+d)/2))
function testPair(compact,adjust=0){
 const along=compact?[fore,first,last,aftEnd]:[a,cut-.47,cut+.47,b]
 const [A,B,C,D]=along,mid=(B+C)/2,far=compact?outer+back-front:12.18
 const door=compact?outer+axis-front+adjust:8.1
 const beds=[],basins=[],walls=[],routes=[]
 const trial=doorSystem([-1,1].map(turn=>({family:'LowerLeaf',level:'E',kind:'public',x:-door,
    s:turn<0?B:C,ux:-1,us:0,w:.825,turn})))
 for(const sign of [-1,1]){
   const [u,v]=sign<0?[A,B]:[C,D],s=(u+v)/2,t=sign<0?v:u
   if(compact){
     // U in plan. Long sides run fore and aft. Third stack closes the far end.
     for(const x of [outer+.40,far-.40])beds.push([x,t+sign*1.055,.64,1.95])
     beds.push([(outer+far)/2,t+sign*(v-u-.4),1.95,.64])
     routes.push([[lane,mid],[door,mid],[door,s],[(outer+far)/2,s]])
   }else{
     beds.push([7.10,s,.64,1.95])
     basins.push([11.88,s,.5,.654])
     for(const j of [-1,1])beds.push([11.075,s+j*((v-u)/2-.40),1.95,.64])
     routes.push([[lane,mid],[door,mid],[door,s],[11.13,s]])
   }
   for(const [x,y] of [[outer,door-.43],[door+.43,far]])walls.push([(x+y)/2,t,y-x,.074])
   walls.push([(outer+far)/2,sign<0?u:v,far-outer,.074],[outer,s,.082,v-u],[far,s,.074,v-u])
 }
 walls.push([compact?outer+stop-front:far,mid,.074,C-B])
 const fixtures=[...beds,...basins]
 const fit=Math.min(...fixtures.flatMap((f,i)=>[...walls,...fixtures.slice(i+1)].map(g=>gap(f,g))))
 assert(fit>.012,fit)
 for(const d of trial.leaves){assert(trial.blocks(d.x,d.s,'E'));trial.set(d,true)}
 let sweep=Infinity,path=Infinity,samples=0
 for(let i=0;i<=100;i++){
   if(i)trial.advance(1/300)
   for(const d of trial.leaves)for(let j=0;j<=100;j++){
     const v=d.w*j/100,pt=[-(d.hx+v*d.dx),d.hs+v*d.ds,0,0]
     sweep=Math.min(sweep,...fixtures.map(f=>gap(pt,f)))
   }
 }
 if(compact&&!adjust){assert.equal(sweep,0);return}
 assert(sweep>.10,sweep)
 for(const route of routes)for(let i=1;i<route.length;i++){
   const [x0,s0]=route[i-1],[x1,s1]=route[i],n=Math.ceil(Math.hypot(x1-x0,s1-s0)/.01)
   for(let j=0;j<=n;j++){
     const u=x0+(x1-x0)*j/n,S=s0+(s1-s0)*j/n
     path=Math.min(path,...[...fixtures,...walls].map(f=>gap([u,S,0,0],f)))
     assert(!trial.blocks(-u,S,'E'));samples++
   }
 }
 assert(path>.21,path)
 console.log({compact,samples,fit:round(fit),sweep:round(sweep),path:round(path)})
 return {beds,basins,walls,routes,along,far,door}
}
console.log({returns,projected,scale,fore,first,centre,last,aftEnd,front,axis,stop,back,shift:outer-front})
testPair(true)
const shifted=testPair(true,.28),narrow=testPair(false)
// A shifted pair keeps the longitudinal marks, so even the nearest two
// neighbouring leaves cannot be assumed to survive the wall change.
const doorOverlap=current.map(({d})=>round(overlap(fore,aftEnd,d.s-d.w/2,d.s+d.w/2)))
assert.deepEqual(doorOverlap,[.093,.825,.825,0])
console.log({doorOverlap})
const ink='#143e48',teal='#1e7273',blue='#c4e1df',cream='#fcf9f1',red='#a84024',amber='#f0c189'
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="992" viewBox="0 0 1000 992" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">Aft E Deck, two possible six-berth rooms</title>\n'+
 '<desc id="desc">The printed pair lies across the walking route. Shifting it to port affects two neighbouring cabins. A narrower fit changes the shape of each room.</desc>\n'+
 '<rect width="1000" height="992" fill="'+cream+'"/><g font-family="Arial,sans-serif">\n'
const fmt=v=>v.toFixed(2)
function label(x,y,text,size=16,c=ink,anchor='start',bold=false){
 svg+='<text x="'+fmt(x)+'" y="'+fmt(y)+'" font-size="'+size+'" fill="'+c+'" text-anchor="'+anchor+'" font-weight="'+(bold?700:400)+'">'+text+'</text>\n'
}
function line(points,c=ink,size=2,dash=''){
 svg+='<polyline points="'+points.map(([x,y])=>fmt(x)+','+fmt(y)).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+size+'" stroke-dasharray="'+(dash||'none')+'"/>\n'
}
label(36,42,'Where could the two six-berth rooms fit?',31,ink,'start',true)
label(36,72,'E DECK   /   PORT SIDE      ·      Forward at left, outboard above      ·      Metres aft of the forecastle break',16)
const unit=37
for(const j of [0,1,2,3]){
 const x=36+480*(j%2),y=105+422*Math.floor(j/2)
 const X=s=>x+(s-165)*unit,Y=u=>y+63+(12.18-u)*unit
 function box(u,s,w,h,fill,stroke='none',opacity=1){
   svg+='<rect x="'+fmt(X(s-h/2))+'" y="'+fmt(Y(u+w/2))+'" width="'+fmt(h*unit)+'" height="'+fmt(w*unit)+'" stroke="'+stroke+'" fill="'+fill+'" fill-opacity="'+opacity+'"/>\n'
 }
 function route(points,c=teal,dash=''){line(points.map(([u,s])=>[X(s),Y(u)]),c,2.6,dash)}
 function bunk([u,s,w,h]){
   box(u,s,w,h,blue,teal)
   if(w>h)box(u+.61,s,.38,.45,cream)
   else box(u,s-.61,.45,.38,cream)
 }
 const title=['A    Current model','B    Printed rooms over the model','C    Pair moved outboard','D    Pair within the middle bays'][j]
 label(x,y+12,title,21,ink,'start',true)
 for(const s of [166,168,170,172,174,176]){
   line([[X(s),y+53],[X(s),y+60]],ink,1)
   label(X(s),y+48,s,14,ink,'middle')
 }
 box(lane,170.5,outer-inner,11,'#dbeae2')
 line([[X(165),Y(inner)],[X(176),Y(inner)]],ink)
 line([[X(169.54),Y(inner)],[X(170.46),Y(inner)]],cream,4)
 label(X(170),Y(inner)+21,'Linen room door',14,ink,'middle')
 for(const [i,{beds,wash,d}] of current.entries()){
   const [,u,v]=bank[i]
   if(j>=2&&i>0&&i<3)continue
   box(9.44,(u+v)/2,5.48,v-u,cream,ink)
   label(X((u+v)/2),Y(j===2?9.77:8.94),117+i,16,ink,'middle',true)
   beds.forEach(bunk);box(...wash,amber,ink)
   line([[X(d.s-.43),Y(outer)],[X(d.s+.43),Y(outer)]],cream,3)
   line([[X(d.s-.4125),Y(outer)],[X(d.s-.4125),Y(outer+.825)]],teal,2)
 }
 route([[lane,165],[lane,176]],teal,'8 4')
 if(j===1){
   for(const [u,v] of [[fore,first],[last,aftEnd]]){
     box((back+front)/2,(u+v)/2,back-front,v-u,'#f7c4a3',red,.77)
     label(X((u+v)/2),Y(6.33),'6',24,red,'middle',true)
   }
   route([[front,first],[stop,first],[stop,last],[front,last]],red)
 }
 if(j>=2){
   const t=j===2?shifted:narrow
   const [A,B,C,D]=t.along
   box((outer+t.far)/2,(A+D)/2,t.far-outer,D-A,cream)
   for(const w of t.walls)box(...w,ink)
   t.beds.forEach(bunk);t.basins.forEach(f=>box(...f,amber,ink))
   t.routes.forEach(path=>route(path))
   for(const [s,sign] of [[B,-1],[C,1]])route([[t.door-.4125,s],[t.door-.4125,s+.825*sign]],ink)
   if(j===2){
     for(const [u,v] of [[A,a],[b,D]])box((outer+t.far)/2,(u+v)/2,t.far-outer,v-u,'#ec8654',red,.49)
     label(X(centre),Y(10.75),'Outboard use unresolved',14,red,'middle')
   }
 }
 label(x,y+379,[
  'Four rooms with direct access to Scotland Road.',
  'Both printed rooms cross the entire passage.',
  'The pair extends into rooms 117 and 120.',
  'The passage survives. The rooms change shape.'
 ][j],17,j===1||j===2?red:ink)
 label(x,y+402,[
  'Each blue stack represents two sleeping places.',
  'The shared entrance lies near station 170.25 m.',
  'Each trial door shifts another 280 mm outboard.',
  'Six places per room with a 720 mm nominal aisle.'
 ][j],15)
}
line([[36,949],[110,949]],ink,3)
label(120,955,'2 m',16)
label(206,955,'Teal lines show walks. Gold marks basins. Orange marks conflicts. Trials B–D are unbuilt.',16)
svg+='</g></svg>\n'
const file='docs/plan-393.svg'
if(process.argv.includes('--write'))writeFileSync(file,svg)
else assert.equal(readFileSync(file,'utf8'),svg)
