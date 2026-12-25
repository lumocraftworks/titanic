// D Deck after baths. Keep the blocked centre and the two existing lateral routes independent.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {cast,hull,vertical} from './check-335.mjs'
import {nav,floor,walk,travelSpeed,clear,useDoorCollision,views,zone,shortcuts} from './walk.js'
import {doorSystem} from './doors.js'
import {evidence} from './evidence.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import graph from '../docs/spaces/paths37.json' with {type:'json'}

const root=graph.findIndex(([x,s,k])=>k==='U'&&x===0&&s===-113)
const net=new Set([root])
for(const i of net)for(const j of graph[i].slice(4))net.add(j)
const sys=doorSystem(nav.leaves,[],nav.obstacles)
const leaves=sys.leaves.filter(d=>d.study===378)
assert.equal(leaves.length,2)
assert.equal(nav.starts378.length,2)
const height=(x,s)=>floor(x,-s,'V')
const sight=(x,s,h)=>new Vector3(x,height(x,s)+h,s)
let walks=0,sections=0,sweep=Infinity,head=Infinity
useDoorCollision(sys.blocks)
try{
 for(const [i,[key,label,x,s]] of nav.starts378.entries()){
   const d=leaves.find(o=>o.label===label),k=Math.sign(x)
   const [title]=views[shortcuts.indexOf(key)]
   const link=atlas.links.find(o=>o.name===label&&o.kind==='door')
   assert.deepEqual(link.points,[['D',210.45,k*2.30,'V']])
   assert(link.spaces.includes('D058'))
   assert.equal(zone(x,-s,'V'),title)
   assert(evidence(title,d).items.some(([n])=>n==='Opening'),title)
   assert(clear(x,-s,'V')&&!clear(d.x,-s,'V')&&!clear(0,-209.32,'V'))
   for(const h of [-1,1]){
     const eye={x:d.x-.4*h,y:d.z+1.4,z:d.s}
     assert.equal(sys.target(eye,{x:h,z:0},'V'),d)
   }
   const [,u,t,w,l]=nav.fit378[i]
   assert(!clear(u,-t,'V'))
   for(let j=0;j<=90;j++)for(let n=0;n<=70;n++){
     const a=j*d.turn*Math.PI/180,r=d.w*n/70
     const dx=Math.abs(d.hx+d.us*r*Math.sin(a)-u)-w/2
     const ds=Math.abs(d.hs+d.us*r*Math.cos(a)-t)-l/2
     sweep=Math.min(sweep,Math.hypot(Math.max(0,dx),Math.max(0,ds))-(r>=.48&&r<=.65?.096:.04))
   }
   assert(sweep>.20,[label,sweep])
   sys.set(d,true)
   sys.advance(1)
   assert(d.dx*k<-.99)
   const path=nav.routes378[i]
   for(const line of [path,[...path].reverse()])for(const speed of [1,3,6]){
     const [[X,S,level],[a,b]]=line,p={x:X,y:-S,level}
     const dx=a-X,dy=S-b,time=Math.hypot(dx,dy)/travelSpeed(speed),n=Math.ceil(time/.05)
     for(let m=0;m<n;m++)walk(p,1,0,Math.atan2(dx,dy),time/n,speed)
     assert(Math.hypot(p.x-a,p.y+b)<.001&&p.level==='V',JSON.stringify({key,p}))
     walks++
   }
   for(let j=0;j<=54;j++)for(const off of [-.16,0,.16]){
     const v=k*(1.75+.025*j),h=height(v,s+off)
     const hits=vertical(v,s+off,h-.15,h+3).filter(o=>!o.id.includes('.TandemLeaf331.'))
     assert(hits.some(o=>o.id==='shell.deck'&&Math.abs(o.p.y-h)<.008))
     const up=hits.find(o=>o.p.y-h>.055)
     assert(up&&up.p.y-h>1.91,[v,s+off,up?.id])
     head=Math.min(head,up.p.y-h)
     sections++
   }
   // Physical pan, rim, waste cap and wall rail in each GLB.
   const z=height(u,t)
   for(const [v,station,h,m] of [[u,t,.186,'chalk'],[u+k*.31,t,.55,'chalk'],[u,t+l/2-.20,.194,'buff'],[u-k*.30,t,1.035,'iron']]){
      assert(vertical(v,station,z+h-.025,z+h+.025).some(o=>o.id.includes('Bath378.'+m)),[v,station,h,m])
   }
   for(const h of [.3,1.15,1.65]){
     assert(cast(sight(x,209.16,h),sight(x,209.45,h)).some(o=>o.id==='shell.chalk'))
   }
   sys.set(d,false)
   sys.advance(1)
 }
}finally{useDoorCollision(null)}
console.log('378 walks, sections, minimum sweep and headroom',walks,sections,sweep,head)

// Test the fixed-grid hypothesis in both outer bands. The 115 mm slab must
// clear the hull at its underside. Sample the cambered floor at the ray hit.
function edge(k,s){
 let x=k*4.40
 for(let n=0;n<6;n++){
   const z=height(x,s)-.115
   const hit=cast(new Vector3(0,z,s),new Vector3(k*16,z,s)).find(hull)
   assert(hit)
   x=hit.p.x
 }
 return Math.abs(x)
}
const bands=[]
const cell=1.825-.08,stack=1.95*.64
for(const k of [-1,1])for(const a of [212.10,213.925]){
 const samples=Array.from({length:74},(_,i)=>edge(k,a+i*.025))
 const maximum=Math.max(...samples)-4.44
 const minimum=Math.min(...samples)-4.44
 const floorArea=samples.slice(1).reduce((area,w,i)=>area+.025*((w+samples[i])/2-4.44),0)
 assert(cell<1.95&&cell<3*.64&&maximum<2*1.95)
 if(a>213)assert(floorArea<3*stack&&minimum<1.95)
 bands.push({k,a,samples,floorArea})
 console.log('378 outside',k,a,'breadth range and generous area',minimum,maximum,floorArea)
}
// The earlier solid plate under the mattress would hit both rays. Check
// each frame centre and a clear interstice within the same bedding tier.
// Study 335 intentionally clips beyond 217 m. Include both aft cabin
// fittings from the complete offline stern export for these short rays.
const data=readFileSync('dist/form/stern.glb')
const {scene}=await new GLTFLoader().parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
scene.updateMatrixWorld(true)
const fittings=new Map()
scene.traverse(o=>{
 if(o.isMesh&&/\.(Berth|BasinMirror)37[04]\.iron$/.test(o.userData.name)){
   o.material.side=DoubleSide
   fittings.set(o.userData.name,o)
 }
})
const hits=(id,x,s,lo,hi)=>new Raycaster(new Vector3(x,lo,s),new Vector3(0,1,0),0,hi-lo)
 .intersectObject(fittings.get('stern.'+id+'.iron'),false).length
let webs=0,wastes=0
for(const study of [370,374])for(const [,kind,x,s] of nav['fit'+study]){
 const k=Math.sign(x)
 if(kind==='Berth'){
   for(const base of [.33,1.23]){
     const z=height(x,s)+base
     const iron=(u,t)=>hits('Berth'+study,u,t,z+.005,z+.056)
     assert(iron(x,s)&&!iron(x+.03,s+.03),[study,x,s])
     webs++
   }
 }else if(kind==='BasinMirror'){
   const a=study===370?x:x+.15*k,b=study===370?s+.15:s
   const v=study===370?x:a-.218*k,t=study===370?b-.218:s
   const z=height(a,b)
   assert(hits('BasinMirror'+study,v,t,z+.32,z+.548),[x,s])
   wastes++
 }
}
assert.deepEqual([webs,wastes],[16,6])
console.log('378 web and discharge checks',webs,wastes)

const file='docs/plan-378.svg'
const ink='#133646',paper='#faf8f2',teal='#bfdfd8',rust='#ae4e2c',amber='#efd0a2'
const svg=['<svg xmlns="http://www.w3.org/2000/svg" width="1190" height="950" viewBox="0 0 1190 950">',
 '<title>After baths and provisional outer compartments on D Deck</title>',
 '<rect width="1190" height="950" fill="'+paper+'"/>','<g font-family="Arial,sans-serif" fill="'+ink+'">']
function text(x,y,value,size=16,anchor='start',weight=400){
 svg.push(`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}">${value}</text>`)
}
const X=s=>+(595-(s-212.5)*48).toFixed(1),Y=x=>+(492+48*x).toFixed(1)
function box(a,b,l,r,colour,edge='none'){
 svg.push(`<rect x="${X(b)}" y="${Y(l)}" width="${(48*(b-a)).toFixed(1)}" height="${(48*(r-l)).toFixed(1)}" fill="${colour}" stroke="${edge}"/>`)
}
text(42,52,'D Deck   /   After baths and outer cabins',29,'start',700)
text(1148,50,'STUDY 378     ·     BOW RIGHT',15,'end')
text(42,87,'Port above. Orange areas end at the hull under the deck slab. Their widths omit any new side lining.',17)
for(const {k,a,samples,floorArea} of bands){
 const points=[[a,k*4.44],...samples.map((x,i)=>[a+i*.025,k*x]),[a+1.825,k*4.44]]
 svg.push(`<polygon points="${points.map(([s,x])=>X(s)+','+Y(x)).join(' ')}" fill="${amber}" stroke="${rust}" stroke-width="1.2"/>`)
 text(X(a+.9125),Y(k*5.48)+5,floorArea.toFixed(2)+' m²',14,'middle')
}
for(const [k,a,b,l,r] of nav.areas)if(k==='V'&&b>208&&a<216&&Math.max(Math.abs(l),Math.abs(r))<=5.8){
 box(Math.max(a,208),Math.min(b,216),l,r,teal)
}
for(const [k,a,b,l,r] of nav.obstacles)if(k==='V'&&b>208&&a<216&&Math.min(b-a,r-l)<.13&&Math.max(Math.abs(l),Math.abs(r))<=5.83){
 box(Math.max(a,208),Math.min(b,216),l,r,ink)
}
for(const [n,x,s,w,l] of nav.fit378){
 box(s-l/2,s+l/2,x-w/2,x+w/2,paper,ink)
 text(X(s),Y(x)+5,'Bath',14,'middle')
}
for(const [,kind,x,s,w,l] of nav.fit374)box(s-l/2,s+l/2,x-w/2,x+w/2,kind==='Berth'?'#598093':paper,ink)
for(const d of nav.leaves)if(d.study===374||d.study===378||d.study===349){
 const dx=d.us ? .04:d.w/2,ds=d.us?d.w/2:.04
 box(d.s-ds,d.s+ds,d.x-dx,d.x+dx,rust)
}
text(44,196,'Six-berth trial',21,'start',700)
text(44,230,'Each stack reserves 1.95 × 0.64 m.')
text(44,257,'Three need 3.744 m² before access.')
text(44,284,'Both aft cells fall short.')
text(44,331,'Aisle trial',21,'start',700)
text(44,365,'The forward cells have more area.')
text(44,392,'The clear length is only 1.745 m.')
text(44,419,'Three rows need 1.92 m.')
text(44,655,'Limits',21,'start',700)
text(44,689,'The orange shapes test the existing')
text(44,716,'partitions. A new transverse datum')
text(44,743,'or different frame could change this.')
text(863,277,'From the stair',21,'start',700)
text(863,311,'Follow the outboard return.')
text(863,338,'Both bath doors open inwards.')
text(863,365,'Side openings are estimates.')
text(863,621,'Existing fittings',21,'start',700)
text(863,655,'Blue marks the four inner stacks.')
text(863,682,'The wall between the baths')
text(863,709,'remains closed.')
text(507,492+5,'Ladder screen',14,'middle')
text(595,907,'Areas are sampled in the model. They do not establish historical room capacity.',16,'middle')
svg.push('<rect x="44" y="899" width="96" height="4"/>')
text(155,907,'2 m',15)
svg.push('</g></svg>')
const contents=svg.join('\n')+'\n'
if(process.argv.includes('--write'))writeFileSync(file,contents)
else assert.equal(readFileSync(file,'utf8'),contents,'Refresh the D bath plan using --write')
for(const [key,,x,s] of nav.starts378){
 assert([...net].some(i=>{
   const [u,t,k]=graph[i]
   return k==='V'&&Math.hypot(u-10*x,t-10*s)<2
 }),key)
}
