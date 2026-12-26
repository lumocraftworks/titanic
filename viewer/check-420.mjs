// White Star L2021.003.002, photo 004. Run from the project root after export.
import archived from './branch420-baseline.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {nav,clear,move,travelSpeed,useDoorCollision,walk} from './walk.js'
import {doorSystem} from './doors.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const strokes=[[3286,3608,3641],[3290,3608,3641],[3295,3609,3641],
 [3399,3612,3644],[3404,3612,3644],[3412,3612,3645],[3417,3612,3645]]
const scale=.02434040392
const station=x=>33.8725-scale*(x-3058.975)
const spans=strokes.map(([,a,b])=>b-a)
const centres=strokes.map(([,a,b])=>station((a+b)/2))
const [axis,front,back]=nav.eBranch413
const pitch=back-front
const width=atlas.links.find(g=>g.id==='X1752').width
const close=(a,b)=>assert(Math.abs(a-b)<.001,[a,b])
close(axis,(front+back)/2)
close(width,pitch-.074)
assert(centres.every(s=>Math.abs(axis-s)<.25))
assert(pitch>(Math.min(...spans)-2)*scale&&pitch<(Math.max(...spans)+2)*scale)
const first=6.85,last=11.35,radius=.21
const bedEnds=archived.fit416.filter(([id,,,s])=>['E-3','E-4'].includes(id)&&s>20)
assert.equal(bedEnds.length,2)
for(const [,,,s,,h] of bedEnds){
 close(h,1.974)
 close(s-h/2-(archived.eBranch413[2]+.8+radius),.015)
 close(s-h/2-(18.655+.8+radius),-.105)
}

// GLBs store doors in their closed positions. Clip each candidate triangle to
// the X and Y range of the swept body, then measure the nearer station edge.
// Include both square ends. The torso band spans 0.65–1.65 m above every
// floor height across this walk, plus additional space above and below.
const margins=[Infinity,Infinity],names=['','']
const bounds=[[0,first-radius,1],[0,last+radius,-1],[1,-8.70,1],[1,-7.0,-1]]
function checkTriangle(points,name){
 for(const [k,b,sign] of bounds){
   const out=[]
   let prev=points.at(-1)
   for(const p of points){
     const inside=(p[k]-b)*sign>=0
     if(inside!==((prev[k]-b)*sign>=0)){
       const f=(b-prev[k])/(p[k]-prev[k])
       out.push(p.map((v,i)=>prev[i]+f*(v-prev[i])))
     }
     if(inside)out.push(p)
     prev=p
   }
   if(!out.length)return
   points=out
 }
 const zs=points.map(p=>p[2]-axis)
 const left=Math.min(...zs),right=Math.max(...zs)
 const i=right<0?0:1,margin=(i?left:-right)-radius
 if(margin<margins[i]){margins[i]=margin;names[i]=name}
}
for(const key of ['shell','well','fine-well','bridge','fine-bridge']){
 const buf=readFileSync('dist/form/'+key+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(b.max.y< -8.7||b.min.y> -7||b.max.x<first-radius||b.min.x>last+radius||
     b.max.z<front-.05||b.min.z>back+.05)return
   const g=o.geometry.clone().applyMatrix4(o.matrixWorld)
   const a=g.attributes.position.array,idx=g.index?.array
   for(let j=0;j<(idx?.length??a.length/3);j+=3){
     const u=3*(idx?idx[j]:j),v=3*(idx?idx[j+1]:j+1),w=3*(idx?idx[j+2]:j+2)
     if(Math.min(a[u+2],a[v+2],a[w+2])>back+.05||Math.max(a[u+2],a[v+2],a[w+2])<front-.05||
       Math.min(a[u+1],a[v+1],a[w+1])> -7||Math.max(a[u+1],a[v+1],a[w+1])< -8.7)continue
     checkTriangle([u,v,w].map(i=>[a[i],a[i+1],a[i+2]]),o.userData.name)
   }
 })
}
const mm=n=>Math.round(n*1000)
console.log('Closed branch margins (mm)',margins.map(mm),names)
assert(margins.every(n=>n>.005&&n<.11))

const sys=doorSystem(nav.leaves,nav.accommodation,nav.obstacles)
const doors=sys.leaves.filter(d=>/^E Deck · E-[1-4]$/.test(d.label))
assert.equal(doors.length,4)
let approaches=0,trips=0
function step(p,x,y,speed){
 const endX=p.x+x,endY=p.y+y
 assert(!walk(p,1,0,Math.atan2(x,y),Math.hypot(x,y)/travelSpeed(speed),speed))
 close(p.x,endX);close(p.y,endY);assert.equal(p.level,'E')
 trips++
}
useDoorCollision(sys.blocks)
try{
 for(let i=0;i<=300;i++)assert(clear(first+i*.015,-axis,'E'))
 for(const speed of [1,3,6]){
   const p={level:'E',x:first,y:-axis}
   step(p,last-first,0,speed);step(p,first-last,0,speed)
 }
 for(const d of doors){
   sys.set(d,true);sys.advance(1)
   for(const dir of [-1,1]){
     const a={x:d.x,y:-d.s+dir*.36,level:'E'}
     assert(clear(a.x,a.y,'E'))
     const options=[[0,dir*.44],[.3,0],[-.3,0]].map(([x,y])=>{
       const p={...a}
       move(p,x,y)
       if(Math.hypot(p.x-a.x-x,p.y-a.y-y)>.001)return false
       move(p,-x,-y)
       return p.level==='E'&&Math.hypot(p.x-a.x,p.y-a.y)<.001
     })
     assert(options.some(Boolean),[d.label,dir])
     approaches++
     if(dir===Math.sign(axis-d.s)){
       assert(options[0])
       for(const speed of [1,3,6]){
         const p={...a}
         step(p,0,dir*.44,speed);step(p,0,-dir*.44,speed)
       }
     }
   }
   sys.set(d,false);sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log({approaches,trips})

// Reproduce the published study 420 drawing with its contemporary inputs.
// The geometry and route checks above always exercise the current export.
{
const nav=archived
const rooms=Object.values(nav.lowerRooms).slice(-4)
const doors=doorSystem(nav.leaves,[],nav.obstacles).leaves.filter(d=>d.label.startsWith('E Deck · E-'))
const [axis,front,back]=nav.eBranch413
const width=.636,pitch=.710,margins=[.041,.023]
const ink='#193549',sea='#01665e',clay='#9a4723',stone='#dcdad2'
const X=x=>45+(x-7.52)*145,Y=z=>153+(z-17.5)*145
const f=v=>v.toFixed(2)
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="748" viewBox="0 0 1120 748" role="img" aria-labelledby="title desc">\n'+
 '<title id="title">Clearance at the E-3 and E-4 doors</title>\n'+
 '<desc id="desc">The after partition moves forward by 120 millimetres. At 800 millimetres inside each room, a 420 millimetre circle clears the nearest bed by 15 millimetres. The route to each bedside still bends.</desc>\n'+
 '<rect width="1120" height="748" fill="#faf9f4"/><g font-family="Arial,sans-serif">\n'
function text(x,y,label,size=17,color=ink,bold=false,anchor='start'){
 svg+='<text x="'+f(x)+'" y="'+f(y)+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+color+'" font-weight="'+(bold?700:400)+'">'+label+'</text>\n'
}
function rect(x,t,w,h,color){
 svg+='<rect x="'+f(X(x))+'" y="'+f(Y(t))+'" width="'+f(w*145)+'" height="'+f(h*145)+'" fill="'+color+'"/>\n'
}
function line(points,color=ink,w=2,dash='none'){
 svg+='<polyline fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" points="'+points.map(([x,z])=>f(X(x))+','+f(Y(z))).join(' ')+'"/>\n'
}
text(44,54,'E Deck    /    More room to enter E-3 and E-4',32,ink,true)
text(44,93,'Bow above    ·    Starboard to the right    ·    Detail of the transverse passage    ·    Dimensions in millimetres',17,sea)
rect(7.52,17.50,4.16,2.76,'#fff')
for(const [,,x,z,w,h] of nav.fit416){
 const lo=Math.max(z-h/2,17.5),hi=Math.min(z+h/2,20.26)
 rect(x-w/2,lo,w,hi-lo,stone)
}
rect(7.52,front+.037,4.16,width,'#daefe7')
rect(7.52,axis-radius,4.16,2*radius,'#b1daca')
text(X(9.60),Y(axis)+6,'From alley   →    '+mm(width)+' clear between wall faces',16,ink,true,'middle')
for(const t of [front,back]){
 let u=7.52
 for(const d of doors.filter(r=>Math.abs(r.s-t)<.001)){
   const half=(d.w+.035)/2
   rect(u,t-.037,d.x-half-u,.074,ink)
   u=d.x+half
   if(t===front)line([[d.x-half,t],[u,t]],ink,4)
   else{
     line([[d.hx,t],[d.hx,t+d.w]],clay,4)
     line(Array.from({length:13},(_,i)=>[d.hx+d.ux*d.w*Math.cos(i*Math.PI/24),t+d.w*Math.sin(i*Math.PI/24)]),clay,1.2,'4 4')
     const aisle=d.x<9?8.57:10.67
     svg+='<circle cx="'+f(X(d.x))+'" cy="'+f(Y(t+.8))+'" r="'+f(radius*145)+'" stroke="'+sea+'" stroke-width="2" fill="#d6f1e7"/>\n'
     line([[d.x,t],[d.x,t+.8]],ink,1.7,'3 4')
     line([[d.x,t],[d.x,19.05],[aisle,19.15],[aisle,20.26]],sea,3)
     text(X(d.x),Y(20.05),d.x<9?'E-3':'E-4',20,ink,true,'middle')
   }
 }
 rect(u,t-.037,11.68-u,.074,ink)
}
line([[7.52,18.655],[11.68,18.655]],clay,2,'7 4')
line([[9.62,back],[9.62,20.26]],ink,9)
for(const [x,label] of [[8.83,'E-1'],[10.535,'E-2']])text(X(x),Y(17.67)+5,label,18,ink,true,'middle')
line([[7.52,20.51],[8.52,20.51]],ink,4)
text(X(8.60),Y(20.51)+5,'1 metre',16)
text(45,643,'The dashed brown line marks the earlier wall.',17,clay,true)
text(45,676,'Circles show the visitor after 800 mm straight inside each cabin.',17)
text(45,705,'Green lines show the guided turns into the aisles.',17,sea,true)
function note(y,title,lines){
 text(700,y,title,21,sea,true)
 lines.forEach((v,i)=>text(700,y+32+i*24,v,16))
}
note(164,'White Star    /    Sheet 004',[
 'At the branch mouth the two wall lines are',
 Math.min(...spans)+'–'+Math.max(...spans)+' pixels apart. The scale from the side lights',
 'suggests about 0.70 m between centres.',
 'The fit uses '+mm(pitch)+' mm. The walls are estimated.'])
note(337,'Approach from the alley',[
 'The after partition moves forward 120 mm.',
 'The passage centre moves forward 60 mm.',
 'With the doors shut, a centred 420 mm body',
 'clears the forward side by '+mm(margins[0])+' mm and the',
 'after side by '+mm(margins[1])+' mm at the closest points.'])
note(530,'Where to turn',[
 'The straight test now clears both bed ends',
 'by 15 mm. Turn before reaching them.',
 'In E-3 bear outboard by 170 mm.',
 'In E-4 bear inboard by 190 mm.'])
text(700,705,'420    /    Love collection L2021.003.002',15,sea,true)
svg+='</g></svg>\n'
const path='docs/plan-420.svg'
if(process.argv.includes('--write'))writeFileSync(path,svg)
else assert.equal(svg,readFileSync(path,'utf8'))
}
