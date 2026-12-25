// Measured controls with the study 299 approach and combined D/E surface.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {clear,floor,move,nav,q} from './walk.js'
import {glaze219} from './glass219.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}

const csv=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(r=>r.split(','))
const records=csv('d291'),lights=csv('d291-lights'),windows=csv('windows28')
assert.equal(records.length,75)
assert.equal(lights.length,40)
const index=new Map(records.map(r=>[r[0],r]))
assert.equal(index.size,75)
const cabins=records.filter(r=>r[0].startsWith('D-'))
assert.equal(cabins.length,49)
const group=k=>records.filter(r=>r[1]===k)
for(const [k,n] of [['fore-bank',8],['inner',13],['tandem-inner',14],['tandem-outer',14],['bath',8],['lavatory',2],['branch',8]])assert.equal(group(k).length,n)
for(let i=1;i<=50;i++)assert.equal(index.has('D-'+i),i!==13)
for(const [id,k,side,a,b,c,d,u,v,marks,extra,basin] of cabins){
 const n=+id.slice(2)
 assert.equal(side,n%2?'S':'P')
 assert(+a<+b&&+c<+d&&+u>=+a&&+u<=+b&&+v>=+c&&+v<=+d,id)
 assert([a,b].includes(u)||[c,d].includes(v),id)
 assert(['forward','aft','inboard'].includes(basin),id)
 assert.equal(marks,n<=6?'1+3':n<40?'1+2+3':'1')
 assert.equal(extra,n>=40?'2':'')
 // An indicated opening should adjoin exactly one of the traced circulation bands.
 const routes=group(n>=40?'alley':'branch').filter(([, ,h,l,r,t,b])=>
   h===side&&+u>=l-6&&+u<=+r+6&&+v>=t-6&&+v<=+b+6)
 assert.equal(routes.length,1,id)
 if(n<40)assert(Math.min(...routes[0].slice(3,5).map(x=>Math.abs(x-u)))<=6,id)
}
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length
const near=(a,b,t=.001)=>Math.abs(a-b)<t
const fit={}
// D plate reduced to 6,600 px. Study 270 compares 3-foot frame pitches.
const frame=u=>92.06+(3405.69-u)*.9144/22.08461
const branches=[4551,4749,4948,5148].map(frame)
for(const side of ['P','S']){
 const sign=side==='P'?-1:1
 const L=lights.filter(r=>r[0]===side)
 const ids=windows.flatMap(([d,h,s,,,,,,m],i)=>d==='D'&&h[0].toUpperCase()===side&&+s>=15.24&&+s<=48.25&&m==='shell.Lights.glass'?[i+1]:[])
 assert.deepEqual(L.map(r=>+r[1]),ids.reverse())
 const pts=[]
 for(const [,id,a,b,v,s,status] of L){
   assert(near(windows[id-1][2],+s))
   if(status!=='ink'){
     assert(!a&&!b&&!v&&[245,250,369].includes(+id))
     continue
   }
   assert(+b- +a>21&&+b- +a<40)
   pts.push({u:(+a+ +b)/2,s:+s,breadth:Math.abs(+windows[id-1][3]),v:+v})
 }
 assert.equal(pts.length,side==='P'?18:19)
 const U=mean(pts.map(p=>p.u)),S=mean(pts.map(p=>p.s))
 const slope=mean(pts.map(p=>(p.u-U)*(p.s-S)))/mean(pts.map(p=>(p.u-U)**2))
 const at=u=>S+(u-U)*slope
 fit[side]=at
 const rms=Math.sqrt(mean(pts.map(p=>(at(p.u)-p.s)**2)))
 const across=mean(pts.map(p=>Math.abs(p.v-2015)/p.breadth))
 const alley=index.get('alley-'+side)
 const [lo,hi]=alley.slice(5,7).map(v=>(v-2015)/across)
 assert(lo<sign*5.8&&sign*5.8<hi)
 assert(rms<.23&&Math.abs(1/slope+60)<.6)
 assert(at(1568)>48.8&&at(3496)>16.75)
 console.log(side,pts.length,'marks, metres per px',slope,'origin',at(0),'RMS',rms,'transverse px/m',across,'aisle',lo,hi)
 // 362. These are separate registrations, not two exact wall dimensions.
 const [,wall,,light]=nav.shelter362
 const plate=frame(5228)
 const projected=at(3496)
 const local=group('fore-bank').filter(r=>r[2]===side).map(r=>19.44+slope*(r[4]-r[3]))
 assert(local.length===4&&local.every(s=>Math.abs(s-wall)<.13))
 assert(Math.abs(plate-wall)<.08&&Math.abs(projected-wall)<.30)
 const ahead=L.filter(r=>r[6]==='ahead')
 assert(ahead.length===1&&+ahead[0][5]===light&&light+.18<Math.min(plate,projected,...local))
 console.log('362',side,'D wall stations, comparative / global / local',plate,projected,local[0])
 const bands=group('branch').filter(r=>r[2]===side)
 const branch=bands.map(r=>at((+r[3]+ +r[4])/2))
 const nearest=branch.map(s=>pts.reduce((a,b)=>Math.abs(a.s-s)<Math.abs(b.s-s)?a:b))
 assert(nearest.every((p,i)=>Math.abs(p.s-branch[i])<.18))
 // Compare two provisional positions for each 100 mm wall pair.
 // Keep clear of the study 244 lip at the inside of the hull.
 const margins=bands.map((row,i)=>{
   const s=nearest[i].s
   const d=+windows[L.find(r=>+r[5]===s)[1]-1][7]
   assert(near(s,branches[i],.11))
   assert(near(branch[i],branches[i],.14))
   const radius=d*.31*1.14
   const centered=(at(+row[3])-at(+row[4]))/2-.05-radius
   return [centered-Math.abs(s-branch[i]),centered]
 })
 assert(margins.every(([a,b])=>b>.10&&b>a))
 assert.deepEqual(margins.map(([a])=>a<0),[side==='P',false,false,side==='S'])
 console.log('100 mm wall trial, mm behind lip before and after centring',margins.map(r=>r.map(x=>Math.round(x*1000))))
 console.log('Branch centres',branch,'nearest shell stations',nearest.map(p=>p.s))
 for(const id of ['X813','X814']){
   const station=atlas.links.find(l=>l.id===id).points[0][1]
   assert(Math.min(...branch.map(s=>Math.abs(s-station)))>3.3)
 }
}
assert(near(fit.P(2707),29.95,.02))
assert(fit.P(2681)<q.funnels[0]&&q.funnels[0]<fit.P(1775))
const stair=nav.stairs.find(r=>r[0]==='Racquets D')
assert(Math.abs(fit.S(3131)-nav.notch346[0])<.07&&Math.abs(fit.S(2954)-stair[5])<.08)
for(const id of ['D011','D104']){
 const [a,b,l,r]=atlas.spaces.find(s=>s.id===id).box
 assert.equal(nav.areas.some(([k,c,d,u,v])=>k==='d'&&Math.min(b,d)>Math.max(a,c)&&Math.min(r,v)>Math.max(l,u)),id==='D104',id)
}
for(const id of ['X699','X700','X813','X814','X1056','X1086','X1226']){
 const [,s,x]=atlas.links.find(l=>l.id===id).points[0]
 assert.equal(clear(x,-s,'d'),['X699','X700','X1226'].includes(id),id)
}
for(const sign of [-1,1]){
 const p={x:sign*5.80,y:-49,level:'d'}
 move(p,0,29)
 assert(near(-p.y,20),JSON.stringify(p))
}

const layers=[]
for(const file of ['shell','bridge','well','fine-bridge','fine-well']){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(box.min.y>-3||box.max.y< -9||box.min.z>50||box.max.z<14)return
   glaze219(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry)
   o.raycast=acceleratedRaycast
   layers.push(o)
 })
}
const name=t=>t.object.userData.name||t.object.parent.userData.name
const cast=(a,b)=>new Raycaster(a,b.clone().sub(a).normalize(),0,a.distanceTo(b)).intersectObjects(layers,false)
let rays=0
for(const [,id] of lights){
 const [,,S,X,Z,,,D]=windows[id-1]
 const s=+S,x=Math.abs(+X),k=Math.sign(+X),z=+Z
 const r=D*(D>.6 ? .31 : .383)
 for(const u of [-.5,0,.5])for(const v of [-.5,0,.5]){
   const point=a=>new Vector3(k*a,z+v*r,s+u*r)
   const a=point(x-1),b=point(x+.15)
   for(const hits of [cast(a,b),cast(b,a)]){
     assert(hits.some(t=>name(t)==='shell.Lights.glass')&&hits.every(t=>t.object.material.transparent),[id,u,v,hits.map(name)])
     rays++
   }
 }
}
assert.equal(rays,720)
const [a,b]=q.passage.profile
const trial=s=>a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0])+9*.3048
assert(near(q.levels.C-trial(15.24),9*.3048)&&near(trial(48),q.levels.d))
assert(near(q.levels.C-trial(48),10.5*.3048))
const rises=h=>Math.ceil((h-q.levels.CourtE)/q.maxRiser)
assert.equal(rises(q.levels.d),14)
assert.equal(rises(trial(stair[5])),15)
const offsets=[]
for(const sign of [-1,1]){
 const x=sign*5.8,point=(s,h)=>new Vector3(x,floor(x,-s,'d')+h,s)
 const wall=cast(point(48.5,1.65),point(47.5,1.65))
 assert(!wall.length)
 for(let i=0;i<112;i++){
   const s=19.90+i*.25
   assert(clear(x,-s,'d'))
   const hit=cast(point(s,1.90),point(s,-.1))[0]
   assert(hit&&name(hit)==='shell.deck',[sign,s])
   const dz=hit.point.y-floor(x,-s,'d')
   assert(near(floor(x,-s,'d')-floor(x,-s,'E'),9*.3048))
   assert(near(dz,0,.003),[sign,s,dz])
   offsets.push(dz)
 }
}
console.log(rays,'aperture rays, 224 floor samples, D deck floor error range',Math.min(...offsets),Math.max(...offsets))
