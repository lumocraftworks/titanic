// Study 397 · The dining stairs with both H gates shut. Run from the repo root.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Raycaster,Vector3,DoubleSide} from 'three'
import {q,nav,clear,floor,useDoorCollision} from './walk.js'
import {doorSystem} from './doors.js'
import {stepRoute} from './promenade.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const gates=sys.leaves.filter(d=>d.study===287)
const [c,run,width]=q.passage.dining
const lane=q.passage.centre
const casing=q.passage.saloon.case
const near=(a,b)=>assert(Math.abs(a-b)<.001,[a,b])
function get(n,kind,spaces){
 const link=atlas.links[n-1]
 assert.equal(link.id,'X'+String(n).padStart(3,'0'))
 assert.equal(link.kind,kind)
 if(spaces)assert.deepEqual(link.spaces,spaces)
 return link
}
assert.deepEqual(gates.map(d=>d.gate287),[get(158,'bulkhead').id,get(159,'bulkhead').id])
near(width,20*.3048)
const stairs=nav.stairs.filter(([name])=>name==='Dining')
assert.equal(stairs.length,4)
const trials=[],flights=[]
for(const id of [321,322]){
 const fwd=id===321
 const link=get(id,'review',[fwd?'F044':'F047','E011'])
 assert(link.grade.includes(fwd?'X086 or X087 then X114':'X084 or X085 then X113'))
 const [[f,s,x],[e,v,u]]=link.points
 assert(f==='F'&&e==='E'&&u===lane&&s===v&&clear(u,-v,'E'))
 near(s,fwd?87:99)
 const boxes=nav.obstacles.filter(([k,a,b,l,r])=>k==='m'&&a<=s&&b>=s&&l<=x&&x<=r)
 assert.equal(boxes.length,1)
 assert(!clear(x,-s,'m'))
 const [,a,b,l,r]=boxes[0]
 near(l,-casing);near(r,casing);near(x-l,.38)
 near(Math.min(s-a,b-s),fwd?3.905:.905)
 trials.push({id:link.id,s,x,a,b})
}

let walks=0
const shut=()=>gates.forEach(d=>assert(!d.open&&!clear(d.x,-d.s,d.level)))
useDoorCollision(sys.blocks)
try{
 for(const id of [84,85,86,87]){
   const fwd=id>=86,room=fwd?'F044':'F047'
   const flight=get(id,'flight',[room,'E057'])
   const [[,s,x,k],[,t,u,h]]=flight.points
   assert(k==='m'&&h==='z'&&flight.width===width/4&&u===x)
   const stair=nav.stairs.indexOf(stairs.find(([,lo,hi,X,S,T,W])=>lo===k&&hi===h&&X===x&&S===s&&T===t&&W===flight.width))
   assert(stair>=0)
   near(t-s,fwd?run:-run)
   const exit=get(fwd?114:113,'threshold',['E011','E057'])
   const upper=exit.points[0][1]
   near(exit.points[1][1],upper)
   near(upper,t+(fwd?1.04:-1.04))
   flights.push({id:flight.id,s,t,x,upper,fwd})
   for(const side of [-1,1]){
     const crossing=(fwd?880:882)+(side>0?1:0)
     const aisle=get(crossing,'open edge',[['F042','F043','F045','F046'][crossing-880],room])
     const [[,lower,edge]]=aisle.points
     near(edge,side*casing);near(lower,s+(fwd?-1.04:1.04))
     const path=[[side*4.05,lower,k],[x,lower,k],[x,upper,h],[lane,upper,'E']]
     for(const speed of [1,3,6])for(const reverse of [false,true]){
       const points=reverse?[...path].reverse():[...path]
       const [xx,ss,level]=points.shift(),pos={x:xx,y:-ss,level}
       const levels=[level]
       assert(clear(xx,-ss,level))
       shut()
       for(let i=0;points.length;i++){
         const result=stepRoute(pos,points,1/35,speed)
         assert(i<1000&&!result.to&&!result.blocked,JSON.stringify({id,side,speed,reverse,pos,result,points}))
         if(levels.at(-1)!==pos.level)levels.push(pos.level)
       }
       shut()
       assert.deepEqual(levels,reverse?['E','z',stair,'m']:['m',stair,'z','E'])
       const [X,S]=reverse?path[0]:path.at(-1)
       near(pos.x,X);near(-pos.y,S)
       walks++
     }
   }
 }
}finally{useDoorCollision(null)}
assert.equal(walks,48)

// Check each port casing from the saloon aisle at three fore/aft offsets.
const glb=readFileSync('dist/form/shell.glb')
const {scene}=await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'')
scene.updateMatrixWorld(true)
const walls=[]
scene.traverse(o=>{if(o.isMesh&&o.userData.name==='shell.chalk'){o.material.side=DoubleSide;walls.push(o)}})
assert.equal(walls.length,1)
let rays=0
for(const t of trials)for(const ds of [-.37,0,.37])for(const height of [.22,1.2,1.96]){
 const s=t.s+ds,x=-casing-.5
 const ray=new Raycaster(new Vector3(x,floor(x,-s,'m')+height,s),new Vector3(1,0,0),0,1)
 const hit=ray.intersectObjects(walls,false)[0]
 assert(hit&&Math.abs(hit.point.x+casing)<.003,[s,height,hit?.point.x])
 rays++
}
console.log(walks,'directed walks with both H doors shut,',rays,'casing contacts, two rejected ladder locations')

// Same model scale and orientation on F and E. Omit tables and service rooms.
const ink='#173b4b',sea='#006c6b',ochre='#9b520b',brick='#a63227',paper='#fcf9f2'
let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 770" width="1100" height="770" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">Dining saloon routes up to Scotland Road</title>\n'+
 '<desc id="desc">The forward dining room uses the starboard stairs and after threshold. The after dining room uses the port stairs and forward threshold. Two earlier ladder positions lie inside casings.</desc>\n'+
 '<rect width="1100" height="770" fill="'+paper+'"/><g font-family="Arial,sans-serif">\n'
const fmt=x=>x.toFixed(2)
function text(x,y,s,size=16,color=ink,anchor='start',strong=false){
 svg+='<text x="'+fmt(x)+'" y="'+fmt(y)+'" font-size="'+size+'" font-weight="'+(strong?700:400)+'" fill="'+color+'" text-anchor="'+anchor+'">'+s+'</text>\n'
}
function line(points,col,w=2){
 svg+='<polyline fill="none" stroke="'+col+'" stroke-width="'+w+'" points="'+points.map(p=>p.map(fmt).join(',')).join(' ')+'"/>\n'
}
text(32,42,'From third-class dining to Scotland Road',32,ink,'start',true)
text(32,75,'Forward at left   ·   Port above   ·   Stations in metres aft of the forecastle break   ·   Both H doors closed',17)
const scale=26
for(const onF of [true,false]){
 const origin=onF?32:572,X=s=>origin+scale*(s-85),Y=x=>350+scale*x
 const route=(ps,col=ink,w=2)=>line(ps.map(([s,x])=>[X(s),Y(x)]),col,w)
 const label=(s,x,t,color=ink,size=15)=>text(X(s),Y(x)+5,t,size,color,'middle',true)
 function rect(a,b,l,r,fill,stroke='none'){
   svg+='<rect x="'+fmt(X(a))+'" y="'+fmt(Y(l))+'" width="'+fmt(scale*(b-a))+'" height="'+fmt(scale*(r-l))+'" fill="'+fill+'" stroke="'+stroke+'"/>\n'
 }
 text(origin,117,onF?'F Deck   /   Approach either pair':'E Deck   /   Turn to port',22,ink,'start',true)
 for(const s of [86,90,94,98,102]){
   text(X(s),143,s,14,ink,'middle')
   line([[X(s),149],[X(s),155]],ink,1)
 }
 rect(85,104,-7.4,7.4,'#f1ede2','#bac5c1')
 if(onF){
   route([[c,-7.4],[c,-width/2]])
   route([[c,width/2],[c,7.4]])
   for(const gate of gates)route([[c,gate.x-gate.w/2],[c,gate.x+gate.w/2]],brick,7)
   for(const {id,s,x,a,b} of trials){
     const left=Math.max(a,85),right=Math.min(b,104)
     rect(left,right,-casing,casing,'#cdd6d8',ink)
     label((left+right)/2,.35,'Casing')
     for(const j of [1,-1])route([[s-.29,x-j*.29],[s+.29,x+j*.29]],brick,4)
     label(s,-1.94,id,brick)
   }
   label(88.2,-5.8,'Forward saloon',sea)
   label(100.7,-5.8,'After saloon',ochre)
   label(c+1.9,6.47,'H doors',brick,15)
 }else{
   const left=trials[0].b,right=trials[1].a
   rect(left,right,lane+q.passage.width/2,3.618,paper,ink)
   rect(85,104,lane-q.passage.width/2,lane+q.passage.width/2,'#deebe5',ink)
   label(88.2,lane,'Scotland Road')
   for(const n of [113,114]){
     const {points:[[,,x],[,s,y]],width:w,id}=get(n,'threshold')
     route([[s-w/2,(x+y)/2],[s+w/2,(x+y)/2]],'#deebe5',5)
     label(s+(n===113?-2.12:2.12),-3.75,id,n===113?ochre:sea)
   }
   label(c,5.1,'From Scotland Road, use X113')
   label(c,6.05,'to descend to the after saloon.',ink,14)
 }
 for(const {s,t,x,fwd} of flights){
   const col=fwd?sea:ochre,sign=fwd?1:-1
   rect(c-run/2,c+run/2,x-width/8,x+width/8,fwd?'#c5e5df':'#f9e0be',ink)
   for(let i=1;i<12;i++){
     const at=s+(t-s)*i/12
     route([[at,x-width/8],[at,x+width/8]],'#a7b8b4',1)
   }
   route([[s,x],[t-.16*sign,x]],col,3)
   route([[t-.5*sign,x-.22],[t-.16*sign,x],[t-.5*sign,x+.22]],col,3)
   const end=onF?s:t,offset=(onF?-1:1)*sign
   route([[end,x],[end+offset*1.04,x],[end+offset*1.04,onF?4.05:lane]],col,3)
   if(onF)route([[end+offset*1.04,x],[end+offset*1.04,-4.05]],col,3)
 }
}
text(32,575,'×   X321 and X322 land inside the F casings.',17,brick)
text(572,575,'Arrows point up. Each flight is 1.524 m wide.',17)
line([[32,600],[1066,600]],ink,1)
for(const [i,name,col,ids] of [[0,'Forward saloon',sea,'X880 / X881     →     X086 / X087     →     X114'],[1,'After saloon',ochre,'X882 / X883     →     X084 / X085     →     X113']]){
 const y=635+i*44
 line([[32,y-6],[72,y-6]],col,5)
 text(88,y,name,19,col,'start',true)
 text(300,y,ids,18)
 text(790,y,i?'Port pair, climb forward':'Starboard pair, climb aft',18,col)
}
line([[32,720],[32+scale*3,720]],ink,4)
text(124,726,'3 m',16)
text(204,726,'Model positions. The absolute station of bulkhead H remains uncertain. Furniture omitted.',16)
svg+='</g></svg>\n'
const target='docs/plan-397.svg'
if(process.argv.includes('--write'))writeFileSync(target,svg)
else assert.equal(readFileSync(target,'utf8'),svg)
