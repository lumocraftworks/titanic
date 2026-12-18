// After D Deck. Compare the fitted branches to the original study 307 strips.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {clear,floor,nav,q,p} from './walk.js'
import {glaze219} from './glass219.js'
import {assets} from './sections.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
const near=(v,x,t=.002)=>Math.abs(v-x)<t
const link=id=>atlas.links.find(e=>e.id===id)
const plate=u=>q.frameZero+(3405.69-u)*.9144/22.08461
const layers=[]
for(const file of assets.filter(name=>name==='shell'||/after|stern/.test(name))){
 const b=readFileSync('dist/form/'+file+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh)return
   const bb=o.geometry
   bb.computeBoundingBox()
   const box=bb.boundingBox.clone().applyMatrix4(o.matrixWorld)
   if(box.min.y>-2.7||box.max.y< -8.5||box.min.z>202||box.max.z<175||box.min.x>14||box.max.x< -14)return
   glaze219(o)
   o.material.side=DoubleSide
   bb.boundsTree=new MeshBVH(bb)
   o.raycast=acceleratedRaycast
   layers.push(o)
 })
}
function cast(x,s,h,dx,ds,dy,length){
 const r=new Raycaster(new Vector3(x,floor(x,-s,'j')+h,s),new Vector3(dx,dy,ds),0,length)
 return r.intersectObjects(layers,false)
}
const label=t=>t.object.userData.name||t.object.parent.userData.name


const rows=file=>readFileSync('docs/spaces/'+file+'.csv','utf8').trim().split('\n').slice(1).map(row=>row.split(','))
const lights=rows('windows28'),register=rows('d307')
assert.equal(register.length,6)
assert.equal(new Set(register.map(r=>r[1])).size,6)
const image=process.argv.find(arg=>arg.startsWith('--pgm='))?.slice(6)
const raster=image&&readFileSync(image)
const header='P5\n1260 1420\n255\n'
if(image)assert.equal(raster.subarray(0,header.length).toString(),header)
// Optional independent pixel replay. The table uses half-resolution units.
function readPlate(side,u,threshold){
 const [lo,hi]=side<0?[190,360]:[565,740],runs=[]
 for(let i=2*u-32;i<2*u+32;i++){
   let dark=0
   for(let y=2*lo;y<2*hi;y++)if(raster[header.length+(y-200)*1260+i-1500]<=threshold)dark++
   if(dark<.65*(hi-lo)*2)continue
   if(!runs.length||runs.at(-1)[1]!==i/2-.5)runs.push([i/2,i/2])
   else runs.at(-1)[1]=i/2
 }
 return runs.flat()
}
const hull=t=>['Hull | station loft','shell.hull','shell.Lights.glass'].includes(label(t))
// Evaluate the same cambered elevation at the eventual hull contact, not at
// the start of the ray. Test both edges of each wall and the centre station.
function radius(hand,s,h){
 let x=12
 for(let i=0;i<5;i++){
   const y=h+floor(hand*x,-s,'j')-floor(hand*4.60,-s,'j')
   const hit=cast(hand*4.60,s,y,hand,0,0,11).find(hull)
   assert(hit,[hand,s,h])
   const next=Math.abs(hit.point.x)
   if(near(next,x,.0005))return next
   x=next
 }
 assert.fail('Hull offset did not converge')
}
// Measure the actual inboard retaining lip vertices at each D aperture.
const lips=[]
for(const o of layers){
 const name=o.userData.name||o.parent.userData.name
 if(!name.endsWith('.Port244.D.buff')||name.includes('.Detail.'))continue
 const pos=o.geometry.attributes.position
 for(let i=0;i<pos.count;i++)lips.push(new Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld))
}
const stationScale=.9144/22.08461
let bodies=0,apertures=0,shared=0,fill=0,eyes=0
for(const [name,...fields] of register){
 const hand=name[0]==='P'?-1:1
 const [id,a,b,c,d,s,start,end,lining,eye,L,R]=fields.map(Number)
 const row=lights[id-1]
 assert(row[0]==='D'&&row[8]==='shell.Lights.glass'&&near(+row[2],s))
 const X=Math.abs(+row[3]),z=+row[4],D=+row[7]
 assert(Math.sign(+row[3])===hand&&D<.60)
 const u=[1290,1092,901][+name[1]-1]
 if(image)assert.deepEqual(readPlate(hand,u,130),[a,b,c,d])
 const raw=plate((a+b+c+d)/4)
 const width=(c+d-a-b)/2*stationScale
 assert(width>.90&&width<.98)
 const port=lips.filter(v=>v.x*hand>10&&Math.abs(v.z-s)<.25&&Math.abs(v.y-z)<.25)
 assert(port.length>=48)
 const lip=Math.max(...port.map(v=>Math.abs(v.z-s)))
 assert(near(lip,1.14*.383*D,.0001))
 const margin=width/2-.05-Math.abs(raw-s)-lip
 const aligned=.455-.05-lip
 assert(aligned>.23&&near(start,s-.505)&&near(end,s+.505))
 assert(Math.abs(raw-s)<.30)
 assert.equal(margin<0,['S2','P3','S3'].includes(name))

 // Keep all six proposed strips away from No. 4 under either hatch width.
 const h4=nav.cargo37.find(([k])=>k===4)
 assert(start-h4[7]>1.8)
 assert(clear(eye*hand,-s,'j'))
 if(name.endsWith('2')){
   const marker=link(hand===1?'X821':'X820')
   assert(near(marker.points[0][1],187.495)&&marker.points[0][1]<=start+.001)
 }
 let minBase=Infinity,flare=0
 for(const t of [start,start+.10,s,end-.10,end]){
   const base=radius(hand,t,-.12)
   minBase=Math.min(minBase,base)
   const lid=radius(hand,t,2.68)
   flare=Math.max(flare,lid-base)
   for(const h of [0,.65,1.65,2.36,2.77])assert(radius(hand,t,h)>base-.005)
 }
 assert(minBase-lining>.10&&lining-eye>=.349,[name,minBase,lining,eye])
 // Sample between the fitted walls. Reuse E's continuous strips.
 for(const t of [start+.15,s,end-.15])for(let i=0;i<Math.floor((lining-4.36)/.06);i++){
   const x=4.36+i*.06
   const top=cast(hand*x,t,1.9,0,0,1,1.2)[0]
   assert(top&&near(top.distance,.78,.003),[name,x,t,'overhead'])
   const low=cast(hand*x,t,.2,0,0,-1,.38)
   assert(!low.some(hit=>hit.distance<.197))
   if(Math.min(Math.abs(x-L),Math.abs(x-R))<.012)continue
   const slab=low.some(t=>label(t)==='shell.deck'&&near(t.distance,.20))
   assert(slab,[name,x,t])
   if(x>L&&x<R)shared++
   else fill++
 }
 // Test body columns beyond the mouth at the former lining.
 for(let i=0;i<=80;i++)for(let k=0;k<9;k++){
   const angle=k*Math.PI/4,r=k===8?0:.21
   const x=4.60+(eye-4.60)*i/80+r*Math.cos(angle),t=s+r*Math.sin(angle)
   const hits=cast(hand*x,t,1.95,0,0,-1,1.93)
   assert(!hits.length,[name,x,t,hits.map(label)])
   bodies++
 }
 for(const delta of [-.055,0,.055])for(const h of [-.055,0,.055])for(const direction of [-1,1]){
   const x=hand*(direction===1?eye:X+.15),t=s+delta
   const hits=cast(x,t,z+h-floor(x,-t,'j'),direction*hand,0,0,X+.15-eye)
   assert(hits.some(hit=>label(hit)==='shell.Lights.glass')&&hits.every(hit=>hit.object.material.transparent))
   apertures++
 }
 // A straight, bore-sized sleeve at the trial lining plane would mask
 // the centre from the seated point. Measure the required vertical splay.
 const bore=.383*D*Math.cos(Math.PI/8)
 const offsets=[p.seated,p.standing].map(h=>{
   const y=floor(eye*hand,-s,'j')+h,u=X-eye,v=z-y,len=Math.hypot(u,v)
   const hits=cast(eye*hand,s,h,u*hand/len,0,v/len,len+.15)
   assert(hits.some(t=>label(t)==='shell.Lights.glass')&&hits.every(t=>t.object.material.transparent))
   eyes++
   return -v*(X-lining)/u
 })
 assert(offsets[0]< -bore&&offsets[1]>0&&offsets[1]<bore)
 assert(offsets[0]>-.34&&offsets[1]<.10)
 console.log(name,'raw axis, width, raw lip gap, aligned gap, min underside breadth, max flare, seated and standing offsets (m)',
  ...[raw,width,margin,aligned,minBase,flare,...offsets].map(n=>n.toFixed(3)))
}
assert.equal(eyes,12)
assert.equal(apertures,108)
assert.equal(bodies,4374)
console.log(eyes,'eye rays,',bodies,'body columns,',apertures,'light rays,',shared,'shared E slab samples,',fill,'added floor samples')
