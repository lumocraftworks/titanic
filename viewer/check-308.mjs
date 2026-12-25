// Study 308. Side passages require access, physical support and a usable splayed view.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {DoubleSide,Vector3,Raycaster} from 'three'
import {clear,floor,nav,p,views,shortcuts,zone,walk,travelSpeed} from './walk.js'
import {evidence} from './evidence.js'
import {glaze219} from './glass219.js'
import {assets} from './sections.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import {routes308} from './routes308.js'
import graph from '../docs/spaces/paths37.json' with {type:'json'}
const near=(v,x,t=.002)=>Math.abs(v-x)<t
const link=id=>atlas.links.find(e=>e.id===id)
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
const windows=rows('windows28'),table=rows('d307'),paths=routes308(nav)
assert.equal(table.length,6)
assert.equal(paths.length,6)
// Same Poppler crop as study 307. Test the middle of each opening for
// transverse ink independently of the two roughly longitudinal wall lines.
const image=process.argv.find(arg=>arg.startsWith('--pgm='))?.slice(6)
if(image){
 const bytes=readFileSync(image),header='P5\n1260 1420\n255\n'
 assert.equal(bytes.subarray(0,header.length).toString(),header)
 for(const [key,u,v] of [['P1',1080,520],['S1',1080,945],['P2',684,517],['S2',684,945],['P3',302,536],['S3',302,928]]){
   for(const limit of [110,130,150]){
     let peak=0
     for(let y=v-10;y<=v+10;y++){
       let dark=0
       for(let x=u-12;x<=u+12;x++)if(bytes[header.length+1260*y+x]<limit)dark++
       peak=Math.max(peak,dark)
     }
     assert.equal(peak,key.endsWith('1')?25:0,key)
   }
 }
}
const root=graph.findIndex(([x,s,k])=>k==='j'&&Math.hypot(x/10-1.85,s/10-181.72)<.1)
assert(root>=0)
const reached=new Set([root])
for(const i of reached)for(const j of graph[i].slice(4))reached.add(j)
const nodes=[...reached].map(i=>graph[i]).filter(row=>row[2]==='j')
for(const n of [93,94]){
 const space=atlas.spaces.find(room=>room.id==='D0'+n)
 const [a,b,l,r]=space.box
 assert(space.access.every(id=>['hatch','review'].includes(link(id).kind)),space.id)
 assert(!nodes.some(([x,s])=>x/10>l+.15&&x/10<r-.15&&s/10>a+.15&&s/10<b-.15),space.id)
}
for(const n of [820,821]){
 const {kind,points:[[,s,x]]}=link('X'+n)
 assert.equal(kind,'review')
 assert(!clear(x,-s,'j'))
}
for(const n of [1605,1606,1607,1608])assert.equal(link('X'+n).kind,'door')
// Compare clear room rectangles. Atlas envelopes include half a branch wall at the door.
const banks=[...nav.rooms367,...nav.rooms364,...nav.rooms365]
const names=new Set(banks.map(row=>row[0]))
assert.equal(names.size,38)
for(const name of names){
 const room=atlas.spaces.find(o=>o.deck==='D'&&o.name===name)
 assert.equal(room.access.filter(id=>link(id).kind==='door').length,1,name)
 const [,a,b,l,r]=banks.find(row=>row[0]===name)
 assert(nodes.some(([x,s])=>x/10>l+.15&&x/10<r-.15&&s/10>a+.15&&s/10<b-.15),name)
}
for(const j of [0,1]){
 const [first,one,two,three,alley]=[93,87,89,91,49].map(n=>atlas.spaces.find(o=>o.id==='D0'+(n+j)))
 assert(first.access.includes('X'+(124+j))&&near(first.box[0],alley.box[0])&&first.kind==='V'&&first.box[1]<one.box[0])
 const intervals=[[alley.box[0],one.box[0]],[one.box[1],two.box[0]],[two.box[1],three.box[0]],[three.box[1],alley.box[1]]]
 const counts=[0,0,0,0]
 for(const {box:[a,b,l,r]} of [one,two,three])
   assert(a<b&&l<r&&near(j?l:r,j?4.25:-4.25))
 for(const [i,[name,a,b,l,r]] of banks.entries()){
   if((l>0)!==Boolean(j))continue
   assert(a<b&&l<r&&Math.min(Math.abs(l),Math.abs(r))>=4.30,name)
   const index=intervals.findIndex(([u,v])=>a>=u-.001&&b<=v+.001)
   assert(index>=0,name)
   const [u,v,L,R]=first.box
   assert(a>=v||b<=u||l>=R||r<=L,name)
   if(banks.findIndex(row=>row[0]===name)===i)counts[index]++
   for(const [other,u,v,L,R] of banks.slice(i+1))
     assert(a>=v||b<=u||l>=R||r<=L,[name,other])
 }
 assert.deepEqual(counts,[2,7,7,3])
}
for(const path of paths)for(const line of [path,[...path].reverse()])for(const speed of [1,3,6]){
 const [[x,s,k],...marks]=line,pos={x,y:-s,level:k}
 for(const [u,v,level] of marks){
   const dx=u-pos.x,ds=v+pos.y,d=Math.hypot(dx,ds),n=Math.ceil(d/(travelSpeed(speed)*.05))
   for(let i=0;i<n;i++)assert(!walk(pos,1,0,Math.atan2(dx,-ds),d/n/travelSpeed(speed),speed))
   assert(Math.hypot(pos.x-u,pos.y+v)<.001&&pos.level===level,JSON.stringify({u,v,pos,level}))
 }
}
let sections=0,eyes=0,trim=0
for(const [i,[key,...fields]] of table.entries()){
 const [light,,,,,s,a,b,lining,eye]=fields.map(Number)
 const hand=key[0]==='P'?-1:1
 const [,,,X,H]=windows[light-1]
 const z=+H
 const room=atlas.spaces.find(o=>o.id==='D0'+(87+i))
 const edge=link('X'+(1599+i))
 const first=key.endsWith('1')
 assert(room.access.includes(edge.id)&&edge.spaces.includes(room.id))
 assert.equal(edge.kind,first?'threshold':'open edge')
 assert.equal(edge.grade.includes('closure unresolved'),first)
 for(const h of [2.16,2.2,2.52]){
   const hits=cast(hand*3.65,s,h,hand,0,0,1.0)
   if(!first||h<2.18)assert.equal(hits.length,0)
   else assert(hits.length&&label(hits[0])===(h<2.245?'shell.deck':'shell.chalk'))
 }
 assert(near(edge.points[0][1],s)&&near(edge.points[0][2],hand*4.25)&&near(edge.width,.81))
 assert(near(room.box[0],a)&&near(room.box[1],b))
 assert(nodes.some(([u,t])=>Math.hypot(u/10-eye*hand,t/10-s)<.10),key)
 const x=hand*eye
 const [title,start,y,yaw,pitch,k]=views[shortcuts.indexOf('SIDE308'+key)]
 assert(near(start,x-hand*.79)&&-y===s&&k==='j'&&clear(start,y,k)&&clear(x,y,k))
 assert(near(yaw,hand*Math.PI/2)&&zone(start,y,k)===title)
 const record=evidence(title)
 assert(record.links.length===2&&record.summary==='Access estimated')
 assert.equal(record.items[0][1].includes('closure'),first)
 assert(!clear(hand*(lining-.10),-s,k))
 for(const d of [-1,1]){
   // Check uncut piers between the doors and at both ends.
   for(const h of [.06,1.0,2.4])for(const fraction of [.02,.30,.99]){
     const u=hand*(4.30+(lining-4.30)*fraction)
     const hits=cast(u,s,h,0,d,0,.60)
     assert(hits.length&&near(hits[0].distance,h<.10?.385:.405),[key,h,fraction])
     assert(!clear(u,-s-d*.405,k))
   }
   assert(clear(hand*4.25,-s+d*.175,k))
   assert(!clear(hand*4.25,-s+d*.23,k))
   for(const shift of [.39,.42]){
     const hits=cast(hand*3.65,s+d*shift,1.6,hand,0,0,1.0)
     assert.equal(hits.length>0,shift>.405,[key,d,shift])
   }
 }
 // Both faces, including the interval where E contributes the entire slab.
 for(const t of [s-.27,s,s+.27])for(let j=0;j<61;j++){
   const u=hand*(4.30+(eye-4.30)*(j+.31)/61)
   const low=cast(u,t,.18,0,0,-1,.335).filter(h=>label(h)==='shell.deck')
   assert(low.length===2&&near(low[0].distance,.18,.003)&&near(low[1].distance,.30,.003),
      [key,u,t,'deck',low.map(h=>h.distance)])
   const high=cast(u,t,2.32,0,0,1,.51)
   assert(high.length>=2&&near(high[0].distance,.36,.003)&&near(high[1].distance,.45,.003),
      [key,u,t,'deckhead',high.map(h=>h.distance)])
   sections++
 }
 // Each angle crosses the mouth, the raised bevel and then the lining.
 for(let j=0;j<24;j++)for(const radius of [.255,.311,.345]){
   const angle=(j+.35)*Math.PI/12,t=s+radius*Math.cos(angle)
   const h=z-.09+radius*Math.sin(angle)-floor(x,-t,'j')
   const hits=cast(x,t,h,hand,0,0,lining-eye+.005)
   if(radius===.255)assert.equal(hits.length,0,[key,j])
   else{
     assert(hits.length&&label(hits[0])===(radius<.32?'shell.deck':'shell.chalk'),[key,j,radius])
     const inset=lining-Math.abs(hits[0].point.x)
     assert(radius<.32?inset>.003&&inset<.020:near(inset,0))
   }
   trim++
 }
 // Check through the existing glass from centred and off-axis seated and
 // standing eyes. A round mouth at the unmodified bore size fails here.
 for(const xp of [x,start])for(const h of [p.seated,p.standing])for(const offset of [-.10,0,.10]){
   const station=s+offset,Y=floor(xp,-station,k)+h
   if(xp===start){
     // Frame the full bevel at 61 degrees in both postures.
     for(const dz of [-.328,.328])assert(Math.abs(Math.atan2(z-.09+dz-Y,lining-.018-Math.abs(start))-pitch)<.532)
   }
   for(const du of [-.05,0,.05])for(const dv of [-.05,0,.05]){
     const dx=+X-xp,ds=du-offset,dy=z+dv-Y,len=Math.hypot(dx,ds,dy)
     const hits=cast(xp,station,h,dx/len,ds/len,dy/len,len+.16)
     assert(hits.some(t=>label(t)==='shell.Lights.glass')&&hits.every(t=>t.object.material.transparent),
       [key,h,offset,du,dv,hits.map(label)])
     eyes++
   }
 }
}
console.log(paths.length*6,'walks,',sections,'slab and ceiling sections,',trim,'reveal probes,',eyes,'seated and standing rays. 38 spaces connected. Both No. 4 trunks remain closed.')
