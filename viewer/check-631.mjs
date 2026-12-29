// 631. Measure the reconstructed channel beams, beam knees and trimmers below the G scuttle.
import {ladderTrip,floor,clear,views,shortcuts} from './walk.js'
import atlas from '../docs/spaces/manifest.json' with {type:'json'}
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DoubleSide,Raycaster,Vector3,Box3} from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const hull=[],all=[],packs=new Map()
const bounds=new Box3(new Vector3(-5,-18,-38),new Vector3(5,2,-21))
for(const part of ['shell','bow','fine-bow']){
 const bytes=readFileSync('dist/form/'+part+'.glb')
 const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   if(!o.isMesh||!bounds.intersectsBox(new Box3().setFromObject(o)))return
   if(o.parent?.userData.name==='Hull | station loft')hull.push(o)
   o.material.side=DoubleSide
   o.geometry.boundsTree=new MeshBVH(o.geometry,{indirect:true})
   o.raycast=acceleratedRaycast
   all.push(o)
   packs.set(o.userData.name,part)
 })
}
function cast(a,s,z,dx,ds,dz,length,meshes=all){
 const r=new Raycaster(new Vector3(a,z,s),new Vector3(dx,dz,ds),0,length)
 r.firstHitOnly=true
 return r.intersectObjects(meshes,false)[0]
}
const near=(u,v,e=.00003)=>assert(Math.abs(u-v)<e,[u,v,e])
const deck=all.filter(o=>o.userData.name==='shell.deck')
const ceiling=all.filter(o=>o.userData.name==='shell.Store628.deck')
const objects=(id,part='bow')=>{
 const key='bow.'+id
 assert.equal(packs.get(key),part)
 const rows=all.filter(o=>o.userData.name===key)
 assert.equal(rows.length,1)
 return rows
}
const beam=objects('PeakBeam631.iron'),knee=objects('PeakKnee631.iron'),trim=objects('PeakTrim631.iron')
const head=objects('Detail.Peak631.port','fine-bow'),clip=objects('Detail.Peak631.iron','fine-bow')
const frames=objects('PeakFrame628.iron')
const fittings=[...beam,...knee,...trim,...head,...clip]
const B=atlas.bulkheads.A-12*.3048,S=-26.85,X=-.48
const pitch=24*.0254,l=X-.47,r=X+.47,a=S-.47,b=S+.47
const g=(x,s)=>floor(1.86,-s,'g')-.085+(floor(3.3,-s,'g')-floor(1.86,-s,'g'))*Math.max(0,Math.abs(x)-1.86)/(3.3-1.86)
const z=(x,s)=>floor(x,-s,'Peak')
const key=shortcuts.indexOf('BEAM631')
assert(key>=0)
{
 const [,x,y,yaw,pitch,k]=views[key]
 assert(k==='Peak'&&clear(x,y,k))
 for(const h of [1.15,1.65]){
   const visible=cast(x,-y,floor(x,y,k)+h,Math.sin(yaw)*Math.cos(pitch),-Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),6)
   assert((h===1.15?trim:beam).includes(visible?.object),visible?.object.userData.name)
 }
}
let ends=0,profiles=0,brackets=0,heads=0
let minSeat=Infinity,maxSeat=-Infinity
for(let f=141;f<=154;f++){
 const s=B-(f-140)*pitch
 for(const hand of [-1,1]){
   const edge=(depth,reach)=>{
     let x=0
     for(let k=0;k<4;k++)x=cast(0,s,g(x,s)-depth,hand,0,0,6,hull).distance-reach
     return x
   }
   const root=edge(.17,.242)
   const arm=Math.min(.49,.65*root)
   for(const [x,h] of [[edge(.305,.208),.305],[edge(.410,.208),.410],
                         [root-arm*.31,.100],[root-arm*.80,.100]]){
     const H=g(x,s)-h
     near(cast(hand*x,s+.045,H,0,-1,0,.05,knee)?.point.z,s+.012)
     near(cast(hand*x,s+.045,H,0,-1,0,.05,head)?.point.z,s+.024,.0004)
     heads++
   }
   const h=g(root,s)-.305
   near(cast(hand*edge(.305,.208),s-.04,h,0,1,0,.1,knee)?.point.z,s)
   brackets++
   for(const direction of [-1,1]){
     const y=s-.04,h=g(root,y)-(direction<0?.248:.006)
     const u=cast(0,y,h,hand,0,0,5,frames)?.distance
     const v=cast(hand*(u+.03),y,h,-hand,0,0,.07,beam)?.point.x*hand
     assert(isFinite(v),[f,u,v,h])
     minSeat=Math.min(minSeat,v-u)
     maxSeat=Math.max(maxSeat,v-u)
     ends++
   }
   const start=f===141?(hand===-1?1.006:.046):0
   for(let i=0;i<23;i++){
     const x=hand*(start+.02+(root-start-.105)*(i+.48)/23)
     const t=s-.035,y=g(x,t)
     const base=cast(x,t,y-.34,0,0,1,.2,beam)
     const cap=cast(x,t,y+.04,0,0,-1,.2,beam)
     near(y-base?.point.y,.254,.0003)
     assert(base.face.normal.y<-.99&&cap.face.normal.y>.99)
     near(y-cap?.point.y,0,.0003)
     near(cast(x,t,y-.13,0,0,1,.17,beam)?.point.y,y-.012,.0003)
     near(cast(x,t,y-.13,0,0,-1,.17,beam)?.point.y,y-.242,.0003)
     near(cast(x,t,y-.13,0,1,0,.1,beam)?.point.z,s-.010)
     near(cast(x,s+.04,y-.13,0,-1,0,.1,beam)?.point.z,s)
     profiles++
   }
 }
}
assert(minSeat>.00005&&maxSeat<.005)
console.log({ends,profiles,brackets,heads,minSeat,maxSeat})
const cover=[...deck,...ceiling]
const plate=[...beam,...trim,...knee,...clip,...head]
let cut=0,edges=0,angles=0
for(let i=0;i<47;i++)for(let j=0;j<47;j++){
 const x=l+.01+.02*i,t=a+.01+.02*j
 assert(!cast(x,t,g(x,t)-.40,0,0,1,.53,[...cover,...plate]))
 cut++
}
for(const sign of [-1,1]){
 const edge=sign<0?l:r
 const wall=sign<0?a:b
 for(let i=0;i<81;i++){
   const x=l+(r-l)*(i+.42)/81
   const t=a+(b-a)*(i+.42)/81
   const foot=cast(edge+.005*sign,t,g(edge,t)-.315,0,0,1,.4,trim)
   assert(foot?.face.normal.y<-.999)
   near(foot?.point.y,g(edge,t)-.254)
   const tel=cast(x,wall+.005*sign,g(x,wall)-.315,0,0,1,.4,trim)
   assert(tel?.face.normal.y<-.999)
   near(tel?.point.y,g(x,wall+.005*sign)-.254)
   for(const u of [-.005,.005]){
     const across=cast(x,wall+sign*u,g(x,wall)-.35,0,0,1,.47,cover)
     const along=cast(edge+sign*u,t,g(edge,t)-.35,0,0,1,.47,cover)
     assert.equal(!!across,u>0)
     assert.equal(!!along,u>0)
     edges+=2
   }
 }
 for(const f of [141,142]){
   const s=B-(f-140)*pitch,u=edge+sign*.056
   for(const h of [.082,.176]){
     const y=g(u,s)-h
     near(cast(u+sign*.039,s+.06,y,0,-1,0,.08,clip)?.point.z,s+.009)
     near(cast(u+sign*.039,s+.06,y,0,-1,0,.08,head)?.point.z,s+.021)
     near(cast(u+sign*.06,s+.039,y,-sign,0,0,.08,clip)?.point.x,u+sign*.009)
     near(cast(u+sign*.06,s+.039,y,-sign,0,0,.08,head)?.point.x,u+sign*.021)
     angles+=2
   }
 }
}
console.log({cut,edges,angles})
for(const m of fittings){
 const p=m.geometry.attributes.position,idx=m.geometry.index
 const vertex=i=>new Vector3().fromBufferAttribute(p,idx?idx.getX(i):i)
 for(let i=0;i<(idx?.count??p.count);i+=3){
   const a=vertex(i)
   assert(vertex(i+1).sub(a).cross(vertex(i+2).sub(a)).length()>.00001,m.userData.name)
 }
 const inv=m.matrixWorld.clone().invert()
 for(const n of [...hull,...all.filter(o=>/PeakAir628/.test(o.userData.name)||o.userData.name==='shell.iron')]){
   assert(!m.geometry.boundsTree.intersectsGeometry(n.geometry,inv.clone().multiply(n.matrixWorld)),[m.userData.name,n.userData.name])
 }
}
const bounds631=fittings.map(m=>[new Box3().setFromObject(m),m.geometry.boundsTree,m.matrixWorld.clone().invert(),m.userData.name])
const collisions=b=>bounds631.filter(([box,tree,inv])=>box.intersectsBox(b)&&tree.intersectsBox(b,inv)).map(r=>r[3])
let minimum=Infinity,samples=0,hits=0,where
for(let i=0;i<=310;i++){
 const s=-34.26+.025*i
 for(let j=-76;j<=76;j++){
   const x=j*.025
   if(!clear(x,-s,'Peak'))continue
   const h=z(x,s)
   const body=new Box3(new Vector3(x-.21,h+.013,s-.21),new Vector3(x+.21,h+1.82,s+.21))
   assert.deepEqual(collisions(body),[],[x,s])
   for(const dx of [-.21,0,.21])for(const ds of [-.21,0,.21]){
     const p=cast(x+dx,s+ds,h,0,0,1,2.4,fittings)
     if(!p)continue
     if(p.distance<minimum){minimum=p.distance;where=[x,s,dx,ds,p.object.userData.name]}
     hits++
   }
   samples++
 }
}
console.log({samples,hits,minimum,where})
assert(minimum>1.97&&minimum<2.02&&samples>22000)
const foot={x:X,y:-S,level:'Peak'},upper={x:-1.4,y:-S,level:'g'}
let poses=0
for(const trip of [ladderTrip(foot,upper),ladderTrip(upper,foot)]){
 for(let i=0;i<=320;i++){
   const [x,h,s]=trip.at(i/320)
   const body=new Box3(new Vector3(x-.21,h+.013,s-.21),new Vector3(x+.21,h+1.82,s+.21))
   assert.deepEqual(collisions(body),[],[x,h,s])
   poses++
 }
}
console.log({poses})
